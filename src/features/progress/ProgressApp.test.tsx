import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { EMPTY_PROGRESS, recordReview, saveProgress } from '@/engine'
import { ProgressApp } from './ProgressApp'

const push = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))

describe('ProgressApp', () => {
  beforeEach(() => {
    localStorage.clear()
    push.mockClear()
  })

  it('"Drill my weak words" saves the new quiz and opens /practice', () => {
    let progress = EMPTY_PROGRESS
    for (let i = 0; i < 3; i++) progress = recordReview(progress, '食べる', 'past', false)
    saveProgress(progress)

    render(<ProgressApp />)
    expect(push).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Drill my weak words' }))

    expect(push).toHaveBeenCalledWith('/practice')
    expect(localStorage.getItem('conjugationDrillSession')).toContain('食べる')
  })

  it('does not leave the page when an unfinished quiz is restored', () => {
    localStorage.setItem('conjugationDrillSession', 'not json')
    render(<ProgressApp />)
    expect(push).not.toHaveBeenCalled()
  })
})
