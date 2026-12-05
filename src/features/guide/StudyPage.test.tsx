import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import StudyPage from '../../../app/study/page'

afterEach(cleanup)

describe('/study (issue #71)', () => {
  it('shows Forms first and Grammar Patterns second, with links to the Guide and Grammar pages', () => {
    render(<StudyPage />)
    const parts = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(parts).toEqual(['Forms', 'Grammar Patterns'])

    const forms = within(screen.getByRole('region', { name: 'Forms' }))
    expect(forms.getByRole('heading', { name: 'Potential' })).toBeInTheDocument()
    expect(forms.getByRole('link', { name: 'Te-form' })).toHaveAttribute('href', '/forms/te-form')

    const grammar = within(screen.getByRole('region', { name: 'Grammar Patterns' }))
    expect(grammar.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['JLPT N5 (est.)', 'JLPT N4 (est.)', 'JLPT N3 (est.)', 'JLPT N2 (est.)', 'JLPT N1 (est.)'])
    expect(grammar.getByRole('link', { name: '〜てもいい' })).toHaveAttribute('href', '/grammar/te-mo-ii')
  })
})
