import { useEffect, useMemo, useState } from 'react'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import {
  BUILTIN_PRESETS,
  buildQuestionData,
  buildQuestionPool,
  calculateAllConjugations,
  calculateAllReadingConjugations,
  calculateTransformations,
  currentSpec,
  deletePreset,
  DEFAULT_OPTIONS,
  getPresets,
  getVerbForms,
  groupLogByQuestion,
  isSessionComplete,
  pickQuestionSpec,
  recordAnswer,
  saveNewPreset,
  startSession,
  transformationPassesFilters,
  updatePreset,
  validQuestion,
  wordPassesFilters,
  type PresetMap,
  type QuestionData,
  type QuestionSpec,
  type QuizOptions,
  type Rules,
  type SessionState,
  type Transformation,
  type VerbFormSet,
  type WordConjugations,
  type WordsMap,
} from '@/lib/engine'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules
const OPTIONS_STORAGE_KEY = 'conjugationDrillOptions'

// Migrates options saved before the kana/furigana_always switches were
// replaced by a single displayMode choice, so old localStorage values and
// cookie presets don't silently lose the user's prior kanji/kana/furigana
// preference (or end up with a missing displayMode at runtime).
function migrateOptions(stored: Partial<QuizOptions> & { flags?: Record<string, boolean> }): QuizOptions {
  const displayMode = stored.displayMode ?? (stored.flags?.kana ? 'kana' : stored.flags?.furigana_always ? 'kanji-paren' : DEFAULT_OPTIONS.displayMode)

  return {
    questionFocus: stored.questionFocus ?? DEFAULT_OPTIONS.questionFocus,
    numQuestions: stored.numQuestions ?? DEFAULT_OPTIONS.numQuestions,
    flags: { ...DEFAULT_OPTIONS.flags, ...stored.flags },
    displayMode,
  }
}

function loadStoredOptions(): QuizOptions {
  try {
    const raw = localStorage.getItem(OPTIONS_STORAGE_KEY)
    if (!raw) return DEFAULT_OPTIONS
    return migrateOptions(JSON.parse(raw))
  } catch {
    return DEFAULT_OPTIONS
  }
}

/** How many valid questions (Word × transformation pairs) the given options allow. */
function countQuestions(
  opts: QuizOptions,
  pool: string[],
  transformations: Transformation[],
  formsByWord: Record<string, VerbFormSet>,
  conjugations: Record<string, WordConjugations>,
): number {
  // Word/level and transformation/tag filters don't depend on each other,
  // so narrowing both up front keeps the remaining (forms-existence) check
  // - the only part that needs per-pair work - down to a much smaller set.
  const filteredWords = pool.filter((entry) => wordPassesFilters(words[entry], opts))
  const filteredTransformations = transformations.filter((t) => transformationPassesFilters(t, opts))

  let total = 0
  for (const entry of filteredWords) {
    const forms = formsByWord[entry]
    for (const transformation of filteredTransformations) {
      if (validQuestion(words[entry], forms, conjugations[entry], transformation, opts)) total++
    }
  }
  return total
}

export type Screen = 'options' | 'quiz' | 'score'

export interface Feedback {
  correct: boolean
  response: string
}

