import { describe, expect, it } from 'vitest'
import type { QuizOptions, Transformation, VerbFormSet, Word, WordConjugations } from './types'
import { DEFAULT_OPTIONS } from './options'
import { validQuestion } from './validQuestion'

function makeOptions(overrides: Record<string, boolean> = {}): QuizOptions {
  return {
    ...DEFAULT_OPTIONS,
    flags: { ...DEFAULT_OPTIONS.flags, ...overrides },
  }
}

const word: Word = {
  group: 'godan',
  dictionary: 'なる',
  meaning: 'to become',
  reading: 'なる',
  level: 'N5',
  word: 'なる',
  id: '1',
  sentences: ['', ''],
  tags: ['verb', 'godan', 'n5', 'common'],
  notes: [''],
  audio: '',
}

const forms: VerbFormSet = {
  kanji: {},
  hiragana: {},
  furigana: { dictionary: ['なる'], negative: ['ならない'] },
}

const conjugations: WordConjugations = {
  dictionary: { forms: ['なる'] },
  negative: { forms: ['ならない'] },
}

const transformation: Transformation = {
  from: 'dictionary',
  to: 'negative',
  phrase: 'negative',
  type: 'negative',
  from_tags: [],
  to_tags: ['negative'],
  tags: ['negative'],
}

describe('validQuestion', () => {
  it('accepts a question whose transformation tags are all enabled', () => {
    expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ negative: true }))).toBe(true)
  })

  it('rejects a question whose transformation tag is explicitly disabled', () => {
    expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ negative: false }))).toBe(false)
  })

  it("rejects a question whose word group is disabled", () => {
    expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ godan: false }))).toBe(false)
  })

  it('rejects when neither the from nor to form actually exists for the word', () => {
    const brokenForms: VerbFormSet = { kanji: {}, hiragana: {}, furigana: { dictionary: ['なる'] } }
    expect(validQuestion(word, brokenForms, conjugations, transformation, makeOptions())).toBe(false)
  })

  it('rejects when specifically the "from" form is missing, even though "to" exists (checked independently)', () => {
    const missingFrom: VerbFormSet = { kanji: {}, hiragana: {}, furigana: { negative: ['ならない'] } } // no 'dictionary' key
    expect(validQuestion(word, missingFrom, conjugations, transformation, makeOptions())).toBe(false)
  })

  // Regression: a before/after suffix rule whose "before" doesn't match the
  // word's ending (e.g. a "suru"-group word missing its する suffix, as found
  // in an imported word list) produces an empty forms array, not a missing
  // key. `[]` is truthy in JS, so a plain existence check let these through.
  it('rejects when the from/to key exists but resolved to zero forms', () => {
    const emptyFormsArray: VerbFormSet = { kanji: {}, hiragana: {}, furigana: { dictionary: ['なる'], negative: [] } }
    expect(validQuestion(word, emptyFormsArray, conjugations, transformation, makeOptions())).toBe(false)
  })

  describe('JLPT / common level filtering', () => {
    it('passes through everything when no level filter is active', () => {
      expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ n5: false, n4: false, n3: false, common: false }))).toBe(true)
    })

    it('keeps a word tagged with an active level filter', () => {
      expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ n5: true }))).toBe(true)
    })

    it('rejects a word once a level filter is active and the word lacks that tag', () => {
      // word has no "n4" tag, so turning n4 on (and n5/common off) should exclude it
      expect(validQuestion(word, forms, conjugations, transformation, makeOptions({ n5: false, common: false, n4: true }))).toBe(false)
    })

    it('keeps a Word with no JLPT Level only when "No level" is on', () => {
      const newWord: Word = { ...word, level: undefined, tags: [] }
      expect(validQuestion(newWord, forms, conjugations, transformation, makeOptions({ nolevel: false }))).toBe(false)
      expect(validQuestion(newWord, forms, conjugations, transformation, makeOptions({ nolevel: true }))).toBe(true)
    })
  })

  describe('Common Words', () => {
    it('rejects a Word that is not a Common Word unless the Quiz Pool is widened', () => {
      const rare: Word = { ...word, common: false }
      expect(validQuestion(rare, forms, conjugations, transformation, makeOptions())).toBe(false)
      expect(validQuestion(rare, forms, conjugations, transformation, makeOptions({ uncommon: true }))).toBe(true)
      expect(validQuestion({ ...word, common: true }, forms, conjugations, transformation, makeOptions())).toBe(true)
    })
  })

  describe('questionFocus', () => {
    it('rejects a transformation whose type does not match the requested focus', () => {
      const options = { ...makeOptions(), questionFocus: 'past' }
      expect(validQuestion(word, forms, conjugations, transformation, options)).toBe(false)
    })

    it('accepts a transformation whose type matches the requested focus', () => {
      const options = { ...makeOptions(), questionFocus: 'negative' }
      expect(validQuestion(word, forms, conjugations, transformation, options)).toBe(true)
    })

    it('tetakei focus rejects when from/to have the same tetakei flag', () => {
      const sameTetakei: WordConjugations = {
        dictionary: { forms: ['なる'], tetakei: true },
        negative: { forms: ['ならない'], tetakei: true },
      }
      const options = { ...makeOptions(), questionFocus: 'tetakei' }
      expect(validQuestion(word, forms, sameTetakei, transformation, options)).toBe(false)
    })

    it('tetakei focus accepts when from/to differ in tetakei flag', () => {
      const differingTetakei: WordConjugations = {
        dictionary: { forms: ['なる'], tetakei: true },
        negative: { forms: ['ならない'], tetakei: false },
      }
      const options = { ...makeOptions(), questionFocus: 'tetakei' }
      expect(validQuestion(word, forms, differingTetakei, transformation, options)).toBe(true)
    })
  })
})
