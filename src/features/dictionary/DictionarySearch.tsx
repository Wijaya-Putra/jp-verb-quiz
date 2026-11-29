'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import { MAX_RESULTS, searchWords, type SearchEntry } from './search'

const INDEX_URL = '/dictionary/search-index.json'

/** The /dictionary search. The index of every Word (a few MB) loads only when the learner starts to use the search box. */
export function DictionarySearch() {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState<SearchEntry[] | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  function loadIndex() {
    if (index || status === 'loading') return
    setStatus('loading')
    fetch(INDEX_URL)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((entries: SearchEntry[]) => {
        setIndex(entries)
        setStatus('idle')
      })
      .catch(() => setStatus('error'))
  }

  const results = useMemo(() => (index ? searchWords(index, query) : []), [index, query])

  return (
    <div className="space-y-4">
      <Input
        type="search"
        aria-label="Search the Dictionary"
        placeholder="食べる, たべる, taberu or eat"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-12 text-lg md:text-lg"
        value={query}
        onFocus={loadIndex}
        onChange={(e) => {
          setQuery(e.target.value)
          loadIndex()
        }}
      />
      <div aria-live="polite" className="text-muted-foreground text-sm">
        {status === 'loading' && 'Loading the search index…'}
        {status === 'error' && (
          <>
            The search index did not load.{' '}
            <button type="button" className="underline underline-offset-4" onClick={loadIndex}>
              Try again
            </button>
          </>
        )}
        {index && query.trim() && `${results.length === MAX_RESULTS ? `${MAX_RESULTS}+` : results.length} results`}
      </div>
      <ul aria-label="Search results" className="divide-y rounded-lg border empty:hidden">
        {results.map((entry) => (
          <li key={entry.k}>
            <Link href={`/dictionary/${encodeURIComponent(entry.k)}`} className="hover:bg-muted focus-visible:bg-muted flex flex-wrap items-baseline gap-x-3 p-3 outline-none">
              <span className="jp-text text-lg" lang="ja">
                {entry.w}
              </span>
              <span className="jp-text text-muted-foreground" lang="ja">
                {entry.r}
              </span>
              <span className="text-sm">{entry.m}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
