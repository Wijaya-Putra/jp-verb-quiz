// AI-written 内容理解（短文） (short passage) and 内容理解（中文） (mid passage) records for the JLPT Drill (issues #130, #131, ADR 0006).
//   node scripts/short-passage.mjs <batch.json> [mid-passage]
// A batch is a list of { n, level, passage, questions: [{ ja, choices, explanation }] }: passage marks each underlined part with 【】 (put ①, ②
// before it when a passage has 2), and the first choice of a question is its answer. The script adds the furigana and adds each new passage to
// data/jlpt/<level>/<type>.json without an AI check: run `npm run ai-check` next. Rules: docs/research/jlpt-question-rules.md 6.1, 6.2 (6.3 for mid passages), 6.8.

import { fileURLToPath } from 'node:url'
import { hash, joinParts } from './build-jlpt.mjs'
import { addBatch, KANJI, partsOf } from './word-in-context.mjs'

/** The reading header in the wording style of each level (research 6.1), for one passage. */
const INSTRUCTIONS = {
  N5: 'つぎの ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
  N4: 'つぎの文章を読んで、質問に答えてください。答えは、1・2・3・4から、いちばんいいものを一つえらんでください。',
  N3: 'つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。',
  N2: '次の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N1 = INSTRUCTIONS.N2

/** Full-width digits, as makeTokenizer writes them in the passage and the furigana parts. */
const fullWidth = (text) => text.replace(/[0-9]/g, (d) => String.fromCharCode(d.charCodeAt(0) + 0xfee0))

/** One passage record (short or mid, by type) from a batch item; each question puts its answer (choices[0]) at a place from its text. easyKanji: the kanji of the level and below. */
export function buildShortPassage({ n, level, passage, questions }, { tokenize, easyKanji }, type = 'short-passage') {
  const id = `${level.toLowerCase()}-${type}-ai-${n}`
  // No furigana at N2–N1, as on the real papers: every kanji counts as easy.
  const easy = level === 'N2' || level === 'N1' ? { has: () => true } : easyKanji
  const parts = passage.split(/【(.+?)】/).flatMap((text, i) => {
    if (i % 2 === 0) return partsOf(text, tokenize, easy)
    // An underlined part has no furigana: it may use only the kanji of the level.
    const hard = [...text].filter((ch) => KANJI.test(ch) && !easy.has(ch))
    if (hard.length) throw new Error(`${id}: kanji above ${level} in an underlined part: ${hard.join('')}`)
    return [{ text, target: true }]
  })
  return {
    id,
    level,
    type,
    instruction: INSTRUCTIONS[level],
    passage: joinParts(parts),
    source: 'ai',
    questions: questions.map(({ ja, choices: [correct, ...distractors], explanation }) => {
      // From the passage too: many questions share a text, such as 「この文章で一番言いたいことは何か」.
      const answer = hash(passage + ja) % 4
      const choices = distractors.toSpliced(answer, 0, correct).map(fullWidth)
      const q = { stem: joinParts(partsOf(ja, tokenize, easy)), choices, answer, explanation }
      const choiceParts = choices.map((c) => joinParts(partsOf(c, tokenize, easy)))
      return choiceParts.some((p) => p.some((part) => part.ruby)) ? { ...q, choiceParts } : q
    }),
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const type = process.argv[3] ?? 'short-passage'
  if (!['short-passage', 'mid-passage'].includes(type)) throw new Error(`unknown type ${type}`)
  await addBatch(type, (item, deps) => buildShortPassage(item, deps, type), process.argv[2])
}
