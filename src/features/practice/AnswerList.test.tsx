import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AnswerList } from './AnswerList'

afterEach(cleanup)

describe('AnswerList', () => {
  it('renders a single answer as plain text, with no chip wrapper', () => {
    const { container } = render(<AnswerList answers={['成らない']} />)
    expect(screen.getByText('成らない')).toBeInTheDocument()
    expect(container.querySelector('[data-slot="badge"]')).not.toBeInTheDocument()
  })

  it('breaks multiple answers into separate chips instead of one "X or Y" line', () => {
    const { container } = render(<AnswerList answers={['食べない', 'たべない']} />)
    expect(screen.getByText('食べない')).toBeInTheDocument()
    expect(screen.getByText('たべない')).toBeInTheDocument()
    expect(container.querySelectorAll('[data-slot="badge"]')).toHaveLength(2)
    expect(screen.queryByText('食べない or たべない')).not.toBeInTheDocument()
  })

  it('renders nothing (not "undefined") for an empty answers array, rather than crashing', () => {
    const { container } = render(<AnswerList answers={[]} />)
    const span = container.querySelector('span')
    expect(span).not.toBeNull()
    expect(span).toHaveTextContent('')
  })
})
