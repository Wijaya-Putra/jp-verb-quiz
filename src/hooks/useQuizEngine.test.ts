import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useQuizEngine } from './useQuizEngine'

describe('useQuizEngine', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('toggleHint flips showHint, and it resets to false on the next question', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => {
      hook.result.current.setNumQuestions('3')
      hook.result.current.startQuiz()
    })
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
    act(() => {
      hook.result.current.setNumQuestions('3')
      hook.result.current.startQuiz()
    })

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
      hook.result.current.startQuiz()
    })

    const masteredBefore = hook.result.current.session!.masteredCount
    const rightAnswer = hook.result.current.questionData!.answerKanji[0]
    act(() => hook.result.current.submitAnswer(rightAnswer))

    // Advanced straight through: no feedback left showing, and the next question is already loaded.
    expect(hook.result.current.feedback).toBeNull()
    expect(hook.result.current.session!.masteredCount).toBe(masteredBefore + 1)
  })

  it('accepts either the kanji or the kana form of the answer as correct', () => {
    const hook = renderHook(() => useQuizEngine())
    act(() => {
      hook.result.current.setNumQuestions('3')
      hook.result.current.startQuiz()
    })

    const kanaAnswer = hook.result.current.questionData!.answerKana[0]
    act(() => hook.result.current.submitAnswer(kanaAnswer))
    expect(hook.result.current.feedback?.correct).toBe(true)
  })
})
