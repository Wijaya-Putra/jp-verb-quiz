import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { FormPage } from './FormPage'
import { formGuide } from './guideData'

afterEach(cleanup)

describe('Guide page of one Form', () => {
  it('shows the prose, the rule for each Verb Group, the exceptions, and links each example Word to its Dictionary page', () => {
    render(<FormPage guide={formGuide('te-form')!}>{<p>Prose here</p>}</FormPage>)
    expect(screen.getByRole('heading', { level: 1, name: 'Te-form' })).toBeInTheDocument()
    expect(screen.getByText('Prose here')).toBeInTheDocument()

    const rules = screen.getByRole('table', { name: 'Rules' })
    expect(within(rules).getByText('〜く → 〜いて')).toBeInTheDocument()
    const exceptions = screen.getByRole('table', { name: 'Exceptions' })
    const iku = within(exceptions).getByText('行く → 行って').closest('tr')!
    expect(within(iku).getByRole('link', { name: /行く/ })).toHaveAttribute('href', '/dictionary/' + encodeURIComponent('行く'))
  })

  it('links to the Form that it builds on and the Forms that build on it', () => {
    render(<FormPage guide={formGuide('past negative')!}>{null}</FormPage>)
    expect(screen.getByRole('link', { name: 'Negative' })).toHaveAttribute('href', '/guide/negative')
    expect(screen.getByRole('link', { name: 'Polite past negative' })).toHaveAttribute('href', '/guide/polite-past-negative')
  })
})
