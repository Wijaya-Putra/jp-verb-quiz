import { calculateAllConjugations, calculateAllReadingConjugations, getVerbForms } from './conjugate'
import type { Rules, Word } from './types'

export interface FormRow {
  /** The rule key, e.g. "polite past negative". */
  form: string
  label: string
  kanji: string[]
  kana: string[]
}

/** Every Form of one Word that the engine supports: the dictionary form first, then the Forms in the order of the rules. A Form with no result is left out. */
export function formTable(word: Word, rules: Rules): FormRow[] {
  const words = { word }
  const forms = getVerbForms(calculateAllConjugations(words, rules).word, calculateAllReadingConjugations(words, rules).word)
  return ['dictionary', ...Object.keys(rules[word.group] ?? {})]
    .filter((form) => forms.kanji[form]?.length)
    .map((form) => ({ form, label: form.charAt(0).toUpperCase() + form.slice(1), kanji: forms.kanji[form], kana: forms.hiragana[form] }))
}
