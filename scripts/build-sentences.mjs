// Builds the Example Sentences for Fill-in-the-Blank Questions (issue #9).
//   node scripts/build-sentences.mjs            (uses the cached Tatoeba export)
//   node scripts/build-sentences.mjs --refresh  (downloads the latest Tatoeba export first)
// Keeps a Tatoeba sentence for a Word only when all 3 rules are true:
//   1. A native Japanese speaker owns the sentence, and no Tatoeba user marks it as not OK (ADR 0006).
//   2. The sentence has 30 characters or fewer.
//   3. The sentence contains exactly one Accepted Answer of the Word.
// Writes data/sentences.json and scripts/sentence-report.md. The same cached export gives the same output.
import { execFileSync, spawn } from 'node:child_process'
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cacheDir = join(root, 'scripts', '.cache', 'tatoeba')
const outPath = join(root, 'data', 'sentences.json')
const reportPath = join(root, 'scripts', 'sentence-report.md')
const handPath = join(root, 'scripts', 'hand-sentences.json')

const EXPORTS = 'https://downloads.tatoeba.org/exports'
const FILES = {
  jpn: 'per_language/jpn/jpn_sentences_detailed.tsv.bz2',
  links: 'per_language/jpn/jpn-eng_links.tsv.bz2',
  eng: 'per_language/eng/eng_sentences.tsv.bz2',
  users: 'user_languages.tar.bz2',
  ratings: 'users_sentences.csv',
}
const MAX_LENGTH = 30
/** Tatoeba skill level 5 = native. */
const NATIVE_LEVEL = '5'
/** A Tatoeba review of -1 = "not OK". */
const NOT_OK = '-1'
/** Keeps the data file small; the lowest Tatoeba IDs win, so the choice is stable. */
const PER_WORD_FORM = 2

// ---- Pure matching logic (exported for tests) ----

const scriptOf = (ch) => (/\p{Script=Han}|々/u.test(ch) ? 'kanji' : /\p{Script=Hiragana}/u.test(ch) ? 'hiragana' : /\p{Script=Katakana}|ー/u.test(ch) ? 'katakana' : 'other')

/**
 * Builds the lookup of Accepted Answers: answer text -> [{ word, form }].
 * Only the spelling that the word list uses (the kanji forms) is searched. Searching the kana of a
 * kanji Word (かく for 書く) would match inside many other words.
 */
export function buildAnswerIndex(wordForms) {
  const index = new Map()
  let maxLength = 0
  for (const [word, forms] of Object.entries(wordForms)) {
    const first = forms.dictionary?.[0]?.[0]
    for (const [form, answers] of Object.entries(forms)) {
      for (const answer of new Set(answers)) {
        // A form that does not start like the Word (ない for ある) is another word in a sentence.
        if (answer[0] !== first) continue
        if (!index.has(answer)) index.set(answer, [])
        index.get(answer).push({ word, form })
        maxLength = Math.max(maxLength, answer.length)
      }
    }
  }
  return { index, maxLength }
}

/**
 * Finds, per Word, the Accepted Answers in one sentence. A match inside a longer match of the same
 * Word does not count (書いた inside 書いたら is the conditional, not the past). A match that
 * continues a word starting before it does not count either (会う inside 出会う).
 * Returns Map word -> [{ start, text, forms }].
 */
export function findAnswers(text, { index, maxLength }) {
  const found = new Map()
  for (let start = 0; start < text.length; start++) {
    for (let length = 1; length <= maxLength && start + length <= text.length; length++) {
      const hits = index.get(text.slice(start, start + length))
      if (!hits) continue
      // shortcut: same-script check, so 会う inside 出会う and いる inside ている are skipped; a
      // particle in the same script (がいる) is skipped too. Upgrade to a morphological analyzer if
      // too many good sentences drop.
      if (start > 0 && scriptOf(text[start - 1]) === scriptOf(text[start]) && scriptOf(text[start]) !== 'other') continue
      const next = text[start + length] ?? ''
      for (const { word, form } of hits) {
        // 暮らすなんて is 暮らす + なんて, not the imperative negative 暮らすな.
        if (form === 'imperative negative' && scriptOf(next) === 'hiragana' && next !== 'よ') continue
        if (!found.has(word)) found.set(word, [])
        found.get(word).push({ start, end: start + length, text: text.slice(start, start + length), form })
      }
    }
  }
  const result = new Map()
  for (const [word, matches] of found) {
    const outer = matches.filter((m) => !matches.some((o) => o !== m && o.start <= m.start && o.end >= m.end && o.end - o.start > m.end - m.start))
    const byPlace = new Map()
    for (const m of outer) {
      const key = `${m.start}:${m.end}`
      if (!byPlace.has(key)) byPlace.set(key, { start: m.start, text: m.text, forms: [] })
      byPlace.get(key).forms.push(m.form)
    }
    result.set(word, [...byPlace.values()])
  }
  return result
}

