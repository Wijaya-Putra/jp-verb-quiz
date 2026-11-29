import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PRERENDERED_KEYS } from '@/features/dictionary/data'
import { WordPage } from '@/features/dictionary/WordPage'
import { wordMetadata, wordPageProps } from '@/features/dictionary/wordPageData'

// ISR (ADR 0004): the build prerenders the curated and Common Words; any other Word renders on its first visit and stays cached.
export const dynamicParams = true
export const revalidate = false

type Params = Promise<{ word: string }>

export function generateStaticParams() {
  return PRERENDERED_KEYS.map((word) => ({ word }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return wordMetadata((await params).word)
}

export default async function DictionaryWordPage({ params }: { params: Params }) {
  const props = wordPageProps((await params).word)
  if (!props) notFound()
  return <WordPage {...props} />
}
