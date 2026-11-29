import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SampleQuestion } from './SampleQuestion'

afterEach(cleanup)

const samples = [
  { word: '食べる', reading: 'たべる', meaning: 'to eat', form: 'past', answers: ['食べた', 'たべた'] },
  { word: '飲む', reading: 'のむ', meaning: 'to drink', form: 'negative', answers: ['飲まない', 'のまない'] },
]

/** Types one character at a time, as a learner does, so that romaji converts as it is typed. */
function answer(text: string) {
  const input = screen.getByLabelText<HTMLInputElement>('Your answer')
  for (const char of text) fireEvent.change(input, { target: { value: input.value + char } })
  fireEvent.click(screen.getByRole('button', { name: 'Check' }))
}

describe('SampleQuestion', () => {
  it('accepts romaji that converts to a kana answer, then moves to the next sample', () => {
    render(<SampleQuestion samples={samples} />)
    answer('tabeta')
    expect(screen.getByText('Correct!')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('飲む')).toBeInTheDocument()
  })

  it('shows the answer after a wrong reply', () => {
    render(<SampleQuestion samples={samples} />)
    answer('たべる')
    expect(screen.getByText(/The answer is 食べた/)).toBeInTheDocument()
  })
})
