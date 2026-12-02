import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
  fillInBlankSpecs,
  getPresets,
  getVerbForms,
  groupLogByQuestion,
  isSessionComplete,
  loadProgress,
  MEANING,
  meaningQuizSpecs,
  pickQuestionSpec,
  recordAnswer,
  recordReview,
  recordSession,
  parseBackup,
  reviewSchedule,
  saveNewPreset,
  saveProgress,
  startSession,
  transformationPassesFilters,
  updatePreset,
  validQuestion,
  weakPairs,
  wordPassesFilters,
  type PresetMap,
  type Progress,
  type QuestionData,
  type QuestionSpec,
  type QuizOptions,
  type Rules,
  type SentencesMap,
  type SessionState,
  type Transformation,
  type VerbFormSet,
  type WordConjugations,
  type WordsMap,
} from '@/engine'

const curatedWords = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules
const OPTIONS_STORAGE_KEY = 'conjugationDrillOptions'
/** The unfinished quiz, saved after every answer so that a closed tab does not lose it. */
const SESSION_STORAGE_KEY = 'conjugationDrillSession'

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
  words: WordsMap,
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

/** The saved unfinished quiz, or null when there is none or it no longer fits the data (e.g. a Form was removed). */
function loadSavedSession(conjugations: Record<string, WordConjugations>): SessionState | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as SessionState
    const fits = (spec: QuestionSpec) =>
      !!conjugations[spec?.entry]?.[spec.transformation?.from]?.forms.length && !!conjugations[spec.entry][spec.transformation.to]?.forms.length
    if (!Array.isArray(saved.queue) || saved.queue.length === 0 || !Array.isArray(saved.log) || !saved.queue.every(fits)) return null
    return saved
  } catch {
    return null
  }
}

/** Fisher-Yates, in place. */
function shuffle<T>(items: T[]): void {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
}

export type Screen = 'options' | 'quiz' | 'score' | 'scenes'

export interface Feedback {
  correct: boolean
  response: string
}

