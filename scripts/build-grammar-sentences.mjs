// Adds Tatoeba Example Sentences to the Grammar Patterns (issue #47) and to each use of a Particle (issue #97).
//   node scripts/build-grammar-sentences.mjs            (uses the cached Tatoeba export)
//   node scripts/build-grammar-sentences.mjs --refresh  (downloads the latest Tatoeba export first)
// For each Grammar Pattern with a `match`, keeps up to PER_PATTERN Tatoeba sentences that
//   1. a native Japanese speaker owns and no Tatoeba user marks as not OK (ADR 0006),
//   2. have MIN_LENGTH to MAX_LENGTH characters and an English translation,
//   3. contain the match, are not in the pattern's `exclude` list of Tatoeba IDs, and are not already one of its own examples.
// Each use of a Particle has its own `match`, `exclude` and examples, and gets sentences the same way.
// The shortest sentences win (a learner reads them more easily), then the lowest Tatoeba IDs, so the same export gives the same output.
// Each Particle also gets up to QUESTIONS_WANTED sentences for its Particle Questions, with the blank marked by kuromoji (issue #120);
// a Particle with fewer than QUESTIONS_MIN is not offered.
// Writes data/grammar-sentences.json, data/particle-sentences.json and data/particle-questions.json.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { download, lines, loadTrust } from './build-sentences.mjs'
import { pickQuestions } from './particle-questions.mjs'
import { makeReader, makeTokenizer } from './reading.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const grammarDir = join(root, 'content', 'grammar')
const particleDir = join(root, 'content', 'particles')
const outPath = join(root, 'data', 'grammar-sentences.json')
const particleOutPath = join(root, 'data', 'particle-sentences.json')
const questionsOutPath = join(root, 'data', 'particle-questions.json')
const MIN_LENGTH = 8
const MAX_LENGTH = 40
const PER_PATTERN = 3
const QUESTIONS_WANTED = 30
export const QUESTIONS_MIN = 20

export function frontmatter(text) {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  return front && parse(front[1])
}

/** { re, exclude, known }: the RegExp of an entry's match, the Tatoeba IDs to skip and the Japanese of its own examples. */
const matchOf = (entry) => ({ re: new RegExp(entry.match), exclude: entry.exclude ?? [], known: (entry.examples ?? []).map((e) => e.ja) })

/** slug → the match of each Grammar Pattern file with a match. */
export function readMatches(files) {
  const matches = {}
  for (const [slug, text] of Object.entries(files)) {
    const data = frontmatter(text)
    if (data?.match) matches[slug] = matchOf(data)
  }
  return matches
}

/** "slug#n" → the match of use n of each Particle file, for each use with a match. */
export function readUseMatches(files) {
  const matches = {}
  for (const [slug, text] of Object.entries(files)) {
    for (const [i, use] of (frontmatter(text)?.uses ?? []).entries()) if (use.match) matches[`${slug}#${i}`] = matchOf(use)
  }
  return matches
}

/** slug → { particle, uses, exclude }: a Particle's text, the title and RegExp of each use, and the Tatoeba IDs that any use skips. */
export function readParticles(files) {
  const particles = {}
  for (const [slug, text] of Object.entries(files)) {
    const data = frontmatter(text)
    const uses = (data?.uses ?? []).filter((use) => use.match)
    particles[slug] = { particle: String(data.particle), uses: uses.map((use) => ({ title: String(use.title), re: new RegExp(use.match) })), exclude: uses.flatMap((use) => use.exclude ?? []) }
  }
  return particles
}

/** Picks, for each pattern, the first `limit` sentences (in the given order) that contain its match. */
export function pickSentences(sentences, matches, limit = PER_PATTERN) {
  const picked = {}
  for (const sentence of sentences) {
    for (const [slug, { re, exclude, known = [] }] of Object.entries(matches)) {
      const list = (picked[slug] ??= [])
      if (list.length < limit && !exclude.includes(sentence.id) && !known.includes(sentence.ja) && re.test(sentence.ja)) list.push(sentence)
    }
  }
  return picked
}

