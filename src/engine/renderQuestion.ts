import { buildChoices, type Choice } from './choices'
import { getConversionHint } from './conversionHint'
import { getVerbForms } from './conjugate'
import { splitSentence } from './fillInBlank'
import { kanaForm, kanjiForm, wordWithParenReading } from './furigana'
import { MEANING, meaningAnswers } from './meaningQuiz'
import { getLevelLabels } from './options'
import { explainRule, GROUP_LABELS, type RuleExplanation } from './ruleExplanation'
import { commaList } from './transformations'
import type { DisplayMode, QuestionSpec, QuizOptions, Rules, Transformation, Word, WordConjugations, WordsMap } from './types'

const KATAKANA_PATTERN = /[゠-ヿ]/

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderWord(kanjiRaw: string, kanjiPlain: string, kana: string, mode: DisplayMode): string {
  if (mode === 'kana') return kana
  if (mode === 'kanji-paren') return wordWithParenReading(kanjiRaw, kana)
  return kanjiPlain
}

// [prefix, highlight, suffix] - `highlight` is the part of the sentence the UI bolds, kept as a
// single source of truth alongside the surrounding words so the two can never drift apart.
export const QUESTION_PHRASES: Record<string, [string, string, string]> = {
  affirmative: ['make the following', 'affirmative', ''],
  negative: ['make the following', 'negative', ''],
  present: ['convert the following to the', 'present tense', ''],
  past: ['convert the following to the', 'past tense', ''],
  plain: ['make the following', 'informal', ''],
  polite: ['make the following', 'polite', ''],
  て: ['add the', 'て pattern', 'to the following'],
  'non-て': ['remove the', 'て pattern', 'from the following'],
  potential: ['make the following', 'potential', ''],
  meaning: ['type the', 'Japanese Word', 'for this meaning'],
  'non-potential': ['make the following', 'non-potential', ''],
  conditional: ['make the following', 'conditional', ''],
  'non-conditional': ['make the following', 'non-conditional', ''],
  provisional: ['make the following', 'provisional', ''],
  'non-provisional': ['make the following', 'non-provisional', ''],
  imperative: ['make the following', 'imperative', ''],
  'non-imperative': ['make the following', 'non-imperative', ''],
  causative: ['make the following', 'causative', ''],
  'non-causative': ['make the following', 'non-causative', ''],
  passive: ['make the following', 'passive', ''],
  active: ['make the following', 'active', ''],
  progressive: ['make the following', 'progressive', ''],
  'non-progressive': ['make the following', 'non-progressive', ''],
  "'desire'": ['convert the following to the', "'desire' form", ''],
  "'non-desire'": ['convert the following to the', "'non-desire' form", ''],
  volitional: ['make the following', 'volitional', ''],
  'non-volitional': ['make the following', 'non-volitional', ''],
  たり: ['convert the following to the', 'たり form', ''],
  'non-たり': ['remove the', 'たり pattern', 'from the following'],
  ず: ['convert the following to the', 'ず form', ''],
  'non-ず': ['remove the', 'ず pattern', 'from the following'],
  ながら: ['add the', 'ながら (while) pattern', 'to the following'],
  'non-ながら': ['remove the', 'ながら (while) pattern', 'from the following'],
  そう: ['add the', 'そう (looks like) pattern', 'to the following'],
  'non-そう': ['remove the', 'そう (looks like) pattern', 'from the following'],
  obligation: ['convert the following to the', 'obligation (must) form', ''],
  'non-obligation': ['remove the', 'obligation (must) pattern', 'from the following'],
  prohibition: ['convert the following to the', 'prohibition (must not) form', ''],
  'non-prohibition': ['remove the', 'prohibition (must not) pattern', 'from the following'],
  sonkeigo: ['convert the following to', 'honorific keigo (尊敬語)', ''],
  'non-sonkeigo': ['convert the following from', 'honorific keigo (尊敬語)', 'to the regular form'],
  kenjougo: ['convert the following to', 'humble keigo (謙譲語)', ''],
  'non-kenjougo': ['convert the following from', 'humble keigo (謙譲語)', 'to the regular form'],
}

