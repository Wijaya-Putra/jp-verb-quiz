import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { reviewKey, toBackup } from '@/engine'
import { ALL_WORDS } from '@/features/dictionary/data'
import { GRAMMAR_PATTERNS } from '@/features/grammar/grammarData'
import { GUIDE_FORMS } from '@/features/guide/guideData'
import { SCENES } from '@/features/scenes/data'
import { LandingPage } from './LandingPage'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('LandingPage (issue #77)', () => {
  it('shows the real counts of Words, Forms, Grammar Patterns and Scenes, and the JLPT Levels', () => {
    render(<LandingPage />)
    const counts = within(screen.getByRole('region', { name: 'What the site contains' }))
    const value = (term: string) => counts.getByText(term).nextElementSibling?.textContent
    expect(value('Words')).toBe(Object.keys(ALL_WORDS).length.toLocaleString('en'))
    expect(value('Forms')).toBe(String(GUIDE_FORMS.length))
    expect(value('Grammar Patterns')).toBe(String(GRAMMAR_PATTERNS.length))
    expect(value('Scenes')).toBe(String(SCENES.length))
    expect(value('JLPT Levels')).toBe('N5–N1')
  })

  it('starts practising from one button, explains the three steps and links the four modes', () => {
    render(<LandingPage />)
    expect(screen.getByRole('link', { name: 'Start practising' })).toHaveAttribute('href', '/practice')
    expect(within(screen.getByRole('region', { name: 'How to learn' })).getAllByRole('listitem')).toHaveLength(3)
    const modes = within(screen.getByRole('region', { name: 'Ways to practise' }))
    expect(modes.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/practice', '/practice?mode=meaning', '/practice?mode=scenes', '/practice?mode=review'])
  })

  it('shows the due Reviews with Continue only when Reviews are due', async () => {
    render(<LandingPage />)
    expect(screen.queryByRole('link', { name: 'Continue' })).not.toBeInTheDocument()
    cleanup()

    const due = { correct: 0, wrong: 1, interval: 0, due: '2020-01-01T00:00:00.000Z' }
    localStorage.setItem('conjugationDrillProgress', toBackup({ reviews: { [reviewKey('食べる', 'past')]: due, [reviewKey('飲む', 'negative')]: due }, sessions: [] }))
    render(<LandingPage />)
    expect(await screen.findByRole('link', { name: 'Continue' })).toHaveAttribute('href', '/practice?mode=review')
    expect(screen.getByText('2 Reviews are due.')).toBeInTheDocument()
  })
})