export const readDir = (dir) =>
  Object.fromEntries(
    readdirSync(dir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => [f.replace(/\.mdx$/, ''), readFileSync(join(dir, f), 'utf8')]),
  )

/**
 * The Tatoeba sentences of the cached export after the filter of ADR 0006. sentences: the ones of MIN_LENGTH to maxLength
 * characters with an English translation, { ja, en, id }, the shortest first, then the lowest ID. distrusted: the texts of that
 * length that the filter drops. corpus: the texts of any length that the filter keeps.
 */
export async function readTatoeba(maxLength = MAX_LENGTH) {
  const trust = await loadTrust()
  const candidates = new Map()
  // Sentences of the right length that the filter drops: each set counts the ones its matches find.
  const distrusted = []
  const corpus = []
  for await (const line of lines('jpn')) {
    const [id, , text, user] = line.split('\t')
    const trusted = !trust.reason({ id: Number(id), user })
    if (trusted) corpus.push(text)
    if ([...text].length < MIN_LENGTH || [...text].length > maxLength) continue
    if (!trusted) distrusted.push(text)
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

  const sentences = [...candidates]
    .sort((a, b) => a[1].length - b[1].length || a[0] - b[0])
    .filter(([id]) => englishText.has(englishOf.get(id)))
    .map(([id, ja]) => ({ ja, en: englishText.get(englishOf.get(id)), id }))
  return { sentences, distrusted, corpus }
}

async function main() {
  download(process.argv.includes('--refresh'))
  const matches = readMatches(readDir(grammarDir))
  const particleFiles = readDir(particleDir)
  const useMatches = readUseMatches(particleFiles)
  const { sentences, distrusted } = await readTatoeba()
  const picked = pickSentences(sentences, { ...matches, ...useMatches })
  const sorted = Object.fromEntries(Object.keys(matches).sort().map((slug) => [slug, picked[slug]]))
  writeFileSync(outPath, JSON.stringify(sorted, null, 1) + '\n')
  // slug → one list of sentences for each use, in use order; a use with no match gets an empty list.
  // A Particle sentence also gets its reading in kana and romaji, for a beginner.
  const read = await makeReader()
  const byParticle = {}
  for (const key of Object.keys(useMatches)) {
    const [slug, i] = key.split('#')
    ;(byParticle[slug] ??= [])[Number(i)] = picked[key]?.map((s) => ({ ...s, ...read(s.ja) }))
  }
  const particles = Object.fromEntries(Object.keys(byParticle).sort().map((slug) => [slug, Array.from(byParticle[slug], (list) => list ?? [])]))
  writeFileSync(particleOutPath, JSON.stringify(particles, null, 1) + '\n')
  const report = (name, set, kept) => {
    const res = Object.values(set).map((m) => m.re)
    console.log(`${name}: kept ${kept}, dropped ${distrusted.filter((ja) => res.some((re) => re.test(ja))).length} not by a native speaker or marked as not OK.`)
  }
  report('Grammar Patterns', matches, Object.values(sorted).flat().length)
  report('Particles', useMatches, Object.values(particles).flat(2).length)

  const { questions, drops } = pickQuestions(sentences, readParticles(particleFiles), await makeTokenizer(), { want: QUESTIONS_WANTED, min: QUESTIONS_MIN })
  writeFileSync(questionsOutPath, JSON.stringify(Object.fromEntries(Object.keys(questions).sort().map((slug) => [slug, questions[slug]])), null, 1) + '\n')
  for (const [slug, q] of Object.entries(questions)) {
    const dropped = Object.entries(drops[slug]).map(([reason, n]) => `${n} ${reason}`).join(', ')
    console.log(`Particle Questions ${q.particle} (${slug}): ${q.sentences.length}${q.offered ? '' : ' (not offered)'}; dropped ${dropped || 'none'}.`)
  }
  const short = Object.keys({ ...matches, ...useMatches }).filter((key) => (picked[key]?.length ?? 0) < PER_PATTERN)
  console.log(`Tatoeba sentences for ${Object.keys(matches).length} Grammar Patterns and ${Object.keys(useMatches).length} Particle uses. Fewer than ${PER_PATTERN}: ${short.join(', ') || 'none'}.`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
