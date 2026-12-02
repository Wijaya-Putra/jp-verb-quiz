import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { ScenesScreen } from './ScenesScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function reply(text: string) {
  fireEvent.input(screen.getByRole('textbox', { name: 'Your reply' }), { target: { value: text } })
  fireEvent.click(screen.getByRole('button', { name: 'Reply' }))
}

describe('ScenesScreen (issue #29)', () => {
  it('plays a Scene: each reply passes or fails, and the model reply shows after each turn', () => {
    const backToStart = vi.fn()
    render(<ScenesScreen {...({ backToStart } as unknown as Engine)} />)

    fireEvent.click(screen.getByRole('button', { name: /At a restaurant/ }))
    expect(screen.getByText('お昼は何を食べますか。')).toBeInTheDocument()

    reply('すしを食べます')
    expect(screen.getByRole('img', { name: 'Correct' })).toBeInTheDocument()
    expect(screen.getByText('カレーを食べます。')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('何を飲みますか。')).toBeInTheDocument()
    reply('水を飲みました') // the wrong Form
    expect(screen.getByRole('img', { name: 'Not quite' })).toBeInTheDocument()
    expect(screen.getByText('水を飲みます。')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    reply('ケーキがたべたいです')
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Scene complete: 2 of 3 replies passed.')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Back to Scenes' }))
    fireEvent.click(screen.getByRole('button', { name: 'Back to Practice' }))
    expect(backToStart).toHaveBeenCalledOnce()
  })

  it('shows the Scene as a dialogue: the speaker on the left of each turn, your reply, and the red-pen mark (issue #74)', () => {
    render(<ScenesScreen {...({ backToStart: vi.fn() } as unknown as Engine)} />)
    fireEvent.click(screen.getByRole('button', { name: /At a restaurant/ }))
    expect(screen.getByText('A')).toBeInTheDocument()

    reply('すしを食べます')
    expect(screen.getByText('You')).toBeInTheDocument()
    expect(screen.getByText('すしを食べます')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))

    // the dialogue so far stays on the page
    expect(screen.getByText('お昼は何を食べますか。')).toBeInTheDocument()
    expect(screen.getAllByText('A')).toHaveLength(2)
  })
})
