export interface Word {
  group: string
  dictionary: string
  meaning: string
  reading: string
  level: string
  word: string
  id: string
  sentences: [string, string]
  tags: string[]
  notes: string[]
  audio: string
  /** Set by scripts/check-words.mjs when JMdict cannot confirm the Word. The Word never appears in a quiz. */
  unverified?: boolean
}

export type WordsMap = Record<string, Word>

export interface RuleForm {
  before?: string
  after?: string
  result?: string
}

export interface RuleConjugation {
  forms: RuleForm[]
  tetakei?: boolean
}

export type GroupRules = Record<string, RuleConjugation>
export type Rules = Record<string, GroupRules>

export interface ConjugationForms {
  forms: string[]
  tetakei?: boolean
}

export type WordConjugations = Record<string, ConjugationForms>

export interface Transformation {
  from: string
  to: string
  phrase: string
  type: string
  from_tags: string[]
  to_tags: string[]
  tags: string[]
}

/** Boolean feature toggles keyed by their checkbox id (form, verb group, JLPT level, filter, etc). */
export type OptionFlags = Record<string, boolean>

/** How the Japanese word is displayed: kanji only, hiragana only, or "kanji(hiragana)" inline. */
export type DisplayMode = 'kanji' | 'kana' | 'kanji-paren'

export interface QuizOptions {
  flags: OptionFlags
  questionFocus: string
  numQuestions: string
  displayMode: DisplayMode
}

export interface QuestionSpec {
  id: string
  entry: string
  transformation: Transformation
}

export interface VerbFormSet {
  kanji: Record<string, string[]>
  hiragana: Record<string, string[]>
  furigana: Record<string, string[]>
}
