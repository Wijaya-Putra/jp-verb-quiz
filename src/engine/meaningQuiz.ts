import { getVerbForms } from './conjugate'
import { wordWithParenReading } from './furigana'
import type { QuestionSpec, QuizOptions, Transformation, WordConjugations, WordsMap } from './types'
import { wordPassesFilters } from './validQuestion'

/** The transformation type of a Meaning Quiz question: the dictionary form, asked from its English meaning. */
export const MEANING = 'meaning'

const MEANING_TRANSFORMATION: Transformation = { from: 'dictionary', to: 'dictionary', phrase: MEANING, type: MEANING, from_tags: ['plain'], to_tags: ['plain'], tags: ['plain'] }

/** One Meaning Quiz question for each Word of the Quiz Pool that passes the Word filters. */
export function meaningQuizSpecs(words: WordsMap, pool: string[], options: QuizOptions): QuestionSpec[] {
  return pool.filter((entry) => wordPassesFilters(words[entry], options)).map((entry) => ({ entry, transformation: MEANING_TRANSFORMATION, id: `${entry}::${MEANING}` }))
}

/** The Accepted Answers of a Meaning Quiz question: the dictionary form (kanji and kana) of the Word and of every other Word with the same English meaning. */
export function meaningAnswers(
  entry: string,
  words: WordsMap,
  conjugations: Record<string, WordConjugations>,
  readingConjugations?: Record<string, WordConjugations>,
): { kanji: string[]; kana: string[]; readingHtml: string[] } {
  const meaning = words[entry].meaning
  // The asked Word comes first, so that its spelling leads the list of Accepted Answers.
  const same = [entry, ...Object.keys(words).filter((e) => e !== entry && words[e].meaning === meaning && !words[e].unverified && conjugations[e])]
  const forms = same.map((e) => getVerbForms(conjugations[e], readingConjugations?.[e]))
  const unique = (list: string[]) => [...new Set(list)]
  return {
    kanji: unique(forms.flatMap((f) => f.kanji.dictionary ?? [])),
    kana: unique(forms.flatMap((f) => f.hiragana.dictionary ?? [])),
    readingHtml: unique(forms.flatMap((f) => (f.kanji.dictionary ?? []).map((k, i) => wordWithParenReading(k, f.hiragana.dictionary?.[i] ?? f.hiragana.dictionary?.[0] ?? k)))),
  }
}
