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
    expect(screen.getByRole('img', { name: 'Correct' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('飲む')).toBeInTheDocument()
  })

  it('marks a wrong reply with the red-pen mark and writes the answer beside it (issue #77)', () => {
    render(<SampleQuestion samples={samples} />)
    answer('たべる')
    expect(screen.getByRole('img', { name: 'Not quite' })).toBeInTheDocument()
    expect(screen.getByText('食べた')).toBeInTheDocument()
  })
})
