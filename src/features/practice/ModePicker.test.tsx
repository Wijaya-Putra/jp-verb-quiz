import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ModePicker } from './ModePicker'

afterEach(cleanup)

describe('ModePicker', () => {
  it('shows every mode; Conjugation is selected, and a mode that does not exist yet shows "Coming soon"', () => {
    render(<ModePicker />)
    expect(screen.getByRole('button', { name: 'Conjugation' })).toHaveAttribute('aria-pressed', 'true')
    for (const mode of ['Meaning Quiz', 'Scenes', 'Review']) {
      expect(screen.getByRole('button', { name: `${mode} Coming soon` })).toBeDisabled()
    }
  })
})
