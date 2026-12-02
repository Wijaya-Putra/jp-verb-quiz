import Link from 'next/link'
import type { ReactNode } from 'react'
import { ClientOnly } from '@/components/layout/ClientOnly'
import { Button } from '@/components/ui/button'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import type { Rules, WordsMap } from '@/engine'
import { ALL_WORDS } from '@/features/dictionary/data'
import { GRAMMAR_PATTERNS, LEVELS } from '@/features/grammar/grammarData'
import { GUIDE_FORMS } from '@/features/guide/guideData'
import { SCENES } from '@/features/scenes/data'
import { DueReviews } from './DueReviews'
import { buildSampleQuestions } from './sampleQuestions'
import { SampleQuestion } from './SampleQuestion'

// A server component: the data stays at build time, and only the samples and the counts reach the browser.
const samples = buildSampleQuestions(wordsData as unknown as WordsMap, rulesData as unknown as Rules)

const COUNTS: Array<[value: string, term: string]> = [
  [Object.keys(ALL_WORDS).length.toLocaleString('en'), 'Words'],
  [String(GUIDE_FORMS.length), 'Forms'],
  [String(GRAMMAR_PATTERNS.length), 'Grammar Patterns'],
  [String(SCENES.length), 'Scenes'],
  [`${LEVELS[0]}–${LEVELS.at(-1)}`, 'JLPT Levels'],
]

const STEPS: ReactNode[] = [
  <>
    <Link href="/study" className="font-semibold underline underline-offset-4">
      Study a Form
    </Link>
    : read what it means and the rule for each Verb Group.
  </>,
  <>
    <Link href="/practice" className="font-semibold underline underline-offset-4">
      Practise it
    </Link>
    : type the Form for real Words until you get it right.
  </>,
  <>
    <span className="font-semibold">Review it when it is due</span>: each Word and Form comes back just before you forget it.
  </>,
]

const MODES = [
  { title: 'Conjugation', text: 'Get a Word and a Form, then type the conjugation.', href: '/practice' },
  { title: 'Meaning Quiz', text: 'Read an English meaning and type the Japanese Word.', href: '/practice?mode=meaning' },
  { title: 'Scenes', text: 'Reply in Japanese to the turns of a short dialogue.', href: '/practice?mode=scenes' },
  { title: 'Review', text: 'Practise the Words and Forms that are due again.', href: '/practice?mode=review' },
]

export function LandingPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      <ClientOnly>
        <DueReviews />
      </ClientOnly>

      <h1 className="text-3xl font-semibold sm:text-4xl">Practise the Forms of Japanese verbs and adjectives, and learn the rule behind each one.</h1>

      <section aria-label="Try a question" className="space-y-6">
        <SampleQuestion samples={samples} />
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/practice">Start practising</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="how" className="space-y-3">
        <h2 id="how" className="text-xl font-semibold">
          How to learn
        </h2>
        <ol className="list-decimal space-y-2 pl-6">
          {STEPS.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="contains" className="space-y-3">
        <h2 id="contains" className="text-xl font-semibold">
          What the site contains
        </h2>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {COUNTS.map(([value, term]) => (
            <div key={term} className="flex flex-col-reverse">
              <dt className="text-muted-foreground text-sm">{term}</dt>
              <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="modes" className="space-y-3">
        <h2 id="modes" className="text-xl font-semibold">
          Ways to practise
        </h2>
        <ul className="space-y-2">
          {MODES.map(({ title, text, href }) => (
            <li key={title}>
              <Link href={href} className="font-semibold underline underline-offset-4">
                {title}
              </Link>
              <span className="text-muted-foreground">: {text}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
