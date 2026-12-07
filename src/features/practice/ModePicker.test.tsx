import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ModePicker } from './ModePicker'

afterEach(cleanup)

const props = { meaning: false, onMeaning: () => {} }

describe('ModePicker', () => {
  it('shows only Conjugation and the Meaning Quiz; Conjugation is selected (issue #115)', () => {
    render(<ModePicker {...props} />)
    expect(screen.getAllByRole('button').map((b) => b.firstChild?.textContent)).toEqual(['Conjugation', 'Meaning Quiz'])
    expect(screen.getByRole('button', { name: 'Conjugation' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Meaning Quiz' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('explains each mode in one line (issue #73)', () => {
    render(<ModePicker {...props} />)
    for (const name of ['Conjugation', 'Meaning Quiz']) expect(screen.getByRole('button', { name })).toHaveAccessibleDescription(/\w/)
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
})
