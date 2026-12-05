import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import GrammarPage from '../../../app/grammar/page'
import GrammarSlugPage, { generateMetadata, generateStaticParams } from '../../../app/grammar/[slug]/page'
import { GRAMMAR_PATTERNS } from './grammarData'

afterEach(cleanup)

const params = (slug: string) => ({ params: Promise.resolve({ slug }) })

describe('/grammar', () => {
  it('lists every Grammar Pattern under its JLPT Level, each level marked (est.)', () => {
    render(<GrammarPage />)
    for (const level of ['N5', 'N4', 'N3', 'N2', 'N1']) expect(screen.getByRole('heading', { name: new RegExp(`JLPT ${level} \\(est\\.\\)`) })).toBeInTheDocument()
    const n5 = screen.getByRole('heading', { name: /JLPT N5/ }).parentElement!
    expect(within(n5).getByRole('link', { name: '〜てもいい' })).toHaveAttribute('href', '/grammar/te-mo-ii')
    expect(screen.getAllByRole('link')).toHaveLength(GRAMMAR_PATTERNS.length)
  })
})

describe('/grammar/[slug]', () => {
  it('shows the structure, meaning, level, Forms, notes, Example Sentences and related patterns', async () => {
    render(await GrammarSlugPage(params('te-mo-ii')))
    expect(screen.getByRole('heading', { level: 1, name: '〜てもいい' })).toBeInTheDocument()
    expect(screen.getByText('JLPT N5 (est.)')).toBeInTheDocument()
    expect(screen.getByText("may; it's okay to")).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Structure' })).toHaveTextContent('VerbVerb-te + もいい')
    expect(screen.getByRole('link', { name: 'Te-form' })).toHaveAttribute('href', '/forms/te-form')
    expect(screen.getByRole('heading', { name: 'Notes' })).toBeInTheDocument()
    const examples = within(screen.getByRole('heading', { name: 'Example Sentences' }).parentElement!)
    expect(examples.getAllByRole('listitem').length).toBeGreaterThanOrEqual(3)
    expect(examples.getAllByRole('link', { name: /^Tatoeba #\d+$/ })[0]).toHaveAttribute('href', expect.stringMatching(/^https:\/\/tatoeba\.org\/sentences\/show\/\d+$/))
    expect(screen.getByRole('link', { name: '〜ても構わない' })).toHaveAttribute('href', '/grammar/te-mo-kamawanai')
  })

  it('marks the pattern in each Example Sentence, and shows the notes as a margin note (issue #78)', async () => {
    render(await GrammarSlugPage(params('te-mo-ii')))
    const examples = within(screen.getByRole('heading', { name: 'Example Sentences' }).parentElement!)
    const marks = examples.getAllByText('てもいい', { selector: 'mark' })
    expect(marks.length).toBeGreaterThanOrEqual(3)
    expect(screen.getByRole('complementary', { name: 'Notes' })).toBeInTheDocument()
  })

  it('marks a sentence written for the site', async () => {
    render(await GrammarSlugPage(params('katawara')))
    const written = screen.getByText((_, el) => el?.tagName === 'P' && el.textContent === '兄は高校で数学を教えるかたわら、小説を書いている。').closest('li')!
    expect(within(written).getByText('Written for this site')).toBeInTheDocument()
  })

  it('knows every page at build time, and gives each its own title', async () => {
    expect(generateStaticParams()).toHaveLength(GRAMMAR_PATTERNS.length)
    expect((await generateMetadata(params('te-mo-ii'))).title).toContain('〜てもいい')
  })
})
