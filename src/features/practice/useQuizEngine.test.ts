import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import wordsData from '@/data/words.json'
import { BUILTIN_PRESETS, DEFAULT_OPTIONS, GROUP_OPTION_KEYS, toBackup, transformationPassesFilters, wordPassesFilters, type WordsMap } from '@/engine'
import { useQuizEngine } from './useQuizEngine'

const words = wordsData as unknown as WordsMap

function clearCookies() {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  })
}

describe('useQuizEngine', () => {
  beforeEach(() => {
    localStorage.clear()
    clearCookies() // presets are cookie-backed, independent of localStorage
  })

  it('toggleHint flips showHint, and it resets to false on the next question', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => hook.result.current.setNumQuestions('3'))
    act(() => hook.result.current.startQuiz())
    expect(hook.result.current.showHint).toBe(false)

    act(() => hook.result.current.toggleHint())
    expect(hook.result.current.showHint).toBe(true)

    // Submitting a wrong answer and moving on should clear the hint for the next question.
    act(() => hook.result.current.submitAnswer('__never_matches__'))
    act(() => hook.result.current.proceed())
    expect(hook.result.current.showHint).toBe(false)
  })

  it('always leaves feedback in place after answering (correct or not) so the explanation shows by default', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => hook.result.current.setNumQuestions('3'))
    act(() => hook.result.current.startQuiz())

    act(() => hook.result.current.submitAnswer('__never_matches__'))
    expect(hook.result.current.feedback).toEqual({ correct: false, response: '__never_matches__' })

    act(() => hook.result.current.proceed())
    expect(hook.result.current.feedback).toBeNull()

    const rightAnswer = hook.result.current.questionData!.answerKanji[0]
    act(() => hook.result.current.submitAnswer(rightAnswer))
    // go_to_next_question defaults to off, so a correct answer still leaves feedback visible.
    expect(hook.result.current.feedback).toEqual({ correct: true, response: rightAnswer })
  })

  it('auto-advances past feedback on a correct answer when go_to_next_question is enabled', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => {
      hook.result.current.setFlag('go_to_next_question', true)
      hook.result.current.setNumQuestions('3')
    })
    act(() => hook.result.current.startQuiz())

    const masteredBefore = hook.result.current.session!.masteredCount
    const rightAnswer = hook.result.current.questionData!.answerKanji[0]
    act(() => hook.result.current.submitAnswer(rightAnswer))

    // Advanced straight through: no feedback left showing, and the next question is already loaded.
    expect(hook.result.current.feedback).toBeNull()
    expect(hook.result.current.session!.masteredCount).toBe(masteredBefore + 1)
  })

  it('accepts either the kanji or the kana form of the answer as correct', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => hook.result.current.setNumQuestions('3'))
    act(() => hook.result.current.startQuiz())

    const kanaAnswer = hook.result.current.questionData!.answerKana[0]
    act(() => hook.result.current.submitAnswer(kanaAnswer))
    expect(hook.result.current.feedback?.correct).toBe(true)
  })

  describe('option setters', () => {
    it('setFlag updates a single flag', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setFlag('potential', true))
      expect(hook.result.current.options.flags.potential).toBe(true)
    })

    it('setFlags updates every listed key to the same value in one go', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setFlags(['potential', 'passive', 'causative'], true))
      expect(hook.result.current.options.flags).toMatchObject({ potential: true, passive: true, causative: true })
    })

    it('setQuestionFocus updates the focus filter', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setQuestionFocus('potential'))
      expect(hook.result.current.options.questionFocus).toBe('potential')
    })

    it('setNumQuestions updates the question count', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions('42'))
      expect(hook.result.current.options.numQuestions).toBe('42')
    })

    it('setDisplayMode updates the display mode', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setDisplayMode('kana'))
      expect(hook.result.current.options.displayMode).toBe('kana')
    })

    it('resetToDefaults restores every option back to DEFAULT_OPTIONS', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => {
        hook.result.current.setFlag('potential', true)
        hook.result.current.setNumQuestions('99')
        hook.result.current.setDisplayMode('kana')
      })
      act(() => hook.result.current.resetToDefaults())
      expect(hook.result.current.options).toEqual(DEFAULT_OPTIONS)
    })
  })

  describe('persisted options', () => {
    it('persists option changes to localStorage, and a fresh mount picks them up', () => {
      const hook1 = renderHook(() => useQuizEngine())
      act(() => hook1.result.current.setNumQuestions('55'))
      hook1.unmount()

      const hook2 = renderHook(() => useQuizEngine())
      expect(hook2.result.current.options.numQuestions).toBe('55')
    })

    it('migrates an old-format flags.kana into the new displayMode field', () => {
      localStorage.setItem('conjugationDrillOptions', JSON.stringify({ flags: { kana: true } }))
      const hook = renderHook(() => useQuizEngine())
      expect(hook.result.current.options.displayMode).toBe('kana')
    })

    it('migrates an old-format flags.furigana_always into kanji-paren display mode', () => {
      localStorage.setItem('conjugationDrillOptions', JSON.stringify({ flags: { furigana_always: true } }))
      const hook = renderHook(() => useQuizEngine())
      expect(hook.result.current.options.displayMode).toBe('kanji-paren')
    })

    it('falls back to defaults when the stored value is corrupt JSON, rather than crashing', () => {
      localStorage.setItem('conjugationDrillOptions', '{not valid json')
      const hook = renderHook(() => useQuizEngine())
      expect(hook.result.current.options).toEqual(DEFAULT_OPTIONS)
    })
  })

  describe('presets', () => {
    it("applyPreset loads a built-in preset's options", () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.applyPreset('Core Fundamentals'))
      expect(hook.result.current.options.numQuestions).toBe('30')
    })

    it("applyPreset loads a previously-saved custom preset's options", () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions('17'))
      act(() => hook.result.current.saveAsNewPreset('My Preset'))
      act(() => hook.result.current.resetToDefaults())
      expect(hook.result.current.options.numQuestions).toBe(DEFAULT_OPTIONS.numQuestions)

      act(() => hook.result.current.applyPreset('My Preset'))
      expect(hook.result.current.options.numQuestions).toBe('17')
    })

    it('applyPreset with an unknown name is a no-op', () => {
      const hook = renderHook(() => useQuizEngine())
      const before = hook.result.current.options
      act(() => hook.result.current.applyPreset('does-not-exist'))
      expect(hook.result.current.options).toBe(before) // same reference - state was never touched
    })

    it('saveAsNewPreset stores the current options under the given name', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions('8'))
      act(() => hook.result.current.saveAsNewPreset('My Preset'))
      expect(hook.result.current.presets['My Preset'].numQuestions).toBe('8')
    })

    it('saveAsNewPreset ignores an empty name', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.saveAsNewPreset(''))
      expect(hook.result.current.presets).toEqual({})
    })

    it('saveAsNewPreset refuses to overwrite a built-in preset name', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.saveAsNewPreset('Core Fundamentals'))
      expect(hook.result.current.presets).toEqual({})
    })

    it("updateSelectedPreset overwrites an existing custom preset's saved options", () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.saveAsNewPreset('My Preset'))
      act(() => hook.result.current.setNumQuestions('99'))
      act(() => hook.result.current.updateSelectedPreset('My Preset'))
      expect(hook.result.current.presets['My Preset'].numQuestions).toBe('99')
    })

    it('removePreset deletes a custom preset', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.saveAsNewPreset('My Preset'))
      expect(hook.result.current.presets['My Preset']).toBeDefined()

      act(() => hook.result.current.removePreset('My Preset'))
      expect(hook.result.current.presets['My Preset']).toBeUndefined()
    })

    it('updateSelectedPreset and removePreset both ignore built-in preset names', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.saveAsNewPreset('My Preset'))

      act(() => hook.result.current.updateSelectedPreset('Core Fundamentals'))
      act(() => hook.result.current.removePreset('Core Fundamentals'))

      expect(hook.result.current.presets['My Preset']).toBeDefined() // untouched by either no-op
    })
  })

  describe('poolSize', () => {
    it('shrinks when a verb group filter is turned off', () => {
      const hook = renderHook(() => useQuizEngine())
      const before = hook.result.current.poolSize
      act(() => hook.result.current.setFlag('godan', false))
      expect(hook.result.current.poolSize).toBeLessThan(before)
    })
  })

  describe('session lifecycle', () => {
    it('naturally completing the last question (via proceed, not just auto-advance) moves to the score screen', () => {
      const hook = renderHook(() => useQuizEngine())
      // Separate act() calls: startQuiz reads options.numQuestions from its own render's
      // closure, so '1' must actually have taken effect before startQuiz runs.
      act(() => hook.result.current.setNumQuestions('1'))
      act(() => hook.result.current.startQuiz())
      expect(hook.result.current.session!.totalQuestions).toBe(1)

      const rightAnswer = hook.result.current.questionData!.answerKanji[0]
      act(() => hook.result.current.submitAnswer(rightAnswer))
      expect(hook.result.current.screen).toBe('quiz') // feedback is showing, not auto-advanced

      act(() => hook.result.current.proceed())
      expect(hook.result.current.screen).toBe('score')
    })

    it('endSession moves straight to the score screen without requiring the session to complete', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions('5'))
      act(() => hook.result.current.startQuiz())
      expect(hook.result.current.screen).toBe('quiz')

      act(() => hook.result.current.endSession())
      expect(hook.result.current.screen).toBe('score')
    })

    it('endSession does nothing when no session has started', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.endSession())
      expect(hook.result.current.screen).toBe('options')
    })

    it('backToStart clears the session/questionData and returns to the options screen', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions('3'))
      act(() => hook.result.current.startQuiz())
      act(() => hook.result.current.endSession())

      act(() => hook.result.current.backToStart())
      expect(hook.result.current.screen).toBe('options')
      expect(hook.result.current.session).toBeNull()
      expect(hook.result.current.questionData).toBeNull()
    })

    it('never repeats a question, and starts a shorter quiz when the pool is smaller than the requested length', () => {
      const hook = renderHook(() => useQuizEngine())
      // Only the いい adjective with two Forms: a pool of a few questions, far fewer than 50.
      act(() => {
        hook.result.current.setFlags([...GROUP_OPTION_KEYS, 'trick'], false)
        hook.result.current.setFlags(['ii', 'plain', 'negative'], true)
        hook.result.current.setFlags(['polite', 'past'], false)
        hook.result.current.setNumQuestions('50')
      })
      const poolSize = hook.result.current.poolSize
      expect(poolSize).toBeGreaterThan(0)
      expect(poolSize).toBeLessThan(50)

      act(() => hook.result.current.startQuiz())
      const { queue, totalQuestions } = hook.result.current.session!
      const ids = queue.map((spec) => spec.id)
      expect(new Set(ids).size).toBe(ids.length)
      expect(totalQuestions).toBe(ids.length)
      expect(totalQuestions).toBeLessThanOrEqual(poolSize)
    })

    it('startPreset applies a built-in preset and starts its quiz in one call', () => {
      const hook = renderHook(() => useQuizEngine())
      const preset = BUILTIN_PRESETS['Adjective Mastery']
      act(() => hook.result.current.startPreset('Adjective Mastery'))

      expect(hook.result.current.screen).toBe('quiz')
      expect(hook.result.current.options.flags).toEqual(preset.flags)
      const { queue, totalQuestions } = hook.result.current.session!
      expect(totalQuestions).toBe(Number(preset.numQuestions))
      for (const spec of queue) {
        expect(wordPassesFilters(words[spec.entry], preset)).toBe(true)
        expect(transformationPassesFilters(spec.transformation, preset)).toBe(true)
      }
      expect(hook.result.current.questionData!.spec.id).toBe(queue[0].id)
    })

    it('startPreset ignores a name that is not a built-in preset', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.startPreset('No such preset'))
      expect(hook.result.current.screen).toBe('options')
    })

    it('startQuiz sets a startError instead of starting when the filters allow no valid questions', () => {
      const hook = renderHook(() => useQuizEngine())
      // Separate act() calls: startQuiz reads the memoized questionPool from its own render's
      // closure, so it must run in a render *after* setFlags has actually taken effect.
      act(() => {
        // Turn off every verb/adjective group - no word can pass the filter at all.
        hook.result.current.setFlags(GROUP_OPTION_KEYS, false)
      })
      act(() => hook.result.current.startQuiz())

      expect(hook.result.current.startError).toBe('Not enough available questions for the current filters.')
      expect(hook.result.current.screen).toBe('options')
    })
  })

  describe('Practise this Word (issue #23)', () => {
    afterEach(() => window.history.replaceState(null, '', '/'))

    it('/practice?word=<key> starts a quiz with only that Word, then drops the key from the URL', () => {
      window.history.replaceState(null, '', '/practice?word=' + encodeURIComponent('食べる'))
      const hook = renderHook(() => useQuizEngine())
      expect(hook.result.current.screen).toBe('quiz')
      expect(hook.result.current.session!.queue.every((spec) => spec.entry === '食べる')).toBe(true)
      expect(hook.result.current.session!.queue.length).toBe(Number(DEFAULT_OPTIONS.numQuestions))
      expect(window.location.search).toBe('')
    })

    it('loads the JMdict Words first for a Word that is not curated', async () => {
      window.history.replaceState(null, '', '/practice?word=' + encodeURIComponent('明白だ'))
      const hook = renderHook(() => useQuizEngine())
      await waitFor(() => expect(hook.result.current.screen).toBe('quiz'), { timeout: 15000 })
      expect(hook.result.current.session!.queue.every((spec) => spec.entry === '明白だ')).toBe(true)
    })

    it('says so when the Word does not exist', async () => {
      window.history.replaceState(null, '', '/practice?word=__no_such_word__')
      const hook = renderHook(() => useQuizEngine())
      await waitFor(() => expect(hook.result.current.startError).toMatch(/no Word/), { timeout: 15000 })
      expect(hook.result.current.screen).toBe('options')
    })
  })

  describe('Fill-in-the-Blank Questions (issue #9)', () => {
    async function fillInBlankHook() {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setFlag('fill_in_blank', true))
      expect(hook.result.current.sentencesLoading).toBe(true)
      // The first import of the sentence data compiles a large JSON file, so it can take longer than the 1 s default.
      await waitFor(() => expect(hook.result.current.sentencesLoading).toBe(false), { timeout: 10000 })
      return hook
    }

    it('shows how many Fill-in-the-Blank Questions the filters allow, once the sentences load', async () => {
      const hook = await fillInBlankHook()
      expect(hook.result.current.poolSize).toBeGreaterThan(100)
      const all = hook.result.current.poolSize
      act(() => hook.result.current.setFlag('past', false))
      expect(hook.result.current.poolSize).toBeLessThan(all)
    })

    it('shows a sentence in every question, and accepts the Accepted Answers of the sentence Form', async () => {
      const hook = await fillInBlankHook()
      act(() => hook.result.current.setNumQuestions('15'))
      act(() => hook.result.current.startQuiz())
      expect(hook.result.current.screen).toBe('quiz')
      expect(hook.result.current.session!.totalQuestions).toBe(15)

      for (let i = 0; i < 15; i++) {
        const data = hook.result.current.questionData!
        expect(data.sentence, data.spec.id).not.toBeNull()
        expect(data.sentence!.before + data.sentence!.blank + data.sentence!.after).toBe(data.spec.sentence!.jp)
        expect(data.sentence!.formLabel).toBe(data.spec.transformation.to === 'dictionary' ? 'dictionary form' : data.spec.transformation.to)
        act(() => hook.result.current.submitAnswer(data.sentence!.blank))
        expect(hook.result.current.feedback!.correct, data.spec.id).toBe(true)
        act(() => hook.result.current.proceed())
      }
      expect(hook.result.current.screen).toBe('score')
    })
  })

  describe('Meaning Quiz (issue #28)', () => {
    it('asks the Words of the Quiz Pool by meaning and accepts the kana reading', () => {
      const hook = renderHook(() => useQuizEngine())
      const conjugationPool = hook.result.current.poolSize
      act(() => hook.result.current.setFlag('meaning_quiz', true))
      const pool = Object.values(words).filter((w) => !w.unverified && wordPassesFilters(w, DEFAULT_OPTIONS) && DEFAULT_OPTIONS.flags[w.group])
      expect(hook.result.current.poolSize).toBe(pool.length)
      expect(hook.result.current.poolSize).not.toBe(conjugationPool)

      act(() => hook.result.current.setNumQuestions('3'))
      act(() => hook.result.current.startQuiz())
      const q = hook.result.current.questionData!
      expect(q.spec.transformation.type).toBe('meaning')
      expect(q.givenWordHtml).toBe(words[q.spec.entry].meaning)
      expect(hook.result.current.session!.totalQuestions).toBe(3)

      act(() => hook.result.current.submitAnswer(q.answerKana[0]))
      expect(hook.result.current.feedback!.correct).toBe(true)
      // A Review is one Word in one Form; the Meaning Quiz asks no Form.
      expect(hook.result.current.progress.reviews).toEqual({})
    })
  })

  describe('progress (issue #5)', () => {
    type Hook = { result: { current: ReturnType<typeof useQuizEngine> } }
    const answerRight = (hook: Hook) => act(() => hook.result.current.submitAnswer(hook.result.current.questionData!.answerKanji[0]))
    const answerWrong = (hook: Hook) => act(() => hook.result.current.submitAnswer('__never_matches__'))
    const next = (hook: Hook) => act(() => hook.result.current.proceed())

    function startQuiz(count: string) {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.setNumQuestions(count))
      act(() => hook.result.current.startQuiz())
      return hook
    }

    it('keeps Review Records and the Session History after a page reload', () => {
      const hook = startQuiz('1')
      const spec = hook.result.current.questionData!.spec
      answerWrong(hook)
      next(hook)
      answerRight(hook)
      next(hook)
      expect(hook.result.current.screen).toBe('score')
      hook.unmount()

      const reloaded = renderHook(() => useQuizEngine())
      const { reviews, sessions } = reloaded.result.current.progress
      expect(reviews[spec.entry + '::' + spec.transformation.to]).toMatchObject({ correct: 1, wrong: 1, interval: 1 })
      expect(sessions).toHaveLength(1)
      expect(sessions[0]).toMatchObject({ correct: 1, totalQuestions: 1, attempts: 2 })
    })

    it('resumes an unfinished quiz after a page reload, and forgets it once the quiz ends', () => {
      const hook = startQuiz('3')
      answerRight(hook)
      next(hook)
      const { session, questionData } = hook.result.current
      hook.unmount()

      const reloaded = renderHook(() => useQuizEngine())
      expect(reloaded.result.current.screen).toBe('quiz')
      expect(reloaded.result.current.session).toEqual(session)
      expect(reloaded.result.current.questionData!.spec).toEqual(questionData!.spec)

      act(() => reloaded.result.current.endSession())
      reloaded.unmount()
      expect(renderHook(() => useQuizEngine()).result.current.screen).toBe('options')
    })

    it('gives the same progress after an export and an import into a clean browser', () => {
      const hook = startQuiz('2')
      answerWrong(hook)
      next(hook)
      act(() => hook.result.current.endSession())
      const before = hook.result.current.progress
      const backup = toBackup(before)
      hook.unmount()
      localStorage.clear()

      const clean = renderHook(() => useQuizEngine())
      expect(clean.result.current.progress).toEqual({ reviews: {}, sessions: [] })
      let error: string | null = 'not called'
      act(() => {
        error = clean.result.current.importProgress(backup)
      })
      expect(error).toBeNull()
      expect(clean.result.current.progress).toEqual(before)
    })

    it('rejects a broken or foreign Progress Backup and keeps the current progress', () => {
      const hook = startQuiz('1')
      answerWrong(hook)
      const before = hook.result.current.progress
      for (const text of ['{ broken', '{"name": "some other app"}']) {
        let error: string | null = null
        act(() => {
          error = hook.result.current.importProgress(text)
        })
        expect(error).toBeTruthy()
        expect(hook.result.current.progress).toEqual(before)
      }
    })

    it('"Drill my weak words" asks only the Weak Pairs, each for its weak Form', () => {
      const hook = startQuiz('1')
      const spec = hook.result.current.questionData!.spec
      for (let i = 0; i < 3; i++) {
        answerWrong(hook)
        next(hook)
      }
      act(() => hook.result.current.backToStart())
      act(() => hook.result.current.startWeakDrill())

      expect(hook.result.current.weakPairs.map((w) => w.entry)).toEqual([spec.entry])
      expect(hook.result.current.screen).toBe('quiz')
      expect(hook.result.current.session!.queue.map((q) => [q.entry, q.transformation.to])).toEqual([[spec.entry, spec.transformation.to]])
    })

    it('the Review mode asks only the due Reviews (issue #27)', () => {
      const hook = startQuiz('2')
      const wrongSpec = hook.result.current.questionData!.spec
      answerWrong(hook) // due now
      act(() => hook.result.current.endSession())
      act(() => hook.result.current.backToStart())
      expect(hook.result.current.reviews.due).toEqual([{ entry: wrongSpec.entry, form: wrongSpec.transformation.to }])

      act(() => hook.result.current.startReview())
      expect(hook.result.current.session!.queue.map((q) => [q.entry, q.transformation.to])).toEqual([[wrongSpec.entry, wrongSpec.transformation.to]])
      answerRight(hook) // due in 1 day
      next(hook)
      act(() => hook.result.current.backToStart())
      expect(hook.result.current.reviews.due).toEqual([])
      expect(hook.result.current.reviews.next).not.toBeNull()

      act(() => hook.result.current.startReview())
      expect(hook.result.current.startError).toMatch(/No Reviews are due/)
    })

    it('/practice?mode=review starts the due Reviews at once, and the mode leaves the URL (issue #77)', () => {
      const first = startQuiz('2')
      const wrongSpec = first.result.current.questionData!.spec
      answerWrong(first) // due now
      act(() => first.result.current.endSession())
      act(() => first.result.current.backToStart())
      first.unmount()

      window.history.pushState(null, '', '/practice?mode=review')
      const hook = renderHook(() => useQuizEngine())
      expect(hook.result.current.screen).toBe('quiz')
      expect(hook.result.current.session!.queue.map((q) => [q.entry, q.transformation.to])).toEqual([[wrongSpec.entry, wrongSpec.transformation.to]])
      expect(window.location.search).toBe('')
    })

    it('"Drill my weak words" shows an error when there are no Weak Pairs yet', () => {
      const hook = renderHook(() => useQuizEngine())
      act(() => hook.result.current.startWeakDrill())
      expect(hook.result.current.startError).toMatch(/No Weak Pairs yet/)
      expect(hook.result.current.screen).toBe('options')
    })
  })
})
