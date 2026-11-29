import { fillInBlankTransformation } from './transformations'
import type { QuestionSpec, QuizOptions, SentencesMap, VerbFormSet, WordsMap } from './types'
import { transformationPassesFilters, wordPassesFilters } from './validQuestion'

/**
 * Every Fill-in-the-Blank Question that the options allow: one per Word × Form that has an
 * Example Sentence. The Word filters and the Form checkboxes still apply; the question focus does not
 * (a sentence decides its own Form). Each spec carries one random sentence of its Form.
 */
export function fillInBlankSpecs(
  words: WordsMap,
  sentences: SentencesMap,
  pool: string[],
  formsByWord: Record<string, VerbFormSet>,
  options: QuizOptions,
  rng: () => number = Math.random,
): QuestionSpec[] {
  const anyFocus = { ...options, questionFocus: 'none' }
  const specs: QuestionSpec[] = []
  for (const entry of pool) {
    const list = sentences[entry]
    if (!list || !wordPassesFilters(words[entry], options)) continue
    for (const form of new Set(list.map((s) => s.form))) {
      const transformation = fillInBlankTransformation(form)
      // A sentence whose Form the rules no longer give (after a data fix) is skipped, never shown without an answer.
      if (!formsByWord[entry]?.kanji[form]?.length || !transformationPassesFilters(transformation, anyFocus)) continue
      const ofForm = list.filter((s) => s.form === form)
      specs.push({ entry, transformation, id: `${entry}::fill::${form}`, sentence: ofForm[Math.floor(rng() * ofForm.length)] })
    }
  }
  return specs
}

/** Splits a sentence around its blank. */
export function splitSentence(jp: string, blank: string): { before: string; after: string } {
  const at = jp.indexOf(blank)
  return at === -1 ? { before: jp, after: '' } : { before: jp.slice(0, at), after: jp.slice(at + blank.length) }
}
