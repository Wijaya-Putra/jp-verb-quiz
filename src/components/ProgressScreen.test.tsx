import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import { EMPTY_PROGRESS, recordReview, recordSession, type Progress } from '@/lib/engine'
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
    backToStart: () => {},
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

  it('says that a rejected import did not change the progress', async () => {
    const importProgress = vi.fn(() => 'The file is not valid JSON.')
    renderProgress(EMPTY_PROGRESS, { importProgress })
    const file = new File(['{ broken'], 'backup.json', { type: 'application/json' })
    fireEvent.change(screen.getByLabelText('Progress backup file'), { target: { files: [file] } })

    expect(await screen.findByText(/Import failed: The file is not valid JSON\. Your progress did not change\./)).toBeInTheDocument()
    expect(importProgress).toHaveBeenCalledWith('{ broken')
  })
})
