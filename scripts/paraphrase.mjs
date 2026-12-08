// AI-written 言い換え類義 (paraphrase) questions for the JLPT Drill (issue #129, ADR 0006).
//   node scripts/paraphrase.mjs <batch.json>
// A batch is a list of { n, level, ja, choices, explanation }: ja marks the underlined target with 【】 (at N5–N4 the whole sentence), and the first
// choice is the answer. The script adds the furigana and adds each new question to data/jlpt/<level>/paraphrase.json without an AI check: run
// `npm run ai-check` next. Rules: docs/research/jlpt-question-rules.md 4.5.

import { fileURLToPath } from 'node:url'
import { hash, joinParts } from './build-jlpt.mjs'
import { addBatch, KANJI, partsOf } from './word-in-context.mjs'

/** The instruction in the wording style of each level (research 4.5). */
const INSTRUCTIONS = {
  N5: '＿＿＿の ぶんと だいたい おなじ いみの ぶんが あります。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。',
  N3: '＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。',
  N1: '＿＿＿の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N4 = INSTRUCTIONS.N5
INSTRUCTIONS.N2 = INSTRUCTIONS.N1

/** One 言い換え類義 question from a batch item { n, level, ja, choices, explanation }, where choices[0] is the answer; the question puts it at a place from the sentence. easyKanji: the kanji of the level and below. */
export function buildParaphrase({ n, level, ja, choices: [correct, ...distractors], explanation }, { tokenize, easyKanji }) {
  const id = `${level.toLowerCase()}-paraphrase-ai-${n}`
  // From the sentence, not the ID: IDs in order would give the answer places in a cycle.
  const answer = hash(ja) % 4
  const choices = distractors.toSpliced(answer, 0, correct)
  const [, before, target, after] = ja.match(/^(.*)【(.+)】(.*)$/) ?? []
  if (!target) throw new Error(`${id}: no target in 【】: ${ja}`)
  // At N5–N4 the whole sentence is the target, and a target has no furigana: it may use only the kanji of the level.
  const hard = [...target].filter((ch) => KANJI.test(ch) && !easyKanji.has(ch))
  if ((level === 'N5' || level === 'N4') && hard.length) throw new Error(`${id}: kanji above ${level} in the target: ${hard.join('')}`)
  const stem = joinParts([...partsOf(before, tokenize, easyKanji), { text: target, target: true }, ...partsOf(after, tokenize, easyKanji)])
  const q = { id, level, type: 'paraphrase', instruction: INSTRUCTIONS[level], stem, choices, answer, explanation, source: 'ai' }
  if (level === 'N2' || level === 'N1') return q
  const choiceParts = choices.map((c) => joinParts(partsOf(c, tokenize, easyKanji)))
  return choiceParts.some((parts) => parts.some((p) => p.ruby)) ? { ...q, choiceParts } : q
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await addBatch('paraphrase', buildParaphrase, process.argv[2])