/** Rule 3 for one Word: exactly one Accepted Answer, and it belongs to one Form only. */
export function judge(matches, text) {
  // The text check also catches a second copy that the boundary rule skipped, so the blank is never ambiguous.
  if (matches.length !== 1 || text.split(matches[0].text).length !== 2) return { ok: false, reason: 'contains more than one Accepted Answer of the Word' }
  const forms = [...new Set(matches[0].forms)]
  if (forms.length !== 1) return { ok: false, reason: 'the Accepted Answer fits more than one Form' }
  return { ok: true, form: forms[0], blank: matches[0].text }
}

/** Why the native-speaker and quality filter of ADR 0006 drops a sentence. */
export const DISTRUST = { native: 'not owned by a native Japanese speaker', notOk: 'marked as not OK on Tatoeba' }

/** Throws when either data is missing, because the filter must never be skipped silently. */
export async function readTrust(userLines, ratingLines) {
  const natives = new Set()
  for await (const line of userLines) {
    const [lang, level, user] = line.split('\t')
    if (lang === 'jpn' && level === NATIVE_LEVEL) natives.add(user)
  }
  const notOk = new Set()
  for await (const line of ratingLines) {
    const [, id, review] = line.split('\t')
    if (review === NOT_OK) notOk.add(Number(id))
  }
  const missing = natives.size === 0 ? `user-language data (${FILES.users})` : notOk.size === 0 ? `quality data (${FILES.ratings})` : null
  if (missing) throw new Error(`The Tatoeba export has no ${missing}. The build needs it to keep only native, not-bad sentences (ADR 0006). Run again with --refresh, or check https://tatoeba.org/downloads.`)
  return {
    reason: ({ id, user }) => (!natives.has(user) ? DISTRUST.native : notOk.has(id) ? DISTRUST.notOk : null),
  }
}

// ---- Data loading ----

export function download(refresh) {
  mkdirSync(cacheDir, { recursive: true })
  for (const path of Object.values(FILES)) {
    const file = join(cacheDir, path.split('/').pop())
    try {
      if (refresh || !existsSync(file)) execFileSync('curl', ['-sSfL', '-o', file, `${EXPORTS}/${path}`], { stdio: 'inherit' })
    } catch (cause) {
      throw new Error(`Could not download ${EXPORTS}/${path}. The build needs it (ADR 0006); the Tatoeba export can have moved or renamed the file.`, { cause })
    }
  }
}

/** Both filters of ADR 0006, read from the cached export. */
export const loadTrust = () => readTrust(lines('users'), lines('ratings'))

/** Streams the lines of a plain file, a .bz2 file or the single file inside a .tar.bz2. bzip2 ships with Git for Windows, macOS and Linux. */
export async function* lines(name) {
  const file = FILES[name].split('/').pop()
  if (!file.endsWith('.bz2')) {
    yield* createInterface({ input: createReadStream(join(cacheDir, file)), crlfDelay: Infinity })
    return
  }
  // A relative name in cwd: GNU tar reads "C:\..." as a remote host.
  const options = { cwd: cacheDir, stdio: ['ignore', 'pipe', 'inherit'] }
  const child = file.endsWith('.tar.bz2') ? spawn('tar', ['-xOjf', file], options) : spawn('bzip2', ['-dc', file], options)
  const exit = new Promise((resolve, reject) => {
    child.on('error', reject)
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`Could not decompress ${file} (exit code ${code}).`))))
  })
  yield* createInterface({ input: child.stdout, crlfDelay: Infinity })
  await exit
}

async function loadEngine() {
  // runnerImport runs in-process: a dev server's ssrLoadModule timed out after 60 s on each module. The engine has only relative imports, so no config.
  const { runnerImport } = await import('vite')
  return (await runnerImport(join(root, 'src', 'engine', 'index.ts'), { configFile: false, logLevel: 'error' })).module
}

