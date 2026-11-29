// Checks every Word in src/data/words.json against JMdict (issue #2).
//   node scripts/check-words.mjs
// - Corrects a Word's Verb Group when JMdict clearly gives a different one.
// - Marks a Word `"unverified": true` when JMdict has no match or the match is ambiguous.
// - Reports Word keys that are not a JMdict spelling of the Word.
// Writes src/data/words.json and scripts/word-check-report.md. Same input gives the same output.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Pinned so that each run checks against the same JMdict.
const JMDICT_VERSION = '3.6.2+20261123231529'
const JMDICT_URL = `https://github.com/scriptin/jmdict-simplified/releases/download/${encodeURIComponent(JMDICT_VERSION)}/jmdict-eng-${encodeURIComponent(JMDICT_VERSION)}.json.tgz`

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cacheDir = join(root, 'scripts', '.cache')
const wordsPath = join(root, 'src', 'data', 'words.json')
const reportPath = join(root, 'scripts', 'word-check-report.md')

const GODAN = ['v5k', 'v5g', 'v5s', 'v5t', 'v5n', 'v5b', 'v5m', 'v5r', 'v5u']
/** The JMdict part-of-speech tags that agree with each Verb Group. */
const ACCEPT = {
  godan: GODAN,
  ichidan: ['v1', 'v1-s'],
  iru: ['v1'],
  aru: ['v5r-i'],
  iku: ['v5k-s'],
  tou: ['v5u-s'],
  honorific: ['v5aru'],
  kuru: ['vk'],
  suru: ['vs', 'vs-i', 'vs-s'],
  zuru: ['vz'],
  'i-adjective': ['adj-i'],
  ii: ['adj-ix'],
  'na-adjective': ['adj-na'],
}
/** Groups whose rules are suffix rules, so any Word with the right JMdict tag can move into them. */
const CORRECTABLE = ['godan', 'ichidan', 'tou', 'honorific', 'zuru', 'i-adjective']
/** Groups whose dictionary form is not the JMdict headword (する / だ added), so a group change needs a new dictionary form. */
const FIXED_FORM = ['suru', 'na-adjective', 'copula']
/** Checked by hand: JMdict lists だ, not 学生だ. */
const SKIP = ['copula']

function loadJmdict() {
  mkdirSync(cacheDir, { recursive: true })
  let file = readdirSync(cacheDir).find((f) => f.startsWith(`jmdict-eng-${JMDICT_VERSION.split('+')[0]}`) && f.endsWith('.json'))
  if (!file) {
    const tgz = join(cacheDir, 'jmdict.tgz')
    if (!existsSync(tgz)) execFileSync('curl', ['-sSfL', '-o', tgz, JMDICT_URL], { stdio: 'inherit' })
    execFileSync('tar', ['-xzf', 'jmdict.tgz'], { cwd: cacheDir, stdio: 'inherit' })
    file = readdirSync(cacheDir).find((f) => f.endsWith('.json'))
  }
  const data = JSON.parse(readFileSync(join(cacheDir, file), 'utf8'))
  if (!data.dictDate || !Array.isArray(data.words)) throw new Error(`${file} is not a jmdict-simplified file`)
  return data
}

export function indexEntries(entries) {
  const byText = new Map()
  for (const entry of entries) {
    for (const { text } of [...entry.kanji, ...entry.kana]) {
      if (!byText.has(text)) byText.set(text, [])
      byText.get(text).push(entry)
    }
  }
  return byText
}

const stripDa = (s) => s.replace(/だ$/, '')
const stripSuru = (s) => s.replace(/する$/, '')
/** "こす (みずを～)" -> "こす" */
const stripNote = (s) => s.replace(/\s*\(.*\)$/, '')

/** JMdict entries that have this dictionary form and this reading. */
function lookup(byText, text, reading) {
  return (byText.get(text) ?? []).filter((entry) => entry.kana.some((k) => k.text === reading))
}

function candidatesFor(word, byText) {
  const { group, dictionary, reading } = word
  if (group === 'na-adjective') return lookup(byText, stripDa(dictionary), stripDa(reading))
  if (group !== 'suru') return lookup(byText, dictionary, reading)
  // A suru Word is a noun tagged vs (勉強), or a whole verb tagged vs-s / vs-i (愛する).
  return [...lookup(byText, stripSuru(dictionary), stripSuru(reading)), ...lookup(byText, dictionary, reading)]
}

const posOf = (entries) => new Set(entries.flatMap((e) => e.sense.flatMap((s) => s.partOfSpeech)))

/** The suffix-rule groups that the JMdict tags give. */
function correctableGroups(pos) {
  return CORRECTABLE.filter((group) => ACCEPT[group].some((tag) => pos.has(tag)))
}

