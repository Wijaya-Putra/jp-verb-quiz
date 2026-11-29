import { calculateConjugation, kanaForms, kanjiForms, type Rules, type WordsMap } from '@/engine'

/** One question for the landing page: a Word, the Form to make, and its Accepted Answers. */
export interface SampleQuestion {
  word: string
  reading: string
  meaning: string
  form: string
  answers: string[]
}

const SAMPLES: Array<[word: string, form: string]> = [
  ['食べる', 'past'],
  ['飲む', 'negative'],
  ['行く', 'te-form'],
  ['書く', 'polite'],
  ['来る', 'past'],
]

/** Runs at build time, so the landing page ships the answers and not the Word data. */
export function buildSampleQuestions(words: WordsMap, rules: Rules): SampleQuestion[] {
  return SAMPLES.map(([key, form]) => {
    const word = words[key]
    const forms = [word.dictionary, word.reading].flatMap((base) => calculateConjugation(base, word.group, form, rules)?.forms ?? [])
    const answers = [...new Set([...kanjiForms(forms), ...kanaForms(forms)])]
    if (answers.length === 0) throw new Error(`No ${form} Form for the sample Word ${key}.`)
    return { word: word.dictionary, reading: word.reading, meaning: word.meaning, form, answers }
  })
}