async function main() {
  download(process.argv.includes('--refresh'))
  const engine = await loadEngine()
  const words = JSON.parse(readFileSync(join(root, 'data', 'words.json'), 'utf8'))
  const rules = JSON.parse(readFileSync(join(root, 'data', 'rules.json'), 'utf8'))
  const conjugations = engine.calculateAllConjugations(words, rules)
  const readings = engine.calculateAllReadingConjugations(words, rules)
  const wordForms = {}
  for (const key of Object.keys(words)) {
    if (!words[key].unverified) wordForms[key] = engine.getVerbForms(conjugations[key], readings[key]).kanji
  }
  const answerIndex = buildAnswerIndex(wordForms)

  const trust = await loadTrust()

  const dropped = { [DISTRUST.native]: 0, [DISTRUST.notOk]: 0, [`longer than ${MAX_LENGTH} characters`]: 0, 'no English translation': 0, 'contains no Accepted Answer of any Word': 0 }
  const candidates = new Map()
  let total = 0
  for await (const line of lines('jpn')) {
    const [id, , text, user] = line.split('\t')
    total++
    const distrust = trust.reason({ id: Number(id), user })
    if (distrust) dropped[distrust]++
    else if ([...text].length > MAX_LENGTH) dropped[`longer than ${MAX_LENGTH} characters`]++
    else candidates.set(Number(id), text)
  }

  const englishOf = new Map()
  for await (const line of lines('links')) {
    const [jpn, eng] = line.split('\t').map(Number)
    if (candidates.has(jpn) && (!englishOf.has(jpn) || eng < englishOf.get(jpn))) englishOf.set(jpn, eng)
  }
  const wanted = new Set(englishOf.values())
  const englishText = new Map()
  for await (const line of lines('eng')) {
    const [id, , text] = line.split('\t')
    if (wanted.has(Number(id))) englishText.set(Number(id), text)
  }

  const perWord = { 'contains more than one Accepted Answer of the Word': 0, 'the Accepted Answer fits more than one Form': 0, [`over the limit of ${PER_WORD_FORM} sentences per Word and Form`]: 0 }
  const sentences = {}
  const count = (key, form) => (sentences[key] ?? []).filter((s) => s.form === form).length
  for (const [id, text] of [...candidates].sort((a, b) => a[0] - b[0])) {
    const en = englishText.get(englishOf.get(id))
    if (!en) {
      dropped['no English translation']++
      continue
    }
    const found = findAnswers(text, answerIndex)
    if (found.size === 0) dropped['contains no Accepted Answer of any Word']++
    for (const [key, matches] of found) {
      const verdict = judge(matches, text)
      if (!verdict.ok) perWord[verdict.reason]++
      else if (count(key, verdict.form) >= PER_WORD_FORM) perWord[`over the limit of ${PER_WORD_FORM} sentences per Word and Form`]++
      else (sentences[key] ??= []).push({ jp: text, en, form: verdict.form, blank: verdict.blank, id })
    }
  }

  // The hand-written sentences of the old beta mode stay, as Example Sentences in the dictionary Form.
  const hand = JSON.parse(readFileSync(handPath, 'utf8'))
  for (const [key, list] of Object.entries(hand)) {
    for (const { jp, en } of list) (sentences[key] ??= []).unshift({ jp, en, form: 'dictionary', blank: words[key].dictionary })
  }

  const sorted = Object.fromEntries(Object.keys(words).filter((key) => sentences[key]).map((key) => [key, sentences[key]]))
  // One Word per line: compact, but a re-run still gives a readable diff.
  writeFileSync(outPath, '{\n' + Object.entries(sorted).map(([key, list]) => `${JSON.stringify(key)}: ${JSON.stringify(list)}`).join(',\n') + '\n}\n')

  const kept = Object.values(sorted).flat()
  const pairs = Object.values(sorted).reduce((n, list) => n + new Set(list.map((s) => s.form)).size, 0)
  const noSentence = Object.keys(wordForms).filter((key) => !sorted[key])
  const exportDate = statSync(join(cacheDir, FILES.jpn.split('/').pop())).mtime.toISOString().slice(0, 10)
  writeFileSync(
    reportPath,
    [
      '# Example Sentences from Tatoeba',
      '',
      `Made by \`node scripts/build-sentences.mjs\` from the Tatoeba export downloaded on ${exportDate}. Do not edit by hand.`,
      '',
      `${total} Japanese sentences read. ${kept.length} Example Sentences kept (${kept.filter((s) => s.id).length} from Tatoeba, ${kept.filter((s) => !s.id).length} hand-written) for ${Object.keys(sorted).length} Words and ${pairs} Word × Form pairs.`,
      '',
      '## Sentences dropped',
      '',
      '| Reason | Sentences |',
      '|---|---|',
      ...Object.entries(dropped).map(([reason, n]) => `| ${reason} | ${n} |`),
      '',
      'A sentence can contain several Words. These counts are per Word and sentence:',
      '',
      '| Reason | Word × sentence pairs |',
      '|---|---|',
      ...Object.entries(perWord).map(([reason, n]) => `| ${reason} | ${n} |`),
      '',
      '## Sentences kept per Form',
      '',
      '| Form | Sentences |',
      '|---|---|',
      ...Object.entries(kept.reduce((acc, s) => ({ ...acc, [s.form]: (acc[s.form] ?? 0) + 1 }), {}))
        .sort((a, b) => b[1] - a[1])
        .map(([form, n]) => `| ${form} | ${n} |`),
      '',
      `## Words with no sentence (${noSentence.length})`,
      '',
      noSentence.join('、'),
      '',
    ].join('\n'),
  )
  console.log(`Example Sentences of Words: kept ${kept.length}, dropped ${Object.values(dropped).reduce((a, b) => a + b, 0)} (${dropped[DISTRUST.native]} not by a native speaker, ${dropped[DISTRUST.notOk]} marked as not OK).`)
  console.log(`Kept ${kept.length} sentences for ${Object.keys(sorted).length} Words. ${noSentence.length} Words have no sentence. See ${reportPath}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
