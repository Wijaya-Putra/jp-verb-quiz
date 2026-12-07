// Generates the JLPT Drill 表記 questions (issue #124) for N5–N2 (N1 has no 表記), from the Words and their native Tatoeba sentences.
//   node scripts/kanji-writing.mjs   (npm run build-jlpt runs it after build-jlpt.mjs)
// The Distractors follow docs/research/jlpt-question-rules.md 4.2, with real jōyō kanji only: KANJIDIC2 gives the readings,
// KRADFILE the parts. Writes data/jlpt/<level>/kanji-writing.json.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hash, joinParts, kana, targetReading, tokenParts } from './build-jlpt.mjs'
import { JMDICT_VERSION, loadJmdict } from './check-words.mjs'
import { makeTokenizer, MISREAD, toHiragana } from './reading.mjs'

const KANJI = /[\p{Script=Han}々]/u

/** { kanji: { on, kun, parts, radical, freq, meaning } } for the jōyō kanji (KANJIDIC2 grades 1–8), from KANJIDIC2 and KRADFILE. */
export function kanjiTable(kanjidic, kradfile) {
  const table = {}
  for (const c of kanjidic.characters) {
    // KANJIDIC2 gives grade null to a kanji without a grade, and null <= 8 is true.
    if (!(c.misc.grade >= 1 && c.misc.grade <= 8)) continue
    const group = c.readingMeaning?.groups[0]
    const readings = c.readingMeaning?.groups.flatMap((g) => g.readings) ?? []
    table[c.literal] = {
      on: readings.filter((r) => r.type === 'ja_on').map((r) => toHiragana(r.value).replace(/-/g, '')),
      // ま.つ: the kanji reads ま; the okurigana つ is not part of it.
      kun: readings.filter((r) => r.type === 'ja_kun').map((r) => r.value.replace(/-/g, '').split('.')[0]),
      parts: kradfile.kanji[c.literal] ?? [],
      radical: c.radicals.find((r) => r.type === 'classical')?.value,
      freq: c.misc.frequency ?? 9999,
      meaning: group?.meanings.find((m) => m.lang === 'en')?.value ?? '',
    }
  }
  return table
}