export function useQuizEngine() {
  const conjugations = useMemo(() => calculateAllConjugations(words, rules), [])
  const readingConjugations = useMemo(() => calculateAllReadingConjugations(words, rules), [])
  const transformations = useMemo(() => calculateTransformations(conjugations), [conjugations])

  const [options, setOptions] = useState<QuizOptions>(loadStoredOptions)
  const [presets, setPresets] = useState<PresetMap>(getPresets)
  const [screen, setScreen] = useState<Screen>('options')
  const [session, setSession] = useState<SessionState | null>(null)
  const [questionData, setQuestionData] = useState<QuestionData | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [startError, setStartError] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(OPTIONS_STORAGE_KEY, JSON.stringify(options))
  }, [options])

  // options.flags is a stable reference unless a checkbox actually changes
  // (setNumQuestions/setQuestionFocus don't touch it), so depending on it
  // directly - rather than the whole `options` object - skips recomputing
  // the pool and its size while the user is just typing a question count.
  const questionPool = useMemo(() => buildQuestionPool(words, options), [options.flags])

  // Forms only depend on conjugations (computed once, independent of
  // options), so they're precomputed once instead of re-derived from scratch
  // on every filter change - that repeated bracket/rule parsing across ~2800
  // words was the main source of lag when toggling checkboxes or presets.
  const formsByWord = useMemo(() => {
    const map: Record<string, VerbFormSet> = {}
    for (const entry of Object.keys(words)) {
      map[entry] = getVerbForms(conjugations[entry], readingConjugations[entry])
    }
    return map
  }, [conjugations, readingConjugations])

  const poolSize = useMemo(
    () => countQuestions(options, questionPool, transformations, formsByWord, conjugations),
    [questionPool, transformations, formsByWord, conjugations, options.flags, options.questionFocus],
  )

  function setFlag(key: string, value: boolean) {
    setOptions((prev) => ({ ...prev, flags: { ...prev.flags, [key]: value } }))
  }

  function setFlags(keys: readonly string[], value: boolean) {
    setOptions((prev) => {
      const flags = { ...prev.flags }
      keys.forEach((key) => {
        flags[key] = value
      })
      return { ...prev, flags }
    })
  }

  function setQuestionFocus(value: string) {
    setOptions((prev) => ({ ...prev, questionFocus: value }))
  }

  function setNumQuestions(value: string) {
    setOptions((prev) => ({ ...prev, numQuestions: value }))
  }

  function setDisplayMode(mode: QuizOptions['displayMode']) {
    setOptions((prev) => ({ ...prev, displayMode: mode }))
  }

  function resetToDefaults() {
    setOptions(DEFAULT_OPTIONS)
  }

  function applyPreset(name: string) {
    const preset = BUILTIN_PRESETS[name] ?? presets[name]
    if (!preset) return
    setOptions(migrateOptions(preset))
  }

  function saveAsNewPreset(name: string) {
    if (!name || BUILTIN_PRESETS[name]) return
    setPresets(saveNewPreset(name, options))
  }

  function updateSelectedPreset(name: string) {
    if (!name || BUILTIN_PRESETS[name]) return
    setPresets(updatePreset(name, options))
  }

  function removePreset(name: string) {
    if (!name || BUILTIN_PRESETS[name]) return
    setPresets(deletePreset(name))
  }

  function renderCurrent(spec: QuestionSpec, opts: QuizOptions = options) {
    setQuestionData(buildQuestionData(spec, words, conjugations, opts, Math.random, readingConjugations, rules))
    setFeedback(null)
    setShowHint(false)
  }

  function startQuiz() {
    startQuizWith(options, questionPool, poolSize)
  }

  /** Quick start: applies a built-in preset and starts its quiz in one step (state updates are not visible until the next render). */
  function startPreset(name: string) {
    const preset = BUILTIN_PRESETS[name]
    if (!preset) return
    const opts = migrateOptions(preset)
    setOptions(opts)
    const pool = buildQuestionPool(words, opts)
    startQuizWith(opts, pool, countQuestions(opts, pool, transformations, formsByWord, conjugations))
  }

  function startQuizWith(opts: QuizOptions, pool: string[], size: number) {
    // A pool smaller than the requested length gives a shorter quiz, never a repeated question.
    const numQuestions = Math.min(Math.max(1, parseInt(opts.numQuestions, 10) || 0), size)
    const specs: QuestionSpec[] = []
    const pickedIds = new Set<string>()

    // Picks are random, so allow extra draws for repeats (and rare trick questions) before giving up.
    for (let draw = 0; specs.length < numQuestions && draw < numQuestions * 20; draw++) {
      const spec = pickQuestionSpec({ words, conjugations, readingConjugations, transformations, questionPool: pool, options: opts })
      if (!spec) break
      if (pickedIds.has(spec.id)) continue
      pickedIds.add(spec.id)
      specs.push(spec)
    }

    if (specs.length === 0) {
      setStartError('Not enough available questions for the current filters.')
      return
    }

    setStartError(null)
    const newSession = startSession(specs)
    setSession(newSession)
    setScreen('quiz')
    renderCurrent(currentSpec(newSession)!, opts)
  }

  function submitAnswer(response: string) {
    if (!session || !questionData) return

    const trimmed = response.trim()
    const correct = questionData.answerKanji.includes(trimmed) || questionData.answerKana.includes(trimmed)
    const spec = currentSpec(session)!

    const nextSession = recordAnswer(session, spec, {
      id: spec.id,
      question: questionData.questionPhrase,
      givenWordHtml: questionData.givenWordHtml,
      response: trimmed,
      answer: questionData.answerPlain,
      correct,
    })

    setSession(nextSession)
    setFeedback({ correct, response: trimmed })

    if (correct && options.flags.go_to_next_question) {
      proceedFrom(nextSession)
    }
  }

  function proceedFrom(nextSession: SessionState) {
    if (isSessionComplete(nextSession)) {
      setScreen('score')
      return
    }
    renderCurrent(currentSpec(nextSession)!)
  }

  function proceed() {
    if (!session) return
    proceedFrom(session)
  }

  /** Ends the session early, going straight to the score screen with whatever's been attempted so far. */
  function endSession() {
    if (!session) return
    setScreen('score')
  }

  function toggleHint() {
    setShowHint((prev) => !prev)
  }

  function backToStart() {
    setSession(null)
    setQuestionData(null)
    setScreen('options')
  }

  const history = useMemo(() => (session ? groupLogByQuestion(session.log) : []), [session])

  return {
    options,
    presets,
    screen,
    session,
    questionData,
    feedback,
    showHint,
    startError,
    poolSize,
    history,
    setFlag,
    setFlags,
    setQuestionFocus,
    setNumQuestions,
    setDisplayMode,
    resetToDefaults,
    applyPreset,
    saveAsNewPreset,
    updateSelectedPreset,
    removePreset,
    startQuiz,
    startPreset,
    submitAnswer,
    proceed,
    endSession,
    toggleHint,
    backToStart,
  }
}
