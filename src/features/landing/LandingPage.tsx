import { BookOpen, Library, ListChecks, MessagesSquare, Repeat, Type } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import type { Rules, WordsMap } from '@/engine'
import { buildSampleQuestions } from './sampleQuestions'
import { SampleQuestion } from './SampleQuestion'

// A server component: the Word data stays at build time, and only the samples reach the browser.
const samples = buildSampleQuestions(wordsData as unknown as WordsMap, rulesData as unknown as Rules)

interface Feature {
  icon: ReactNode
  title: string
  text: string
  href?: string
}

const MODES: Feature[] = [
  { icon: <ListChecks />, title: 'Conjugation', text: 'Get a Word and a Form, then type the conjugation. A missed question comes back until you get it right.', href: '/practice' },
  { icon: <Type />, title: 'Meaning Quiz', text: 'See an English meaning and type the Japanese Word.' },
  { icon: <MessagesSquare />, title: 'Scenes', text: 'Short dialogues where you reply in Japanese with the right Form.' },
  { icon: <Repeat />, title: 'Review', text: 'Spaced repetition brings back each Word and Form just before you forget it.' },
]

const REFERENCE: Feature[] = [
  { icon: <BookOpen />, title: 'Guide', text: 'Every Form explained: what it means, when to use it, and the rule for each Verb Group.', href: '/guide' },
  { icon: <Library />, title: 'Dictionary', text: 'Look up any verb or adjective and see all of its Forms.', href: '/dictionary' },
]

const STEPS = [
  'Choose a Preset, or pick the Forms and Words to practise.',
  'Type each answer in romaji or kana. Romaji turns into kana as you type.',
  'See what you missed, and track your progress over time.',
]

function FeatureCard({ icon, title, text, href, comingSoon }: Feature & { comingSoon: boolean }) {
  const card = (
    <Card className="hover:border-primary/50 h-full transition-colors">
      <CardHeader>
        <div className="text-primary flex items-center justify-between [&_svg]:size-6">
          {icon}
          {comingSoon && <Badge variant="secondary">Coming soon</Badge>}
        </div>
        <CardTitle className="pt-2">{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </CardHeader>
    </Card>
  )
  if (!href) return card
  return (
    <Link href={href} className="focus-visible:ring-ring rounded-xl focus-visible:ring-2 focus-visible:outline-none">
      {card}
    </Link>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-6">
      <h2 className="text-center text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export function LandingPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
      <section className="flex flex-col items-center gap-8 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Master Japanese conjugation</h1>
          <p className="text-muted-foreground mx-auto max-w-xl text-lg">
            Drill thousands of verbs and adjectives in every common Form, from the te-form to the causative.
          </p>
        </div>
        <Button size="lg" asChild>
          <Link href="/practice">Start practising</Link>
        </Button>
        <SampleQuestion samples={samples} />
      </section>

      <Section title="Ways to practise">
        <div className="grid gap-4 sm:grid-cols-2">
          {MODES.map((mode) => (
            <FeatureCard key={mode.title} {...mode} comingSoon={!mode.href} />
          ))}
        </div>
      </Section>

      <Section title="Look it up">
        <div className="grid gap-4 sm:grid-cols-2">
          {REFERENCE.map((item) => (
            <FeatureCard key={item.title} {...item} comingSoon />
          ))}
        </div>
      </Section>

      <Section title="How it works">
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step}>
              <Card className="h-full">
                <CardContent className="space-y-3">
                  <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full font-semibold">{i + 1}</span>
                  <p>{step}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
    </main>
  )
}