function joinPhrase(parts: [string, string, string]): string {
  return parts.filter(Boolean).join(' ')
}

/**
 * The base phrase (e.g. "make the following non-progressive") only names the ONE tag that
 * changed - it stays silent about every other tag the answer must also keep (formality,
 * tense, etc.), which is exactly what's ambiguous about e.g. "non-progressive" on its own:
 * plain or polite? present or past? This spells those carried-over tags out explicitly.
 */
function describeCarriedTags(basePhrase: string, transformation: Transformation): string {
  const carried = transformation.to_tags.filter((tag) => tag !== 'plain' && transformation.from_tags.includes(tag))
  if (carried.length === 0) return basePhrase
  return `${basePhrase}, keeping it ${commaList(carried)}`
}

export interface QuestionData {
  spec: QuestionSpec
  questionPhrase: string
  /** The substring of questionPhrase the UI should bold (e.g. "present tense", "negative"). */
  questionHighlight: string
  givenWordHtml: string
  answerKanji: string[]
  answerKana: string[]
  /** Accepted forms in the user's kanji-vs-kana preference, but never with the kanji-paren reading
   * annotation — that annotation isn't actually part of a valid answer, so showing it as "the
   * correct answer" would teach players to type something that always gets marked wrong. */
  answerPlain: string[]
  /** Same forms as answerPlain, but always annotated with the hiragana reading (kanji(かな)) so the
   * "correct answer" feedback is legible regardless of the player's kanji/kana display preference. */
  answerReadingHtml: string[]
  /** True for loanword verbs (サボる, コメントする, ...) whose reading is itself katakana, not
   * hiragana - lets the UI's romaji-assist typing target the right script automatically. */
  isKatakana: boolean
  isTrick: boolean
  levelLabels: string[]
  /** The 4 choices of a Choice question; null for a Typed question. */
  choices: Choice[] | null
  /** The Example Sentence of a Fill-in-the-Blank Question, split around the blank; null for other questions. */
  sentence: { before: string; after: string; blank: string; en: string; formLabel: string } | null
  explanation: {
    dictionaryHtml: string
    meaning: string
    sentenceJp: string
    sentenceEn: string
    notes: string
    groupLabel: string
    /** The Word's Verb Group key, for its highlighter color (GROUP_HIGHLIGHTS). */
    group: string
    givenTags: string[]
    answerTags: string[]
    transformPhrase: string
    /** Explains the suffix rule for reaching the answer's form, without revealing the answer itself. */
    conversionHint: string
    /** The rule that makes the Accepted Answer, shown after the answer; null when no rules were given. */
    rule: RuleExplanation | null
    /** The kana reading of the dictionary form, for the browser to speak. */
    reading: string
  }
}

