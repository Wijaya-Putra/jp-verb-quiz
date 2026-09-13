import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Progress } from './progress'

afterEach(cleanup)

describe('Progress', () => {
  it('exposes the current value to assistive tech via aria-valuenow, not just the visual fill', () => {
    render(<Progress value={30} />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '30')
    expect(bar).not.toHaveAttribute('data-state', 'indeterminate')
  })

  it('reports "complete" once value reaches the max, so screen readers hear completion, not perpetual loading', () => {
    render(<Progress value={100} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-state', 'complete')
  })
})