/** search: the URL query. During a client-side navigation window.location still holds the old URL, so /practice passes useSearchParams(). */
export function useQuizEngine(search: string = window.location.search) {
  // The home page links to /practice?mode=meaning, ?mode=scenes and ?mode=review.
  const [startMode] = useState(() => new URLSearchParams(search).get('mode'))
  const [options, setOptions] = useState<QuizOptions>(() => {
    const stored = loadStoredOptions()
    return startMode === 'meaning' ? { ...stored, flags: { ...stored.flags, meaning_quiz: true } } : stored
  })

  // The JMdict Words have no JLPT Level, so they load only when the Learner turns "No level" on; the uncommon ones only when the Learner also widens the Quiz Pool.
  const wantCommon = options.flags.nolevel === true
  const wantUncommon = wantCommon && options.flags.uncommon === true
  const [jmdict, setJmdict] = useState<{ common?: WordsMap; uncommon?: WordsMap }>({})

  // "Practise this Word" on a Dictionary page links to /practice?word=<Word key>.
  const [drillWord, setDrillWord] = useState(() => new URLSearchParams(search).get('word'))
  // Only the one drill Word joins the quiz Words: conjugating a whole JMdict file takes seconds. null: still looking for it.
  const [drillWords, setDrillWords] = useState<WordsMap | null>(() => (drillWord && !curatedWords[drillWord] ? null : {}))
  useEffect(() => {
    if (!drillWord || drillWords) return
    let cancelled = false
    const find = async () => {
      for (const load of [() => import('@/data/jmdict-common.json'), () => import('@/data/jmdict-uncommon.json')]) {
        const word = ((await load()).default as unknown as WordsMap)[drillWord]
        if (word) return { [drillWord]: word }
      }
      return {}
    }
    find().then((found) => !cancelled && setDrillWords(found))
    return () => {
      cancelled = true
    }
  }, [drillWord, drillWords])
  useEffect(() => {
    let cancelled = false
    const store = (part: 'common' | 'uncommon') => (module: { default: unknown }) => {
      if (!cancelled) setJmdict((prev) => ({ ...prev, [part]: module.default as WordsMap }))
    }
    if (wantCommon && !jmdict.common) import('@/data/jmdict-common.json').then(store('common'))
    if (wantUncommon && !jmdict.uncommon) import('@/data/jmdict-uncommon.json').then(store('uncommon'))
    return () => {
      cancelled = true
    }
  }, [wantCommon, wantUncommon, jmdict])
  const wordsLoading = (wantCommon && !jmdict.common) || (wantUncommon && !jmdict.uncommon)
  // shortcut: with the uncommon Words (~34k Words) the conjugation takes seconds and each filter change recounts the pool for seconds; cache the count per Word when the learner notices.
  // shortcut: a saved quiz with a JMdict Word is dropped on reload, because the JMdict Words are not loaded yet at start; restore it after the load when that matters.
  const words = useMemo<WordsMap>(() => ({ ...curatedWords, ...jmdict.common, ...jmdict.uncommon, ...drillWords }), [jmdict, drillWords])

  const conjugations = useMemo(() => calculateAllConjugations(words, rules), [words])
  const readingConjugations = useMemo(() => calculateAllReadingConjugations(words, rules), [words])
  const transformations = useMemo(() => calculateTransformations(conjugations), [conjugations])

  const [presets, setPresets] = useState<PresetMap>(getPresets)
  const [restored] = useState(() => loadSavedSession(conjugations))
  const [screen, setScreen] = useState<Screen>(restored ? 'quiz' : startMode === 'scenes' ? 'scenes' : 'options')
  const [session, setSession] = useState<SessionState | null>(restored)
  const [questionData, setQuestionData] = useState<QuestionData | null>(() =>
    restored ? buildQuestionData(currentSpec(restored)!, words, conjugations, options, Math.random, readingConjugations, rules) : null,
  )
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [startError, setStartError] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(OPTIONS_STORAGE_KEY, JSON.stringify(options))
  }, [options])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    if (screen === 'quiz' && session) localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
    else localStorage.removeItem(SESSION_STORAGE_KEY)
  }, [screen, session])

  // options.flags is a stable reference unless a checkbox actually changes
  // (setNumQuestions/setQuestionFocus don't touch it), so depending on it
  // directly - rather than the whole `options` object - skips recomputing
  // the pool and its size while the user is just typing a question count.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- options.flags on purpose, see above
  const questionPool = useMemo(() => buildQuestionPool(words, options), [words, options.flags])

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
  }, [words, conjugations, readingConjugations])

  // The Example Sentences are large (~700 KB gzipped), so they load only when the Learner turns Fill-in-the-Blank on.
  // The Meaning Quiz mode wins over Fill-in-the-Blank: it asks no Form.
  const meaningMode = options.flags.meaning_quiz === true
  const fillMode = !meaningMode && options.flags.fill_in_blank === true
  const [sentences, setSentences] = useState<SentencesMap | null>(null)
  useEffect(() => {
    if (!fillMode || sentences) return
    let cancelled = false
    import('@/data/sentences.json').then((module) => {
      if (!cancelled) setSentences(module.default as unknown as SentencesMap)
    })
    return () => {
      cancelled = true
    }
  }, [fillMode, sentences])
  const sentencesLoading = fillMode && !sentences

  const poolSize = useMemo(
    () =>
      meaningMode
        ? meaningQuizSpecs(words, questionPool, options).length
        : fillMode
          ? sentences
            ? fillInBlankSpecs(words, sentences, questionPool, formsByWord, options).length
            : 0
          : countQuestions(words, options, questionPool, transformations, formsByWord, conjugations),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- options.flags and questionFocus on purpose: typing a question count must not recount the pool
    [words, meaningMode, fillMode, sentences, questionPool, transformations, formsByWord, conjugations, options.flags, options.questionFocus],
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
    if (wordsLoading) setStartError('The Words are still loading. Try again in a moment.')
    else if (meaningMode) startMeaningQuiz()
    else if (fillMode) startFillInBlank()
    else startQuizWith(options, questionPool, poolSize)
  }

  /** A Meaning Quiz: random Words of the Quiz Pool, each asked by its English meaning. */
  function startMeaningQuiz() {
    beginRandomSession(meaningQuizSpecs(words, questionPool, options), 'No Words for the current filters.')
  }

  /** A quiz of the requested length, picked at random from the specs. */
  function beginRandomSession(specs: QuestionSpec[], emptyError: string) {
    shuffle(specs)
    const numQuestions = Math.max(1, parseInt(options.numQuestions, 10) || 0)
    beginSession(specs.slice(0, numQuestions), options, emptyError)
  }

  /** A quiz of Fill-in-the-Blank Questions: random Word × Form pairs that have an Example Sentence, each with a fresh random sentence. */
  function startFillInBlank() {
    if (!sentences) {
      setStartError('The example sentences are still loading. Try again in a moment.')
      return
    }
    beginRandomSession(fillInBlankSpecs(words, sentences, questionPool, formsByWord, options), 'No Fill-in-the-Blank Questions for the current filters.')
  }

  /** Quick start: applies a built-in preset and starts its quiz in one step (state updates are not visible until the next render). */
  function startPreset(name: string) {
    const preset = BUILTIN_PRESETS[name]
    if (!preset) return
    const opts = migrateOptions(preset)
    setOptions(opts)
    const pool = buildQuestionPool(words, opts)
    startQuizWith(opts, pool, countQuestions(words, opts, pool, transformations, formsByWord, conjugations))
  }

  // A Word removed from words.json, or marked unverified, never comes back in a drill.
  const isKnown = useCallback((entry: string) => !!words[entry] && !words[entry].unverified, [words])
  const weak = useMemo(() => weakPairs(progress, isKnown).map((pair) => ({ ...pair, dictionary: words[pair.entry].dictionary })), [progress, words, isKnown])
  // shortcut: the Reviews of JMdict Words count only while the JMdict Words are loaded; load them for the Review mode if learners review many JMdict Words.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- screen on purpose: it refreshes "now" each time the learner comes back to the options
  const reviews = useMemo(() => reviewSchedule(progress, new Date(), isKnown), [progress, isKnown, screen])

  /** One question for each Word × Form pair, asking for that Form. */
  function specsFor(pairs: Array<{ entry: string; form: string }>): QuestionSpec[] {
    return pairs.flatMap(({ entry, form }) => {
      const forms = formsByWord[entry]
      const candidates = transformations.filter((t) => t.to === form && !t.tags.includes('trick') && forms.furigana[t.from]?.length && forms.furigana[t.to]?.length)
      const transformation = candidates[Math.floor(Math.random() * candidates.length)]
      return transformation ? [{ entry, transformation, id: entry + '::' + transformation.from + '::' + transformation.to }] : []
    })
  }

  /** "Drill my weak words": one question for each Weak Pair, asking for the Form that the Learner gets wrong. */
  function startWeakDrill() {
    beginSession(specsFor(weak), options, 'No Weak Pairs yet: a Weak Pair needs at least 3 attempts and at least one wrong answer.')
  }

  /** The Review mode: one question for each due Review, most overdue first. */
  function startReview() {
    beginSession(specsFor(reviews.due), options, 'No Reviews are due.')
  }

  /** A quiz with only one Word: random Forms of that Word, whatever the filters say. */
  function startWordDrill(entry: string) {
    const forms = formsByWord[entry]
    if (!forms || words[entry]?.unverified) {
      setStartError(`The Dictionary has no Word "${entry}".`)
      return
    }
    const candidates = transformations.filter((t) => !t.tags.includes('trick') && forms.furigana[t.from]?.length && forms.furigana[t.to]?.length)
    shuffle(candidates)
    const numQuestions = Math.max(1, parseInt(options.numQuestions, 10) || 0)
    const specs = candidates.slice(0, numQuestions).map((transformation) => ({ entry, transformation, id: entry + '::' + transformation.from + '::' + transformation.to }))
    beginSession(specs, options, `No questions for "${entry}".`)
  }

  // Starts the drill once its Word is found. The key leaves the URL, so that a reload does not start it again.
  useEffect(() => {
    if (!drillWord || !drillWords) return
    setDrillWord(null)
    window.history.replaceState(null, '', window.location.pathname)
    startWordDrill(drillWord)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- startWordDrill reads the current render's Words
  }, [drillWord, drillWords])

  // The home page's "Continue" links to /practice?mode=review. A quiz in progress wins; the mode leaves the URL, so that a reload does not start it again.
  const reviewStarted = useRef(false)
  useEffect(() => {
    if (startMode !== 'review' || restored || reviewStarted.current) return
    reviewStarted.current = true
    window.history.replaceState(null, '', window.location.pathname)
    startReview()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on the first render
  }, [])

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

    beginSession(specs, opts, 'Not enough available questions for the current filters.')
  }

  function beginSession(specs: QuestionSpec[], opts: QuizOptions, emptyError: string) {
    if (specs.length === 0) {
      setStartError(emptyError)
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
    // A Review is one Word in one Form; a Meaning Quiz question asks no Form.
    if (spec.transformation.type !== MEANING) setProgress((prev) => recordReview(prev, spec.entry, spec.transformation.to, correct))

    if (correct && options.flags.go_to_next_question) {
      proceedFrom(nextSession)
    }
  }

  /** Shows the score screen and adds the quiz to the Session History (when the Learner answered anything). */
  function finishSession(finished: SessionState) {
    setScreen('score')
    if (finished.log.length === 0) return
    const record = { date: new Date().toISOString(), correct: finished.masteredCount, totalQuestions: finished.totalQuestions, attempts: finished.log.length }
    setProgress((prev) => recordSession(prev, record))
  }

  function proceedFrom(nextSession: SessionState) {
    if (isSessionComplete(nextSession)) {
      finishSession(nextSession)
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
    finishSession(session)
  }

  function toggleHint() {
    setShowHint((prev) => !prev)
  }

  function openScenes() {
    setStartError(null)
    setScreen('scenes')
  }

  function backToStart() {
    setSession(null)
    setQuestionData(null)
    setStartError(null)
    setScreen('options')
  }

  /** Replaces the progress with a Progress Backup. Returns an error message for a broken or foreign file, which leaves the progress unchanged. */
  function importProgress(text: string): string | null {
    try {
      setProgress(parseBackup(text))
      return null
    } catch (error) {
      return error instanceof Error ? error.message : 'The file could not be read.'
    }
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
    sentencesLoading,
    wordsLoading,
    history,
    progress,
    weakPairs: weak,
    reviews,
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
    importProgress,
    startWeakDrill,
    startReview,
    openScenes,
  }
}
