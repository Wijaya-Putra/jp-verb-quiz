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
    expect(screen.getByText('Passed')).toBeInTheDocument()
    expect(screen.getByText('カレーを食べます。')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('何を飲みますか。')).toBeInTheDocument()
    reply('水を飲みました') // the wrong Form
    expect(screen.getByText('Not quite')).toBeInTheDocument()
    expect(screen.getByText('水を飲みます。')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    reply('ケーキがたべたいです')
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Scene complete: 2 of 3 replies passed.')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Back to Scenes' }))
    fireEvent.click(screen.getByRole('button', { name: 'Back to Practice' }))
    expect(backToStart).toHaveBeenCalledOnce()
  })
})
