import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ModeScreen } from './ModeScreen'

afterEach(cleanup)

describe('ModeScreen', () => {
  it('shows one card per mode, and Conjugation starts the conjugation setup', () => {
    const onChoose = vi.fn()
    render(<ModeScreen onChoose={onChoose} />)

    for (const mode of ['Conjugation', 'Meaning Quiz', 'Scenes', 'Review']) {
      expect(screen.getByRole('heading', { name: new RegExp('^' + mode) })).toBeInTheDocument()
    }
    fireEvent.click(screen.getByRole('button', { name: 'Start Conjugation' }))
    expect(onChoose).toHaveBeenCalledWith('conjugation')
  })

  it('shows "Coming soon" for a mode that does not exist yet, and its button does nothing', () => {
    render(<ModeScreen onChoose={vi.fn()} />)
    expect(screen.getAllByText('Coming soon')).toHaveLength(3)
    screen.getAllByRole('button', { name: 'Coming soon' }).forEach((button) => expect(button).toBeDisabled())
  })
})
