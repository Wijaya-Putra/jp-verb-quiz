import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { groupLogByQuestion, recordAnswer, startSession } from '@/lib/engine'
import type { QuestionSpec, SessionState, Transformation } from '@/lib/engine'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import { ScoreScreen } from './ScoreScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function spec(id: string): QuestionSpec {
  const transformation: Transformation = { from: 'dictionary', to: 'negative', phrase: 'negative', type: 'negative', from_tags: [], to_tags: [], tags: [] }
  return { entry: id, transformation, id: `${id}::dictionary::negative` }
}

function answer(session: SessionState, id: string, correct: boolean, response = correct ? 'right' : 'wrong', acceptedAnswers = ['right']): SessionState {
  return recordAnswer(session, { entry: id, transformation: spec(id).transformation, id: `${id}::dictionary::negative` }, {
    id: `${id}::dictionary::negative`,
    question: 'q',
    givenWordHtml: id,
    response,
    answer: acceptedAnswers,
    correct,
  })
}

function renderScore(session: SessionState) {
  const engine = { session, history: groupLogByQuestion(session.log), backToStart: () => {} } as unknown as Engine
  render(<ScoreScreen {...engine} />)
}

describe('ScoreScreen', () => {
  it('shows "Session ended" and no stats when nothing was attempted', () => {
    renderScore(startSession([spec('a'), spec('b')]))
    expect(screen.getByRole('heading')).toHaveTextContent('Session ended')
    expect(screen.getByText('No questions were attempted.')).toBeInTheDocument()
  })

  it('titles a naturally completed session with zero retries as a perfect run', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)

    renderScore(session)
    expect(screen.getByRole('heading')).toHaveTextContent('Perfect run')
  })

  it('titles a naturally completed session with many retries as needing more practice', () => {
    let session = startSession([spec('a')])
    session = answer(session, 'a', false)
    session = answer(session, 'a', false)
    session = answer(session, 'a', false)
    session = answer(session, 'a', true) // 4 attempts for 1 question -> retryRate 4

    renderScore(session)
    expect(screen.getByRole('heading')).toHaveTextContent('lots of retries')
  })

  it('titles an early-ended session as ended early, regardless of retries so far', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true) // 'b' never attempted -> queue non-empty -> not completed naturally

    renderScore(session)
    expect(screen.getByRole('heading')).toHaveTextContent('Session ended early')
  })

  it('shows total attempts (including retries) in the stat card, not just the distinct question count', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', false) // retry
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)
    // 3 total attempts across 2 distinct questions

    renderScore(session)
    expect(screen.getByText('Total attempts').previousElementSibling).toHaveTextContent('3')
  })

  it('no longer shows a redundant "N attempts across M questions" subtitle under the title', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', false)
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)

    renderScore(session)
    expect(screen.queryByText(/attempts? across/)).not.toBeInTheDocument()
  })

  it('shows multiple accepted answers for a missed question as separate chips, not one "X or Y" line', () => {
    let session = startSession([spec('a')])
    session = answer(session, 'a', false, 'wrong', ['正しい', 'ただしい'])

    renderScore(session)
    expect(screen.getByText('正しい')).toBeInTheDocument()
    expect(screen.getByText('ただしい')).toBeInTheDocument()
    expect(screen.queryByText('正しい or ただしい')).not.toBeInTheDocument()
  })
})
