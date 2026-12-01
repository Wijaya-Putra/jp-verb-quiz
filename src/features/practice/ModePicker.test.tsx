import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ModePicker } from './ModePicker'

afterEach(cleanup)

describe('ModePicker', () => {
  it('shows every mode; Conjugation is selected, and a mode that does not exist yet shows "Coming soon"', () => {
    render(<ModePicker dueCount={0} nextDue={null} onReview={() => {}} />)
    expect(screen.getByRole('button', { name: 'Conjugation' })).toHaveAttribute('aria-pressed', 'true')
    for (const mode of ['Meaning Quiz', 'Scenes']) {
      expect(screen.getByRole('button', { name: `${mode} Coming soon` })).toBeDisabled()
    }
    expect(screen.getByRole('button', { name: 'Review No Reviews yet' })).toBeDisabled()
  })

  it('shows the number of due Reviews and starts the Review mode', () => {
    const onReview = vi.fn()
    render(<ModePicker dueCount={3} nextDue={null} onReview={onReview} />)
    fireEvent.click(screen.getByRole('button', { name: 'Review 3 due' }))
    expect(onReview).toHaveBeenCalledOnce()
  })

  it('with no due Reviews, says when the next Review is due', () => {
    render(<ModePicker dueCount={0} nextDue="2026-12-02T09:00:00.000Z" onReview={() => {}} />)
    const button = screen.getByRole('button', { name: /^Review Next: / })
    expect(button).toBeDisabled()
    expect(button).toHaveTextContent('2026')
  })
})
