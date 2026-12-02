import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DictionarySearch } from './DictionarySearch'
import type { SearchEntry } from './search'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const INDEX: SearchEntry[] = [{ k: '食べる', w: '食べる', r: 'たべる', m: 'to eat', c: true, g: 'ichidan' }]

describe('DictionarySearch (issue #76)', () => {
  it('shows each result on one line with the Word, reading, meaning and Verb Group label', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(INDEX))))
    render(<DictionarySearch />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search the Dictionary' }), { target: { value: 'taberu' } })

    const link = await screen.findByRole('link', { name: /食べる/ })
    expect(link).toHaveAttribute('href', '/dictionary/' + encodeURIComponent('食べる'))
    const line = within(link)
    expect(line.getByText('たべる')).toBeInTheDocument()
    expect(line.getByText('to eat')).toBeInTheDocument()
    expect(line.getByText('ichidan verb')).toBeInTheDocument()
  })
})