const VOICED = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' }
const HALF_VOICED = { は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ' }

/** How a kanji reading can sound inside a word: voiced after the first kanji (ゆ + け → ゆげ), a small っ before the next kanji (がく → がっ). */
function soundVariants(reading, first, last) {
  const starts = [reading]
  if (!first && VOICED[reading[0]]) starts.push(VOICED[reading[0]] + reading.slice(1))
  if (!first && HALF_VOICED[reading[0]]) starts.push(HALF_VOICED[reading[0]] + reading.slice(1))
  return last ? starts : starts.flatMap((r) => (/[つちくき]$/.test(r) ? [r, r.slice(0, -1) + 'っ'] : [r]))
}

/** The dictionary reading of each kanji of the stem, or null when the readings of KANJIDIC2 do not make the stem reading. */
function splitReading(stem, reading, table) {
  const chars = [...stem]
  const go = (i, rest) => {
    if (i === chars.length) return rest === '' ? [] : null
    for (const base of [...table[chars[i]].on, ...table[chars[i]].kun]) {
      for (const v of soundVariants(base, i === 0, i === chars.length - 1)) {
        const after = rest.startsWith(v) && go(i + 1, rest.slice(v.length))
        if (after) return [base, ...after]
      }
    }
    return null
  }
  return go(0, reading)
}

/** Two kanji look alike when they share a part and differ in at most 2 parts (待/持: 彳 for 扎; 大/太: 丶 added). */
function looksAlike(a, b) {
  const shared = a.parts.filter((p) => b.parts.includes(p)).length
  return shared > 0 && a.parts.length + b.parts.length - 2 * shared <= 2
}

/** The most common kanji first; the seed turns the 6 most common, so the questions vary. */
function ranked(list, table, seed) {
  const top = [...list].sort((a, b) => table[a].freq - table[b].freq || a.localeCompare(b)).slice(0, 6)
  const s = seed % (top.length || 1)
  return [...top.slice(s), ...top.slice(0, s)]
}

/**
 * The partner kanji for slot i of the stem, as [{ kanji, why }], in the order of `kinds`:
 * 'look' (a look-alike), 'reading' (the same reading), 'radical' (the same radical). No kanji of the stem, and no part of the kanji, is a partner.
 */
function partners(chars, i, kinds, { table, seed, split }) {
  const k = chars[i]
  const me = table[k]
  // A part of the kanji (二 in 会) is too simple to pass for it.
  const all = Object.keys(table).filter((x) => !chars.includes(x) && !me.parts.includes(x))
  const sameReading = (x) => (me.on.includes(split[i]) ? table[x].on : table[x].kun).includes(split[i])
  const tests = {
    look: [(x) => looksAlike(me, table[x]), `looks like ${k}`],
    reading: [(x) => split && sameReading(x), `also reads ${split?.[i]}, like ${k}`],
    radical: [(x) => me.radical && table[x].radical === me.radical, `has the same radical as ${k}`],
  }
  const found = new Map()
  for (const kind of kinds) {
    const [test, why] = tests[kind]
    for (const x of ranked(all.filter(test), table, seed)) if (!found.has(x)) found.set(x, `${x} (${table[x].meaning}) ${why}`)
  }
  return [...found].map(([kanji, why]) => ({ kanji, why }))
}

/**
 * A wrong okurigana for a one-kanji stem, as { text, dictionary }, or null: the first okurigana kana moves into the kanji
 * (大きい → 大い), or else the last kana of the kanji's reading moves into the okurigana (考えた → 考がえた).
 */
function okuriganaShift(target, dictionaryTail) {
  const { stem, stemReading, tail } = target
  if (tail.length >= 2 && tail[0] === dictionaryTail[0] && !/[っんゃゅょ]/.test(tail[0] + tail[1])) return { text: stem + tail.slice(1), dictionary: stem + dictionaryTail.slice(1) }
  if (stemReading.length >= 2) return { text: stem + stemReading.at(-1) + tail, dictionary: stem + stemReading.at(-1) + dictionaryTail }
  return null
}

/**
 * The 表記 Distractors of one target (research 4.2), or null when none fit: { correct, distractors: [{ text, changes }] }.
 * word: { dictionary, reading }; target: from targetReading; table: from kanjiTable; isSpelling(form, reading): JMdict
 * writes the dictionary form `form` with this reading. No Distractor is a correct spelling of the target, and every kanji is in the table.
 * patterns: 'grid' (2 kanji, a partner each, 2 × 2), 'shared-part' (one slot, 3 kanji with a shared part), 'okurigana' (1 kanji, kanji × okurigana).
 */
export function kanjiWriting(word, target, { table, level, seed, isSpelling, patterns = ['grid', 'shared-part', 'okurigana'] }) {
  const chars = [...target.stem]
  const dictionaryTail = word.dictionary.slice(target.stem.length)
  const split = splitReading(target.stem, target.stemReading, table)
  const options = { table, seed, split }
  const correct = target.stem + target.tail
  const replace = (i, x) => chars.map((c, j) => (j === i ? x : c)).join('')
  const make = (stem, changes) => ({ text: stem + target.tail, dictionary: stem + dictionaryTail, changes })
  const valid = (list) => new Set([correct, ...list.map((d) => d.text)]).size === 4 && !list.some((d) => isSpelling(d.dictionary, word.reading))
  const done = (list) => ({ correct, distractors: list.map(({ text, changes }) => ({ text, changes })) })

  const build = {
    grid() {
      if (chars.length !== 2) return null
      // The N2 grid pairs same-reading kanji (保険 / 保検); N3–N5 also use look-alike kanji (復習 / 複習).
      const kinds = level === 'N2' ? ['reading'] : ['look', 'reading']
      const [as, bs] = [0, 1].map((i) => partners(chars, i, kinds, options))
      for (const a of as) {
        for (const b of bs) {
          const list = [make(a.kanji + chars[1], [a.why]), make(chars[0] + b.kanji, [b.why]), make(a.kanji + b.kanji, [a.why, b.why])]
          if (valid(list)) return done(list)
        }
      }
      return null
    },
    'shared-part'() {
      for (let k = 0; k < chars.length; k++) {
        const i = (seed + k) % chars.length
        const list = partners(chars, i, ['look', 'radical'], options)
          .map((p) => make(replace(i, p.kanji), [p.why]))
          .filter((d) => valid([d, { text: '#1' }, { text: '#2' }]))
          .slice(0, 3)
        if (list.length === 3 && valid(list)) return done(list)
      }
      return null
    },
    okurigana() {
      const shift = chars.length === 1 && okuriganaShift(target, dictionaryTail)
      if (!shift) return null
      const wrong = `the okurigana is wrong: ${correct}, not ${shift.text}`
      for (const p of partners(chars, 0, ['look'], options)) {
        const list = [make(p.kanji, [p.why]), { ...shift, changes: [wrong] }, { text: p.kanji + shift.text.slice(1), dictionary: p.kanji + shift.dictionary.slice(1), changes: [p.why, wrong] }]
        if (valid(list)) return done(list)
      }
      return null
    },
  }
  for (let k = 0; k < patterns.length; k++) {
    const made = build[patterns[(seed + k) % patterns.length]]()
    if (made) return made
  }
  return null
}

// ---- One question ----

/** The 表記 instruction in the wording style of each level (research 4.2). */
const INSTRUCTIONS = {
  N5: '＿＿＿の ことばは どう かきますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。',
  N3: '＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。',
  N2: '＿＿＿の言葉を漢字で書くとき、最もよいものを1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N4 = INSTRUCTIONS.N5

/** Why a sentence gives no 表記 question. */
export const DROP = {
  form: 'the Form has no kanji part of the Word',
  shape: 'the kanji part is not 1 or 2 jōyō kanji',
  twice: 'the Form occurs more than once',
  word: 'the Form is not one whole kuromoji word',
  reading: 'kuromoji reads the Form another way',
  unknown: 'kuromoji does not know a word of the sentence',
  misread: 'kuromoji reads the sentence wrongly',
  distractors: 'no Distractor pattern fits',
}

/**
 * A 表記 question for one Word in one Tatoeba sentence, or { reason } from DROP. The target shows in hiragana; the choices are spellings.
 * word: { dictionary, reading }; sentence: { id, ja, blank }; tokens: kuromoji tokens; easyKanji: the kanji without furigana;
 * table and isSpelling: as for kanjiWriting.
 */
export function buildWritingQuestion({ word, sentence, level, tokens, easyKanji, table, isSpelling }) {
  const { ja, blank } = sentence
  const target = targetReading(word.dictionary, word.reading, blank)
  if (!target) return { reason: DROP.form }
  if (!/^\p{Script=Han}{1,2}$/u.test(target.stem) || [...target.stem].some((ch) => !table[ch])) return { reason: DROP.shape }
  if (ja.indexOf(blank) !== ja.lastIndexOf(blank)) return { reason: DROP.twice }
  if (MISREAD.test(ja)) return { reason: DROP.misread }
  if (tokens.some((t) => t.word_type === 'UNKNOWN' && KANJI.test(t.surface_form))) return { reason: DROP.unknown }

  const hiragana = target.stemReading + target.tail
  const start = ja.indexOf(blank)
  const end = start + blank.length
  const stem = []
  let targetKana = ''
  let at = 0
  // shortcut: this walk repeats the one of buildQuestion in build-jlpt.mjs with another target text; share it when both builders settle.
  for (const t of tokens) {
    const text = ja.slice(at, at + t.surface_form.length)
    const inside = at >= start && at + text.length <= end
    if (!inside && at < end && at + text.length > start) return { reason: DROP.word }
    if (inside) targetKana += kana(t)
    else stem.push(...tokenParts(text, kana(t), easyKanji))
    if (at + text.length === end) stem.push({ text: hiragana, target: true })
    at += text.length
  }
  if (toHiragana(targetKana) !== hiragana) return { reason: DROP.reading }

  const id = `${level.toLowerCase()}-kanji-writing-${sentence.id}-${word.dictionary}`
  const made = kanjiWriting(word, target, { table, level, seed: hash(id), isSpelling })
  if (!made) return { reason: DROP.distractors }
  const answer = hash(id + '#answer') % 4
  const choices = made.distractors.map((d) => d.text)
  choices.splice(answer, 0, made.correct)
  const explanation = [`${hiragana} is written ${made.correct}.`, ...made.distractors.map((d) => `${d.text}: ${d.changes.join('; ')}.`)].join(' ')
  return { id, level, type: 'kanji-writing', instruction: INSTRUCTIONS[level], stem: joinParts(stem), choices, answer, explanation, source: 'generated', tatoeba: sentence.id }
}

// ---- The build ----

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cacheDir = join(root, 'scripts', '.cache')
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

/** A file of the jmdict-simplified release of JMDICT_VERSION (kanjidic2-en, kradfile), downloaded once into the cache. */
function loadRelease(name) {
  const file = join(cacheDir, `${name}-${JMDICT_VERSION.split('+')[0]}.json`)
  if (!existsSync(file)) {
    const v = encodeURIComponent(JMDICT_VERSION)
    mkdirSync(cacheDir, { recursive: true })
    execFileSync('curl', ['-sSfL', '-o', `${name}.tgz`, `https://github.com/scriptin/jmdict-simplified/releases/download/${v}/${name}-${v}.json.tgz`], { cwd: cacheDir, stdio: 'inherit' })
    execFileSync('tar', ['-xzf', `${name}.tgz`], { cwd: cacheDir, stdio: 'inherit' })
  }
  return readJson(file)
}

const LEVELS = ['N5', 'N4', 'N3', 'N2']
/** As for 漢字読み: one Word gives at most this many questions. */
const PER_WORD = 2
const SKIP_GROUPS = ['kuru', 'ii', 'copula']

async function main() {
  const table = kanjiTable(loadRelease('kanjidic2-en'), loadRelease('kradfile'))
  const spellings = new Set()
  for (const entry of loadJmdict().words) for (const k of entry.kanji) for (const r of entry.kana) spellings.add(`${k.text}|${r.text}`)
  // JMdict writes 勉強, not 勉強する; and 綺麗, not 綺麗だ.
  const isSpelling = (form, reading) => spellings.has(`${form}|${reading}`) || (/(する|だ)$/.test(form) && spellings.has(`${form.replace(/(する|だ)$/, '')}|${reading.replace(/(する|だ)$/, '')}`))
  const words = readJson(join(root, 'data', 'words.json'))
  const sentences = readJson(join(root, 'data', 'sentences.json'))
  const tokenize = await makeTokenizer()
  const easyKanji = new Set()
  const seen = new Set()
  for (const level of LEVELS) {
    const levelWords = Object.entries(words).filter(([, w]) => w.level === level)
    // shortcut: as in build-jlpt.mjs, the kanji of the Words of the level stand for the kanji of the level; use a kanji list by level when one is in the data.
    for (const [, w] of levelWords) for (const ch of w.dictionary) if (KANJI.test(ch)) easyKanji.add(ch)
    const questions = []
    const drops = {}
    for (const [key, w] of levelWords) {
      if (SKIP_GROUPS.includes(w.group)) continue
      const made = []
      for (const sentence of sentences[key] ?? []) {
        // Only Tatoeba sentences: the hand-written ones have no native-speaker check.
        if (!sentence.id) continue
        const q = buildWritingQuestion({ word: { dictionary: w.dictionary, reading: w.reading }, sentence: { id: sentence.id, ja: sentence.jp, blank: sentence.blank }, level, tokens: tokenize(sentence.jp), easyKanji, table, isSpelling })
        if (q.reason) drops[q.reason] = (drops[q.reason] ?? 0) + 1
        else if (!seen.has(q.id)) {
          seen.add(q.id)
          made.push(q)
        }
      }
      const ruby = (q) => q.stem.filter((p) => p.ruby).length
      const length = (q) => q.stem.reduce((n, p) => n + p.text.length, 0)
      questions.push(...made.sort((a, b) => ruby(a) - ruby(b) || length(a) - length(b)).slice(0, PER_WORD))
    }
    const dir = join(root, 'data', 'jlpt', level.toLowerCase())
    mkdirSync(dir, { recursive: true })
    // One question per line: a rebuild gives a readable diff.
    writeFileSync(join(dir, 'kanji-writing.json'), `[\n${questions.map((q) => JSON.stringify(q)).join(',\n')}\n]\n`)
    console.log(`${level}: ${questions.length} questions; dropped:`, drops)
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
