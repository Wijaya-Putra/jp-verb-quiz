// AI-written 文脈規定 (word in context) questions for the JLPT Drill (issue #128, ADR 0006).
//   node scripts/word-in-context.mjs <batch.json>
// A batch is a list of { n, level, ja, choices, explanation }: ja marks the blank with BLANK, and the first choice is the answer. The script adds the
// furigana and adds each new question to data/jlpt/<level>/word-in-context.json without an AI check: run `npm run ai-check` next.

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hash, joinParts, kana, tokenParts } from './build-jlpt.mjs'
import { LEVELS } from './jlpt-patterns.mjs'
import { makeTokenizer } from './reading.mjs'

export const KANJI = /[\p{Script=Han}々]/u
const BLANK = '（　　）'

/** The instruction in the wording style of each level (research 4.4). */
const INSTRUCTIONS = {
  N5: '（　）に なにを いれますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。',
  N3: '（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。',
  N1: '（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N4 = INSTRUCTIONS.N5
INSTRUCTIONS.N2 = INSTRUCTIONS.N1

/** The parts of a text, with furigana on each kanji not in easyKanji. */
export const partsOf = (text, tokenize, easyKanji) => tokenize(text).flatMap((t) => tokenParts(t.surface_form, kana(t), easyKanji))

/**
 * One 文脈規定 question from a batch item { n, level, ja, choices, explanation }, where choices[0] is the answer; the question puts it at a place from the sentence. easyKanji: the kanji of the level and below.
 * The choices carry furigana as in the real test (research 4.4): on kanji above the level at N5–N4, on every kanji at N3, none at N2–N1.
 */
export function buildWordInContext({ n, level, ja, choices: [correct, ...distractors], explanation }, { tokenize, easyKanji }) {
  const id = `${level.toLowerCase()}-word-in-context-ai-${n}`
  // From the sentence, not the ID: IDs in order would give the answer places in a cycle.
  const answer = hash(ja) % 4
  const choices = distractors.toSpliced(answer, 0, correct)
  const [before, after] = ja.split(BLANK)
  const stem = joinParts([...partsOf(before, tokenize, easyKanji), { text: BLANK }, ...partsOf(after, tokenize, easyKanji)])
  const q = { id, level, type: 'word-in-context', instruction: INSTRUCTIONS[level], stem, choices, answer, explanation, source: 'ai' }
  if (level === 'N2' || level === 'N1') return q
  const choiceParts = choices.map((c) => joinParts(partsOf(c, tokenize, level === 'N3' ? new Set() : easyKanji)))
  return choiceParts.some((parts) => parts.some((p) => p.ruby)) ? { ...q, choiceParts } : q
}

/** Adds the AI-written questions of a batch file to data/jlpt/<level>/<type>.json, with build(item, { tokenize, easyKanji }) for each item. */
export async function addBatch(type, build, batchFile) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..')
  const batch = JSON.parse(readFileSync(resolve(batchFile), 'utf8'))
  const words = Object.values(JSON.parse(readFileSync(join(root, 'data', 'words.json'), 'utf8')))
  const tokenize = await makeTokenizer()
  const easyKanji = new Set()
  for (const level of LEVELS) {
    // shortcut: as in build-jlpt.mjs, the kanji of the Words of the level stand for the kanji of the level; use a kanji list by level when one is in the data.
    for (const w of words) if (w.level === level) for (const ch of w.dictionary) if (KANJI.test(ch)) easyKanji.add(ch)
    const items = batch.filter((item) => item.level === level)
    if (!items.length) continue
    const file = join(root, 'data', 'jlpt', level.toLowerCase(), `${type}.json`)
    const questions = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []
    const ids = new Set(questions.map((q) => q.id))
    const added = items.map((item) => build(item, { tokenize, easyKanji })).filter((q) => !ids.has(q.id))
    const twice = added.find((q, i) => added.findIndex((o) => o.id === q.id) !== i)
    if (twice) throw new Error(`${twice.id} is twice in the batch: give each item its own n`)
    // One question per line, as ai-check.mjs writes it.
    writeFileSync(file, `[\n${[...questions, ...added].map((q) => JSON.stringify(q)).join(',\n')}\n]\n`)
    console.log(`${level}: ${added.length} questions added`)
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await addBatch('word-in-context', buildWordInContext, process.argv[2])
