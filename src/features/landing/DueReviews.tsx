'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { loadProgress, reviewSchedule } from '@/engine'

/** The first thing a returning learner sees: the due Reviews and one tap to start them. Nothing when none are due. Render it inside ClientOnly: it reads localStorage. */
export function DueReviews() {
  // shortcut: counts Reviews of every Word, also one that left the data; the Review mode skips those. Pass isKnown if the two counts must match.
  const [due] = useState(() => reviewSchedule(loadProgress()).due.length)
  if (due === 0) return null
  return (
    <section aria-label="Due Reviews" className="flex flex-wrap items-center justify-between gap-3 border-y py-4">
      <p className="font-semibold">{due === 1 ? '1 Review is due.' : `${due} Reviews are due.`}</p>
      <Button asChild>
        <Link href="/practice?mode=review">Continue</Link>
      </Button>
    </section>
  )
}