/** True when the key is a normal (not search-only) JMdict spelling of one of the matched entries. */
function keyMatches(key, word, entries) {
  const text = stripNote(key)
  const texts = [text, stripSuru(text), stripDa(text)]
  const spellings = entries.flatMap((e) => [...e.kanji, ...e.kana]).filter((s) => !s.tags.includes('sK') && !s.tags.includes('sk'))
  return spellings.some((s) => texts.includes(s.text))
}

const glosses = (entries) => [...new Set(entries.flatMap((e) => e.sense.flatMap((s) => s.gloss.map((g) => g.text))))].slice(0, 4).join('; ')

/** Pure check of one Word: the new group (or null), whether it is unverified, why, and a key mismatch flag. */
export function checkWord(key, word, byText) {
  if (SKIP.includes(word.group)) return { group: word.group, unverified: false, keyMismatch: false }
  const entries = candidatesFor(word, byText)
  if (entries.length === 0) return { group: word.group, unverified: true, reason: 'no JMdict entry has this dictionary form and reading', keyMismatch: false, entries }
  const keyMismatch = !keyMatches(key, word, entries)
  const pos = posOf(entries)
  if (ACCEPT[word.group]?.some((tag) => pos.has(tag))) return { group: word.group, unverified: false, keyMismatch, entries }
  const groups = correctableGroups(pos)
  if (groups.length === 1 && !FIXED_FORM.includes(word.group)) return { group: groups[0], unverified: false, keyMismatch, entries }
  const why = groups.length > 1 ? `ambiguous: JMdict gives ${groups.join(', ')}` : `JMdict gives [${[...pos].join(', ')}]`
  return { group: word.group, unverified: true, reason: why, keyMismatch, entries }
}

function main() {
  const jmdict = loadJmdict()
  const byText = indexEntries(jmdict.words)
  const raw = readFileSync(wordsPath, 'utf8')
  const words = JSON.parse(raw)
  const corrected = []
  const unverified = []
  const keyMismatches = []

  for (const [key, word] of Object.entries(words)) {
    const result = checkWord(key, word, byText)
    const row = `| ${key} | ${word.dictionary} | ${word.reading} | ${word.group} | ${word.meaning} | ${result.entries ? glosses(result.entries) : ''} |`
    if (result.group !== word.group) {
      corrected.push(`| ${key} | ${word.dictionary} | ${word.reading} | ${word.group} → ${result.group} | ${glosses(result.entries)} |`)
      word.tags = word.tags.map((tag) => (tag === word.group ? result.group : tag))
      word.group = result.group
    }
    if (result.unverified) {
      word.unverified = true
      unverified.push(`${row.slice(0, -1)} ${result.reason} |`)
    } else {
      delete word.unverified
    }
    if (result.keyMismatch) keyMismatches.push(row)
  }

  const eol = raw.includes('\r\n') ? '\r\n' : '\n'
  writeFileSync(wordsPath, JSON.stringify(words, null, 4).replace(/\n/g, eol) + (raw.endsWith('\n') ? eol : ''))

  const head = '| Key | Dictionary form | Reading | Verb Group | Meaning | JMdict glosses |'
  const sep = '|---|---|---|---|---|---|'
  writeFileSync(
    reportPath,
    [
      '# Word check against JMdict',
      '',
      `Made by \`node scripts/check-words.mjs\` from JMdict ${jmdict.dictDate} (jmdict-simplified ${JMDICT_VERSION}). Do not edit by hand.`,
      '',
      `${Object.keys(words).length} Words checked: ${corrected.length} corrected, ${unverified.length} unverified, ${keyMismatches.length} key mismatches.`,
      '',
      `## Corrected Verb Groups (${corrected.length})`,
      '',
      'Corrected only in this run. A later run shows them as correct.',
      '',
      '| Key | Dictionary form | Reading | Verb Group | JMdict glosses |',
      '|---|---|---|---|---|',
      ...corrected,
      '',
      `## Unverified Words (${unverified.length})`,
      '',
      'These Words stay in words.json but never appear in a quiz. Fix the dictionary form, reading or Verb Group, then run the script again.',
      '',
      `${head} Reason |`,
      `${sep}---|`,
      ...unverified,
      '',
      `## Key mismatches (${keyMismatches.length})`,
      '',
      'The key is not a normal JMdict spelling of the Word. Keys do not change (they are permanent IDs). Compare the meaning with the JMdict glosses, then correct the dictionary form, reading or meaning, or mark the Word unverified.',
      '',
      head,
      sep,
      ...keyMismatches,
      '',
    ].join('\n'),
  )
  console.log(`Corrected ${corrected.length}, unverified ${unverified.length}, key mismatches ${keyMismatches.length}. See ${reportPath}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
