import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import DictionaryWordPage, { generateMetadata, generateStaticParams } from '../../../app/dictionary/[word]/page'
import { ALL_WORDS, PRERENDERED_KEYS } from './data'

afterEach(cleanup)

const params = (word: string) => ({ params: Promise.resolve({ word }) })

describe('/dictionary/[word]', () => {
  it('shows the spelling, reading, every meaning, Verb Group, JLPT Level and a table of every Form', async () => {
    render(await DictionaryWordPage(params('食べる')))
    expect(screen.getByRole('heading', { level: 1, name: '食べる' })).toBeInTheDocument()
    expect(within(screen.getByRole('banner')).getByText('たべる')).toBeInTheDocument()
    const meanings = within(screen.getByRole('heading', { name: 'Meanings' }).parentElement!).getAllByRole('listitem')
    expect(meanings.map((li) => li.textContent)).toContain('to eat')
    expect(meanings.length).toBeGreaterThan(1)
    expect(screen.getByText('ichidan verb')).toBeInTheDocument()
    expect(screen.getByText('JLPT N5 (est.)')).toBeInTheDocument()
    const plain = within(screen.getByRole('region', { name: 'Plain and polite' }))
    expect(plain.getByRole('rowheader', { name: 'Polite past' }).closest('tr')).toHaveTextContent('食べませんでした')
    expect(plain.getByRole('link', { name: 'Past negative: did not ~' })).toHaveAttribute('href', '/guide/past-negative')
    expect(screen.getByRole('region', { name: 'Connective and other' })).toHaveTextContent('食べて')
    expect(screen.getByRole('heading', { name: 'Example Sentences' })).toBeInTheDocument()
  })

  it('says "No level" for a Word with no JLPT Level, and links "Practise this Word" to a quiz with only this Word', async () => {
    render(await DictionaryWordPage(params(encodeURIComponent('明白だ'))))
    expect(screen.getByText('No level')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Practise this Word' })).toHaveAttribute('href', '/practice?word=' + encodeURIComponent('明白だ'))
  })

  it('gives each Word its own title and meta description', async () => {
    const taberu = await generateMetadata(params('食べる'))
    const kaku = await generateMetadata(params('書く'))
    expect(taberu.title).toContain('食べる')
    expect(taberu.description).toContain('to eat')
    expect(kaku.title).not.toBe(taberu.title)
    expect(kaku.description).not.toBe(taberu.description)
  })

  it('prerenders the curated and Common Words only; the other Words render on demand', () => {
    const keys = generateStaticParams().map((p) => p.word)
    expect(keys).toContain('食べる')
    expect(keys).toContain('明白だ')
    expect(keys).not.toContain('あどけない') // an uncommon Word
    expect(keys.length).toBe(PRERENDERED_KEYS.length)
    expect(ALL_WORDS['あどけない']).toBeDefined()
  })
})