export function buildQuestionData(
  spec: QuestionSpec,
  words: WordsMap,
  conjugations: Record<string, WordConjugations>,
  options: QuizOptions,
  rng: () => number = Math.random,
  readingConjugations?: Record<string, WordConjugations>,
  rules?: Rules,
): QuestionData {
  const { entry, transformation } = spec
  const word: Word = words[entry]
  const forms = getVerbForms(conjugations[entry], readingConjugations?.[entry])

  const mode = options.displayMode

  // The forms already conjugated from the plain-kana `reading` field
  // (forms.hiragana) are used directly rather than stripping furigana
  // brackets out of the kanji forms — correct even when `dictionary` has no
  // brackets at all (true for every word in an imported list with none).
  const fromCandidatesFurigana = forms.furigana[transformation.from]
  const fromCandidatesKanji = forms.kanji[transformation.from]
  const fromCandidatesKana = forms.hiragana[transformation.from]
  const candidateIndex = Math.floor(rng() * fromCandidatesFurigana.length)
  const givenWordHtml = renderWord(
    fromCandidatesFurigana[candidateIndex],
    fromCandidatesKanji[candidateIndex],
    fromCandidatesKana[candidateIndex] ?? fromCandidatesKana[0] ?? '',
    mode,
  )

  const answerKanji = forms.kanji[transformation.to]
  const answerKana = forms.hiragana[transformation.to]
  const answerPlain = mode === 'kana' ? answerKana : answerKanji
  const answerReadingHtml = answerKanji.map((kanji, i) => wordWithParenReading(kanji, answerKana[i] ?? answerKana[0] ?? kanji))

  const dictionaryFormRaw = conjugations[entry].dictionary.forms[0]
  const dictionaryFormKanji = word.group === 'na-adjective' ? dictionaryFormRaw.replace(/だ$/, '') : dictionaryFormRaw
  const dictionaryFormKana = readingConjugations?.[entry]?.dictionary.forms[0] ?? kanaForm(dictionaryFormKanji)
  const dictionaryHtml = renderWord(dictionaryFormKanji, kanjiForm(dictionaryFormKanji), dictionaryFormKana, mode)

  const formLabel = transformation.to === 'dictionary' ? 'dictionary form' : transformation.to
  const phraseParts: [string, string, string] = spec.sentence
    ? ['fill in the blank with the', formLabel, 'of the following']
    : (QUESTION_PHRASES[transformation.phrase] ?? ['', transformation.phrase, ''])

  // The Accepted Answer choice keeps the spelling that the question shows: the blank of the sentence, or the given Word of a trick question.
  const blankIndex = spec.sentence ? Math.max(0, answerKanji.indexOf(spec.sentence.blank), answerKana.indexOf(spec.sentence.blank)) : 0
  const answerIndex = transformation.from === transformation.to && !spec.sentence ? candidateIndex : blankIndex

  // A Meaning Quiz question shows the English meaning and accepts every Word with that meaning.
  const meaningAnswerSet = transformation.type === MEANING ? meaningAnswers(entry, words, conjugations, readingConjugations) : null

  return {
    spec,
    questionPhrase: spec.sentence || meaningAnswerSet ? joinPhrase(phraseParts) : describeCarriedTags(joinPhrase(phraseParts), transformation),
    questionHighlight: phraseParts[1],
    givenWordHtml: meaningAnswerSet ? escapeHtml(word.meaning) : givenWordHtml,
    answerKanji: meaningAnswerSet?.kanji ?? answerKanji,
    answerKana: meaningAnswerSet?.kana ?? answerKana,
    answerPlain: meaningAnswerSet ? (mode === 'kana' ? meaningAnswerSet.kana : meaningAnswerSet.kanji) : answerPlain,
    answerReadingHtml: meaningAnswerSet?.readingHtml ?? answerReadingHtml,
    isKatakana: KATAKANA_PATTERN.test(word.reading),
    isTrick: transformation.tags.includes('trick'),
    levelLabels: getLevelLabels(word),
    // shortcut: the Meaning Quiz stays Typed; issue #118 adds its Choice style.
    choices: options.answerStyle === 'choice' && !meaningAnswerSet ? buildChoices(transformation.to, forms, mode, rng, answerIndex) : null,
    sentence: spec.sentence ? { ...splitSentence(spec.sentence.jp, spec.sentence.blank), blank: spec.sentence.blank, en: spec.sentence.en, formLabel } : null,
    explanation: {
      dictionaryHtml,
      // In a Meaning Quiz the meaning is the question, so the card does not repeat it.
      meaning: meaningAnswerSet ? '' : word.meaning,
      sentenceJp: word.sentences[0],
      sentenceEn: word.sentences[1],
      notes: word.notes[0] ?? '',
      groupLabel: GROUP_LABELS[word.group] ?? word.group,
      group: word.group,
      givenTags: transformation.from_tags,
      answerTags: transformation.to_tags,
      transformPhrase: transformation.phrase,
      conversionHint: rules ? getConversionHint(word.group, transformation.to, dictionaryFormRaw, rules) : '',
      rule: rules ? explainRule(word.group, transformation.to, dictionaryFormRaw, rules) : null,
      reading: word.reading,
    },
  }
}
