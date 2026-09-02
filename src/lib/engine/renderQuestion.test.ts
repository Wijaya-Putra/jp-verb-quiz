import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { calculateAllConjugations, calculateAllReadingConjugations, calculateConjugation } from './conjugate'
import { DEFAULT_OPTIONS } from './options'
import { buildQuestionData } from './renderQuestion'
import type { QuestionSpec, Rules, Transformation, WordConjugations, WordsMap } from './types'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules
const conjugations = calculateAllConjugations(words, rules)
const readingConjugations = calculateAllReadingConjugations(words, rules)

function negativeTransformation(): Transformation {
  return { from: 'dictionary', to: 'negative', phrase: 'negative', type: 'negative', from_tags: [], to_tags: ['negative'], tags: ['negative'] }
}

describe('buildQuestionData', () => {
  it('produces an answer that matches what calculateConjugation computed directly for the same word/group', () => {
    const spec: QuestionSpec = { entry: 'なる', transformation: negativeTransformation(), id: 'なる::dictionary::negative' }
    const data = buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, () => 0)
    const expected = calculateConjugation(words['なる'].dictionary, words['なる'].group, 'negative', rules)
    expect(data.answerKanji).toEqual(expected?.forms)
  })

  it('shows a plain-kana given word and answer in kana display mode, derived from the reading field (not bracket-stripping)', () => {
    const options = { ...DEFAULT_OPTIONS, displayMode: 'kana' as const }
    const spec: QuestionSpec = { entry: '守る', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, options, () => 0, readingConjugations)

    const expected = calculateConjugation(words['守る'].reading, words['守る'].group, 'negative', rules)
    expect(data.givenWordHtml).not.toContain('[')
    expect(data.givenWordHtml).not.toContain('(')
    expect(data.answerKana).toEqual(expected?.forms)
    expect(data.answerPlain).toEqual(data.answerKana)
  })

  it('answerPlain never contains the kanji-paren reading annotation, even in kanji-paren mode', () => {
    // Regression: the "correct answer was X" feedback used to show the
    // paren-annotated form (e.g. "検討(けんとう)する"), which a player could
    // reasonably retype verbatim expecting it to be accepted — but the
    // parenthetical reading was never part of a valid answer, so it always
    // got marked wrong.
    const spec: QuestionSpec = { entry: 'なる', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, () => 0, readingConjugations)
    expect(data.answerPlain).toEqual(data.answerKanji)
    data.answerPlain.forEach((answer) => {
      expect(answer).not.toContain('(')
      expect(data.answerKanji.includes(answer) || data.answerKana.includes(answer)).toBe(true)
    })
  })

  it('renders kanji-paren mode with a parenthetical reading per segment for a word whose dictionary form has bracket annotations', () => {
    const bracketedConjugations: Record<string, WordConjugations> = {
      ...conjugations,
      __bracketed_test_word__: {
        dictionary: { forms: ['突[とっ]出[しゅつ]する'] },
        negative: { forms: ['突[とっ]出[しゅつ]しない'] },
      },
    }
    const bracketedWords: WordsMap = {
      ...words,
      __bracketed_test_word__: { ...words['なる'], dictionary: '突[とっ]出[しゅつ]する', group: 'suru' },
    }
    const spec: QuestionSpec = { entry: '__bracketed_test_word__', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, bracketedWords, bracketedConjugations, DEFAULT_OPTIONS, () => 0)
    expect(data.givenWordHtml).toBe('突(とっ)出(しゅつ)する')
  })

  it('shows kanji+hiragana together via kanji-paren mode for bracket-less words, when readingConjugations is supplied', () => {
    // なる's dictionary form ("成る") has no bracket data at all, matching the
    // imported 2834-word dataset. kanji-paren is the default display mode.
    const spec: QuestionSpec = { entry: 'なる', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, () => 0, readingConjugations)
    expect(data.givenWordHtml).toBe('成(な)る')
  })

  it('shows plain kanji only in kanji display mode', () => {
    const options = { ...DEFAULT_OPTIONS, displayMode: 'kanji' as const }
    const spec: QuestionSpec = { entry: 'なる', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, options, () => 0, readingConjugations)
    expect(data.givenWordHtml).toBe('成る')
  })

  it("includes the word's JLPT level / common-verb badges", () => {
    const spec: QuestionSpec = { entry: 'なる', transformation: negativeTransformation(), id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, () => 0)
    expect(data.levelLabels.length).toBeGreaterThan(0)
    data.levelLabels.forEach((label) => expect(['N5', 'N4', 'N3', 'N2', 'N1', 'Top 100 Common']).toContain(label))
  })

  it('marks trick questions via isTrick', () => {
    const trickTransformation: Transformation = { ...negativeTransformation(), from: 'negative', to: 'negative', tags: ['negative', 'trick'] }
    const spec: QuestionSpec = { entry: 'なる', transformation: trickTransformation, id: 'x' }
    const data = buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, () => 0)
    expect(data.isTrick).toBe(true)
  })
})
