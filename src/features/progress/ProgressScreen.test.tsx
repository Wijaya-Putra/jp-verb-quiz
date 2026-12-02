import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { EMPTY_PROGRESS, recordReview, recordSession, type Progress } from '@/engine'
import { ProgressScreen } from './ProgressScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function renderProgress(progress: Progress, overrides: Partial<Engine> = {}) {
  const engine = {
    progress,
    weakPairs: [],
    startError: null,
    importProgress: () => null,
    startWeakDrill: () => {},
    ...overrides,
  } as unknown as Engine
  render(<ProgressScreen {...engine} />)
}

describe('ProgressScreen', () => {
  it('shows empty states and disables the drill when there is no progress', () => {
    renderProgress(EMPTY_PROGRESS)
    expect(screen.getByText('No finished quizzes yet.')).toBeInTheDocument()
    expect(screen.getByText('No answers yet.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Drill my weak words' })).toBeDisabled()
  })

  it('shows the Session History, the accuracy per Form and the Weak Pairs', () => {
    let progress = recordReview(EMPTY_PROGRESS, '書く', 'past', false)
    progress = recordSession(progress, { date: '2026-11-29T10:00:00.000Z', correct: 7, totalQuestions: 10, attempts: 12 })
    const weakPairs = [{ entry: '書く', form: 'past', correct: 1, wrong: 2, accuracy: 1 / 3, dictionary: '書く' }]
    renderProgress(progress, { weakPairs } as Partial<Engine>)

    expect(screen.getByText('7 / 10')).toBeInTheDocument()
    expect(screen.getByText('0%')).toBeInTheDocument()
    expect(screen.getByText('33%')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Drill my weak words' })).toBeEnabled()
  })

  it('shows a stamp for each practice day, with the count as text, above the tables (issue #79)', () => {
    const now = new Date()
    let progress = EMPTY_PROGRESS
    for (const hour of [8, 20]) progress = recordSession(progress, { date: new Date(now.getFullYear(), now.getMonth(), 1, hour).toISOString(), correct: 1, totalQuestions: 1, attempts: 1 })
    renderProgress(progress)
    const card = screen.getByRole('region', { name: 'Practice days' })
    expect(card).toHaveTextContent('You practised on 1 day.')
    expect(within(card).getAllByRole('img', { name: 'Stamp', hidden: true })).toHaveLength(1)
    expect(card.compareDocumentPosition(screen.getByText('Session history')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Export progress' }).compareDocumentPosition(screen.getByText('Session history')) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy()
  })

  it('says that a rejected import did not change the progress', async () => {
    const importProgress = vi.fn(() => 'The file is not valid JSON.')
    renderProgress(EMPTY_PROGRESS, { importProgress })
    const file = new File(['{ broken'], 'backup.json', { type: 'application/json' })
    fireEvent.change(screen.getByLabelText('Progress backup file'), { target: { files: [file] } })

    expect(await screen.findByText(/Import failed: The file is not valid JSON\. Your progress did not change\./)).toBeInTheDocument()
    expect(importProgress).toHaveBeenCalledWith('{ broken')
  })
})
