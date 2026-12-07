// Generates the JLPT Drill 文法形式の判断 questions (issue #125) for N5–N1, from native Tatoeba sentences that contain a Grammar Pattern.
//   node scripts/grammar-form.mjs   (npm run build-jlpt runs it; needs the cached Tatoeba export of build-grammar-sentences.mjs)
// The pattern of the sentence is blanked, and the Distractors are patterns of its family (docs/research/jlpt-question-rules.md 5.1,
// pattern 1): patterns of the level or below that share its head or its tail. Writes data/jlpt/<level>/grammar-form.json.

import { fileURLToPath } from 'node:url'
import { hash, joinParts, kana, tokenParts } from './build-jlpt.mjs'
import { buildFromPatterns, LEVELS } from './jlpt-patterns.mjs'
import { MISREAD } from './reading.mjs'

export { variantsOf } from './jlpt-patterns.mjs'

const KANJI = /[\p{Script=Han}々]/u
const BLANK = '（　　）'
/** The characters on each side of the blank that the check of a Distractor against the native sentences looks at. */
const WINDOW = 1

/**
 * The family of an answer (research 5.1, pattern 1): { text, pattern } for each variant of another pattern of the level or below
 * that shares the first or the last character of the answer. Not a related pattern (often a near-synonym that fits too), not
 * another variant of the same pattern, and not a variant that contains the answer or is part of it (として / としても).
 */
export function familyOf(answer, pattern, patterns) {
  const top = LEVELS.indexOf(pattern.level)
  const taken = new Set(pattern.variants)
  const family = []
  for (const p of patterns) {
    if (p.slug === pattern.slug || pattern.related.includes(p.slug) || p.related.includes(pattern.slug) || LEVELS.indexOf(p.level) > top) continue
    for (const text of p.variants) {
      if (taken.has(text) || text.includes(answer) || answer.includes(text)) continue
      if (text[0] !== answer[0] && text.at(-1) !== answer.at(-1)) continue
      taken.add(text)
      family.push({ text, pattern: p })
    }
  }
  return family
}

/** The instruction in the wording style of each level (research 5.1). */
const INSTRUCTIONS = {
  N5: '（　）に 何を 入れますか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
  N3: 'つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。',
  N1: '次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N4 = INSTRUCTIONS.N5
INSTRUCTIONS.N2 = INSTRUCTIONS.N1

/** Why a sentence gives no 文法形式の判断 question. */
export const DROP = {
  match: 'the sentence has no match of the pattern',
  variant: 'the match holds no variant of the pattern',
  word: 'the variant does not start and end on a kuromoji word boundary',
  unknown: 'kuromoji does not know a word of the sentence',
  misread: 'kuromoji reads the sentence wrongly',
  family: 'fewer than 3 Distractors of the family are left',
  end: 'only punctuation or a sentence-final particle follows the variant',
}

// After a blank at the end of the sentence, other tenses, polarities and endings are often right too (戻り（ます / ましょうか）。).
const END = /^[よねなかのわぞさ\s]*(?:[。」』！？!?…]|$)/

/**
 * A 文法形式の判断 question for one Grammar Pattern in one Tatoeba sentence, or { reason } from DROP.
 * pattern: { slug, level, pattern, meaning, related, variants, re }; sentence: { id, ja, en }; tokens: kuromoji tokens of the sentence;
 * patterns: all Grammar Patterns with variants; easyKanji: the kanji without furigana;
 * seen(text): true when a native sentence contains the text. A Distractor that native sentences use after the same character
 * can be right there too (見（ている / たことがある）だけだ), so it is not used: a Distractor never fits the word before the blank.
 */
export function buildGrammarQuestion({ pattern, sentence, level, tokens, patterns, easyKanji, seen }) {
  const { ja } = sentence
  const match = pattern.re.exec(ja)
  if (!match) return { reason: DROP.match }
  const answer = pattern.variants.find((c) => match[0].includes(c))
  if (!answer) return { reason: DROP.variant }
  if (MISREAD.test(ja)) return { reason: DROP.misread }
  if (tokens.some((t) => t.word_type === 'UNKNOWN' && KANJI.test(t.surface_form))) return { reason: DROP.unknown }

  const start = match.index + match[0].indexOf(answer)
  const end = start + answer.length
  if (END.test(ja.slice(end))) return { reason: DROP.end }
  const stem = []
  let at = 0
  // shortcut: this walk is a third copy of the one in build-jlpt.mjs and kanji-writing.mjs; share it when the 3 builders settle.
  for (const t of tokens) {
    const text = ja.slice(at, at + t.surface_form.length)
    if ((at < start && at + text.length > start) || (at < end && at + text.length > end)) return { reason: DROP.word }
    if (at === start) stem.push({ text: BLANK })
    if (at + text.length <= start || at >= end) stem.push(...tokenParts(text, kana(t), easyKanji))
    at += text.length
  }

  const id = `${level.toLowerCase()}-grammar-form-${sentence.id}-${pattern.slug}`
  const left = ja.slice(Math.max(0, start - WINDOW), start)
  // Patterns of the level first, then the lower levels; a seeded order inside each (a hash is below 2 ** 32).
  const order = (d) => (d.pattern.level === level ? 0 : 2 ** 32) + hash(`${id}#${d.text}`)
  // One Distractor per pattern: 2 variants of one pattern (なければならない / なくてはいけない) mean the same, so the learner rules out both together.
  const used = new Set()
  const distractors = familyOf(answer, pattern, patterns)
    .map((d) => ({ ...d, order: order(d) }))
    .sort((a, b) => a.order - b.order)
    .filter((d) => !seen(left + d.text) && !used.has(d.pattern.slug) && used.add(d.pattern.slug))
    .slice(0, 3)
  if (distractors.length < 3) return { reason: DROP.family }

  const choices = distractors.map((d) => d.text)
  const index = hash(id + '#answer') % 4
  choices.splice(index, 0, answer)
  const explanation = [
    `The sentence means: "${sentence.en}"`,
    `${answer} (${pattern.pattern}) means "${pattern.meaning}", which fits.`,
    ...distractors.map((d) => `${d.text} (${d.pattern.pattern}) means "${d.pattern.meaning}", which does not fit here.`),
  ].join(' ')
  return { id, level, type: 'grammar-form', instruction: INSTRUCTIONS[level], stem: joinParts(stem), choices, answer: index, explanation, source: 'generated', tatoeba: sentence.id }
}

// ---- The build ----

// A pattern of 2 parts (〜ば〜ほど) has no variant: it needs 2 blanks.
if (process.argv[1] === fileURLToPath(import.meta.url)) await buildFromPatterns({ type: 'grammar-form', build: buildGrammarQuestion, usePattern: (p) => p.variants.length > 0 })
