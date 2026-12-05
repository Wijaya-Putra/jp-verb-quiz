import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { reviewKey, toBackup } from '@/engine'
import { ALL_WORDS } from '@/features/dictionary/data'
import { GRAMMAR_PATTERNS } from '@/features/grammar/grammarData'
import { GUIDE_FORMS } from '@/features/guide/guideData'
import { PARTICLES } from '@/features/particles/particleData'
import { SCENES } from '@/features/scenes/data'
import { LandingPage } from './LandingPage'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('LandingPage (issue #99)', () => {
  it('has one h1, the two hero buttons and the sample question', () => {
    render(<LandingPage />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    const start = screen.getAllByRole('link', { name: 'Start practising' })
    expect(start.map((a) => a.getAttribute('href'))).toEqual(['/practice', '/practice'])
    expect(screen.getByRole('link', { name: 'Browse resources' })).toHaveAttribute('href', '/resources')
    expect(screen.getByLabelText('Your answer')).toBeInTheDocument()
  })

  it('links Resources and the Dictionary, and has no "How to learn" or "Ways to practise"', () => {
    render(<LandingPage />)
    const refs = within(screen.getByRole('region', { name: 'Stuck on a rule? Look it up.' }))
    expect(refs.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/resources', '/dictionary'])
    expect(screen.queryByText('How to learn')).not.toBeInTheDocument()
    expect(screen.queryByText('Ways to practise')).not.toBeInTheDocument()
  })

  it('shows the real counts of Words, Forms, Grammar Patterns, Particles and Scenes, and the JLPT Levels', () => {
    render(<LandingPage />)
    const counts = within(screen.getByRole('region', { name: 'What the site contains' }))
    const value = (term: string) => counts.getByText(term).nextElementSibling?.textContent
    expect(value('Words')).toBe(Object.keys(ALL_WORDS).length.toLocaleString('en'))
    expect(value('Forms')).toBe(String(GUIDE_FORMS.length))
    expect(value('Grammar Patterns')).toBe(String(GRAMMAR_PATTERNS.length))
    expect(value('Particles')).toBe(String(PARTICLES.length))
    expect(value('Scenes')).toBe(String(SCENES.length))
    expect(value('JLPT Levels')).toBe('N5–N1')
  })

  it('shows no due-Reviews box, even when Reviews are due', () => {
    const due = { correct: 0, wrong: 1, interval: 0, due: '2020-01-01T00:00:00.000Z' }
    localStorage.setItem('conjugationDrillProgress', toBackup({ reviews: { [reviewKey('食べる', 'past')]: due }, sessions: [] }))
    render(<LandingPage />)
    expect(screen.queryByRole('link', { name: 'Continue' })).not.toBeInTheDocument()
    expect(screen.queryByText(/^\d+ Reviews? (is|are) due\.$/)).not.toBeInTheDocument()
  })
})
