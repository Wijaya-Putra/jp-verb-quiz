import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ModePicker } from './ModePicker'

afterEach(cleanup)

const props = { meaning: false, onMeaning: () => {}, onScenes: () => {}, dueCount: 0, nextDue: null, onReview: () => {} }

describe('ModePicker', () => {
  it('shows every mode; Conjugation is selected', () => {
    render(<ModePicker {...props} />)
    expect(screen.getByRole('button', { name: 'Conjugation' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Meaning Quiz' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'Review No Reviews yet' })).toBeDisabled()
    expect(screen.queryByText('Coming soon')).toBeNull()
  })

  it('explains each of the four modes in one line (issue #73)', () => {
    render(<ModePicker {...props} />)
    for (const name of ['Conjugation', 'Meaning Quiz', 'Scenes']) expect(screen.getByRole('button', { name })).toHaveAccessibleDescription(/\w/)
    expect(screen.getByRole('button', { name: /^Review/ })).toHaveAccessibleDescription(/\w/)
  })

  it('opens the Scenes', () => {
    const onScenes = vi.fn()
    render(<ModePicker {...props} onScenes={onScenes} />)
    fireEvent.click(screen.getByRole('button', { name: 'Scenes' }))
    expect(onScenes).toHaveBeenCalledOnce()
  })

  it('selects the Meaning Quiz, and Conjugation again', () => {
    const onMeaning = vi.fn()
    const { rerender } = render(<ModePicker {...props} onMeaning={onMeaning} />)
    fireEvent.click(screen.getByRole('button', { name: 'Meaning Quiz' }))
    expect(onMeaning).toHaveBeenLastCalledWith(true)

    rerender(<ModePicker {...props} meaning onMeaning={onMeaning} />)
    expect(screen.getByRole('button', { name: 'Meaning Quiz' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Conjugation' })).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(screen.getByRole('button', { name: 'Conjugation' }))
    expect(onMeaning).toHaveBeenLastCalledWith(false)
  })

  it('shows the number of due Reviews and starts the Review mode', () => {
    const onReview = vi.fn()
    render(<ModePicker {...props} dueCount={3} onReview={onReview} />)
    fireEvent.click(screen.getByRole('button', { name: 'Review 3 due' }))
    expect(onReview).toHaveBeenCalledOnce()
  })

  it('with no due Reviews, says when the next Review is due', () => {
    render(<ModePicker {...props} nextDue="2026-12-02T09:00:00.000Z" />)
    const button = screen.getByRole('button', { name: /^Review Next: / })
    expect(button).toBeDisabled()
    expect(button).toHaveTextContent('2026')
  })
})
