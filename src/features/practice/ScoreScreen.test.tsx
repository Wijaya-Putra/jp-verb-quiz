import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { groupLogByQuestion, recordAnswer, startSession } from '@/engine'
import type { QuestionSpec, SessionState, Transformation } from '@/engine'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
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
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Session ended')
    expect(screen.getByText('No questions were attempted.')).toBeInTheDocument()
  })

  it('titles a naturally completed session with zero retries as a perfect run', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)

    renderScore(session)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Perfect run')
  })

  it('renders nothing when there is no session yet', () => {
    const engine = { session: null, history: [], backToStart: () => {} } as unknown as Engine
    const { container } = render(<ScoreScreen {...engine} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('titles a session with a small amount of retrying (retryRate in (1, 1.2]) as "Excellent work!"', () => {
    let session = startSession([spec('a'), spec('b'), spec('c'), spec('d'), spec('e')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)
    session = answer(session, 'c', true)
    session = answer(session, 'd', true)
    session = answer(session, 'e', false) // one retry
    session = answer(session, 'e', true)
    // 6 attempts / 5 questions = 1.2 -> upper edge of the "Excellent work!" tier

    renderScore(session)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Excellent work!')
  })

  it('titles a session with moderate retrying (retryRate in (1.5, 2]) as "Good effort — keep practicing!"', () => {
    let session = startSession([spec('a'), spec('b'), spec('c'), spec('d'), spec('e')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)
    session = answer(session, 'c', true)
    session = answer(session, 'd', true)
    session = answer(session, 'e', false)
    session = answer(session, 'e', false)
    session = answer(session, 'e', false)
    session = answer(session, 'e', false)
    session = answer(session, 'e', true)
    // 9 attempts / 5 questions = 1.8 -> within the "Good effort" tier

    renderScore(session)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Good effort')
  })

  it('titles a naturally completed session with many retries as needing more practice', () => {
    let session = startSession([spec('a')])
    session = answer(session, 'a', false)
    session = answer(session, 'a', false)
    session = answer(session, 'a', false)
    session = answer(session, 'a', true) // 4 attempts for 1 question -> retryRate 4

    renderScore(session)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('lots of retries')
  })

  it('titles an early-ended session as ended early, regardless of retries so far', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true) // 'b' never attempted -> queue non-empty -> not completed naturally

    renderScore(session)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Session ended early')
  })

  it('shows total attempts (including retries), not just the distinct question count', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', false) // retry
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)
    // 3 total attempts across 2 distinct questions

    renderScore(session)
    expect(screen.getByText('3 attempts in total')).toBeInTheDocument()
  })

  it('no longer shows a redundant "N attempts across M questions" subtitle under the title', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', false)
    session = answer(session, 'a', true)
    session = answer(session, 'b', true)

    renderScore(session)
    expect(screen.queryByText(/attempts? across/)).not.toBeInTheDocument()
  })

  it('exposes "Completed" and "Not completed" as real headings, navigable by screen readers', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', false)

    renderScore(session)
    expect(screen.getByRole('heading', { level: 2, name: /Completed/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Not completed/ })).toBeInTheDocument()
  })

  it('shows multiple accepted answers for a missed question as separate chips, not one "X or Y" line', () => {
    let session = startSession([spec('a')])
    session = answer(session, 'a', false, 'wrong', ['正しい', 'ただしい'])

    renderScore(session)
    expect(screen.getByText('正しい')).toBeInTheDocument()
    expect(screen.getByText('ただしい')).toBeInTheDocument()
    expect(screen.queryByText('正しい or ただしい')).not.toBeInTheDocument()
  })

  it('writes the score in red pen at the top, and marks each answer with the red-pen mark (issue #74)', () => {
    let session = startSession([spec('a'), spec('b')])
    session = answer(session, 'a', true)
    session = answer(session, 'b', false)

    renderScore(session)
    expect(screen.getByText((_, el) => el?.tagName === 'P' && el.textContent === 'Score: 1/2')).toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: 'Correct' })).toHaveLength(1)
    expect(screen.getAllByRole('img', { name: 'Not quite' })).toHaveLength(1)
  })
})
