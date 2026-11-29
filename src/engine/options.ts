import type { DisplayMode, QuizOptions, Word, WordsMap } from './types'

export const FORM_OPTION_KEYS = [
  'plain', 'polite', 'negative', 'past', 'te-form', 'progressive', 'desire',
  'volitional', 'potential', 'conditional', 'provisional', 'imperative', 'passive', 'causative',
] as const

export const GROUP_OPTION_KEYS = [
  'godan', 'ichidan', 'zuru', 'honorific', 'tou', 'iku', 'kuru', 'suru', 'aru', 'iru', 'i-adjective', 'na-adjective', 'ii', 'copula',
] as const

export const LEVEL_OPTION_KEYS = ['common', 'n5', 'n4', 'n3', 'n2', 'n1', 'nolevel'] as const

export const MISC_OPTION_KEYS = ['trick', 'go_to_next_question', 'fill_in_blank', 'uncommon'] as const

export const DISPLAY_MODE_OPTIONS: Array<{ value: DisplayMode; label: string }> = [
  { value: 'kanji', label: 'Kanji only' },
  { value: 'kana', label: 'Hiragana only' },
  { value: 'kanji-paren', label: 'Kanji(hiragana)' },
]

export const DEFAULT_OPTIONS: QuizOptions = {
  flags: {
    plain: true,
    polite: false,
    negative: true,
    past: true,
    'te-form': false,
    progressive: false,
    potential: false,
    conditional: false,
    provisional: false,
    imperative: false,
    passive: false,
    causative: false,
    godan: true,
    ichidan: true,
    iku: true,
    zuru: true,
    honorific: true,
    tou: true,
    kuru: true,
    suru: true,
    iru: true,
    aru: true,
    'i-adjective': false,
    'na-adjective': false,
    ii: false,
    copula: false,
    desire: false,
    volitional: false,
    trick: true,
    go_to_next_question: false,
    fill_in_blank: false,
    common: true,
    n5: true,
    n4: true,
    n3: true,
    n2: false,
    n1: false,
    nolevel: false,
    uncommon: false,
  },
  questionFocus: 'none',
  numQuestions: '10',
  displayMode: 'kanji-paren',
}

export function buildQuestionPool(words: WordsMap, options: QuizOptions): string[] {
  return Object.keys(words).filter((word) => options.flags[words[word].group] === true && !words[word].unverified)
}

const LEVEL_TAG_LABELS: Record<string, string> = {
  // No official JLPT word list exists, so every level is an estimate.
  n5: 'N5 (est.)', n4: 'N4 (est.)', n3: 'N3 (est.)', n2: 'N2 (est.)', n1: 'N1 (est.)', common: 'Top 100 Common',
}

/** JLPT level / common-verb badges for a word, in a fixed display order, based on its tags. */
export function getLevelLabels(word: Word): string[] {
  return LEVEL_OPTION_KEYS.filter((key) => key !== 'common' && word.tags.includes(key))
    .map((key) => LEVEL_TAG_LABELS[key])
    .concat(word.tags.includes('common') ? [LEVEL_TAG_LABELS.common] : [])
}
