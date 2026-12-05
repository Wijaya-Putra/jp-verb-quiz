import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import ParticleSlugPage, { generateMetadata, generateStaticParams } from '../../../app/particles/[slug]/page'
import ParticlesPage from '../../../app/particles/page'
import GrammarSlugPage from '../../../app/grammar/[slug]/page'
import { PARTICLES } from './particleData'

afterEach(cleanup)

const params = (slug: string) => ({ params: Promise.resolve({ slug }) })

describe('/particles (issue #97)', () => {
  it('shows one tile for each Particle with its gloss, sorted by JLPT Level', () => {
    render(<ParticlesPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Particles' })).toBeInTheDocument()
    const tiles = within(screen.getByRole('list', { name: 'Particles' })).getAllByRole('link')
    expect(tiles.map((a) => a.getAttribute('href'))).toEqual(PARTICLES.map((p) => `/particles/${p.slug}`))
    expect(tiles[0]).toHaveAccessibleName('は: marks the topic, what the sentence is about')
  })
})

describe('/particles/[slug] (issue #97)', () => {
  it('shows the Particle, then each use with its structure blocks and Example Sentences, the Particle marked', async () => {
    render(await ParticleSlugPage(params('ni')))
    expect(screen.getByRole('heading', { level: 1, name: 'The particle に' })).toBeInTheDocument()
    const ni = PARTICLES.find((p) => p.slug === 'ni')!
    const uses = screen.getAllByRole('region', { name: /^\d+ · / })
    expect(uses).toHaveLength(ni.uses.length)
    const first = within(uses[0])
    expect(first.getByRole('heading', { name: `1 · ${ni.uses[0].title}` })).toBeInTheDocument()
    expect(first.getByRole('group', { name: 'Structure' })).toHaveTextContent('Particle に')
    // The に block does not link to the page it is on.
    expect(within(first.getByRole('group', { name: 'Structure' })).queryByRole('link', { name: 'に' })).toBeNull()
    expect(first.getAllByRole('listitem').length).toBeGreaterThanOrEqual(3)
    expect(first.getAllByText('に', { selector: 'mark' }).length).toBeGreaterThanOrEqual(3)
  })

  it('shows the reading of each Example Sentence in kana and romaji', async () => {
    render(await ParticleSlugPage(params('wa')))
    const first = within(screen.getAllByRole('region', { name: /^\d+ · / })[0])
    const sentence = PARTICLES[0].uses[0].examples[0]
    expect(first.getByText(sentence.kana!)).toHaveAttribute('lang', 'ja')
    expect(first.getByText(sentence.romaji!)).toBeInTheDocument()
  })

  it('shows a choice of Particles as one particle block, each Particle linked', async () => {
    render(await ParticleSlugPage(params('wa')))
    const structure = within(screen.getAllByRole('region', { name: /^\d+ · / })[2]).getByRole('group', { name: 'Structure' })
    expect(structure).toHaveTextContent('Particle に / で / と / から')
    expect(within(structure).getByRole('link', { name: 'に' })).toHaveAttribute('href', '/particles/ni')
  })

  it('links to the Grammar Patterns that use the Particle', async () => {
    render(await ParticleSlugPage(params('o')))
    const patterns = within(screen.getByRole('region', { name: 'Grammar Patterns with を' }))
    expect(patterns.getAllByRole('link').length).toBeGreaterThan(0)
  })

  it('knows every page at build time, and gives each its own title', async () => {
    expect(generateStaticParams()).toEqual(PARTICLES.map(({ slug }) => ({ slug })))
    expect((await generateMetadata(params('ni'))).title).toContain('に')
  })
})

describe('a particle block on a Grammar Pattern page (issue #97)', () => {
  it('links to the Particle page', async () => {
    render(await GrammarSlugPage(params('ku-suru-ni-suru')))
    expect(within(screen.getByRole('list', { name: 'Structure' })).getAllByRole('link', { name: 'に' })[0]).toHaveAttribute('href', '/particles/ni')
  })
})
