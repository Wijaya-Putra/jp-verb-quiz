import { getVerbForms } from './conjugate'
import { kanaForm, kanjiForm, wordWithParenReading } from './furigana'
import { getLevelLabels } from './options'
import type { DisplayMode, QuestionSpec, QuizOptions, Word, WordConjugations, WordsMap } from './types'

function renderWord(kanjiRaw: string, kanjiPlain: string, kana: string, mode: DisplayMode): string {
  if (mode === 'kana') return kana
  if (mode === 'kanji-paren') return wordWithParenReading(kanjiRaw, kana)
  return kanjiPlain
}

const QUESTION_PHRASES: Record<string, string> = {
  affirmative: 'make the following affirmative',
  negative: 'make the following negative',
  present: 'convert the following to the present tense',
  past: 'convert the following to the past tense',
  plain: 'make the following informal',
  polite: 'make the following polite',
  て: 'add the て pattern to the following',
  'non-て': 'remove the て pattern from the following',
  potential: 'make the following potential',
  'non-potential': 'make the following non-potential',
  conditional: 'make the following conditional',
  'non-conditional': 'make the following non-conditional',
  provisional: 'make the following provisional',
  'non-provisional': 'make the following non-provisional',
  imperative: 'make the following imperative',
  'non-imperative': 'make the following non-imperative',
  causative: 'make the following causative',
  'non-causative': 'make the following non-causative',
  passive: 'make the following passive',
  active: 'make the following active',
  progressive: 'make the following progressive',
  'non-progressive': 'make the following non-progressive',
  "'desire'": "convert the following to the 'desire' form",
  "'non-desire'": "convert the following to the 'non-desire' form",
  volitional: 'make the following volitional',
  'non-volitional': 'make the following non-volitional',
}

const GROUP_LABELS: Record<string, string> = {
  godan: 'godan verb',
  ichidan: 'ichidan verb',
  iku: 'godan verb',
  suru: 'suru verb',
  kuru: 'special verb',
  aru: 'aru verb',
  iru: 'iru verb',
  'i-adjective': 'い-adjective',
  ii: 'い-adjective',
  'na-adjective': 'な-adjective',
}

export interface QuestionData {
  spec: QuestionSpec
  questionPhrase: string
  givenWordHtml: string
  answerKanji: string[]
  answerKana: string[]
  /** Accepted forms in the user's kanji-vs-kana preference, but never with the kanji-paren reading
   * annotation — that annotation isn't actually part of a valid answer, so showing it as "the
   * correct answer" would teach players to type something that always gets marked wrong. */
  answerPlain: string[]
  isTrick: boolean
  levelLabels: string[]
  explanation: {
    dictionaryHtml: string
    meaning: string
    sentenceJp: string
    sentenceEn: string
    notes: string
    groupLabel: string
    givenTags: string[]
    answerTags: string[]
    transformPhrase: string
  }
}

export function buildQuestionData(
  spec: QuestionSpec,
  words: WordsMap,
  conjugations: Record<string, WordConjugations>,
  options: QuizOptions,
  rng: () => number = Math.random,
  readingConjugations?: Record<string, WordConjugations>,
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

  const dictionaryFormKanji = word.group === 'na-adjective' ? conjugations[entry].dictionary.forms[0].replace(/だ$/, '') : conjugations[entry].dictionary.forms[0]
  const dictionaryFormKana = readingConjugations?.[entry]?.dictionary.forms[0] ?? kanaForm(dictionaryFormKanji)
  const dictionaryHtml = renderWord(dictionaryFormKanji, kanjiForm(dictionaryFormKanji), dictionaryFormKana, mode)

  return {
    spec,
    questionPhrase: QUESTION_PHRASES[transformation.phrase] ?? transformation.phrase,
    givenWordHtml,
    answerKanji,
    answerKana,
    answerPlain,
    isTrick: transformation.tags.includes('trick'),
    levelLabels: getLevelLabels(word),
    explanation: {
      dictionaryHtml,
      meaning: word.meaning,
      sentenceJp: word.sentences[0],
      sentenceEn: word.sentences[1],
      notes: word.notes[0] ?? '',
      groupLabel: GROUP_LABELS[word.group] ?? word.group,
      givenTags: transformation.from_tags,
      answerTags: transformation.to_tags,
      transformPhrase: transformation.phrase,
    },
  }
}
