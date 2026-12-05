import Link from 'next/link'
import { GRAMMAR_PATTERNS, LEVELS } from '@/features/grammar/grammarData'
import { formLabel, GUIDE_FORMS } from '@/features/guide/guideData'

export const metadata = { title: 'Resources · JP-Verb-Quiz', description: 'Read how Japanese works: every Form and every Grammar Pattern.' }

const FORM_CHIPS = ['te-form', 'past', 'potential']
const GRAMMAR_CHIPS = ['te-mo-ii', 'tai', 'node'].map((slug) => GRAMMAR_PATTERNS.find((p) => p.slug === slug)!.pattern)

const CARDS: Array<{ href: string; count: string; title: string; chips: string[]; chipLang?: string; text: string }> = [
  { href: '/forms', count: `${GUIDE_FORMS.length} Forms`, title: 'Forms', chips: FORM_CHIPS.map(formLabel), text: 'How each Form changes a Word, with the rule for each Verb Group.' },
  {
    href: '/grammar',
    count: `${GRAMMAR_PATTERNS.length} Grammar Patterns · ${LEVELS[0]}–${LEVELS.at(-1)}`,
    title: 'Grammar',
    chips: GRAMMAR_CHIPS,
    chipLang: 'ja',
    text: 'Every Grammar Pattern by JLPT Level, with its structure first.',
  },
]

export default function ResourcesPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 p-4 sm:p-6 sm:pt-12">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-4xl font-black">Resources</h1>
        <p className="text-muted-foreground leading-relaxed">Read how Japanese works. Start with the Forms, then the Grammar Patterns that build on them.</p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {CARDS.map(({ href, count, title, chips, chipLang, text }) => (
          <Link
            key={href}
            href={href}
            className="hover:border-primary flex flex-col gap-4 rounded-lg border-2 p-5 shadow-[0_4px_0_var(--color-border)] hover:shadow-[0_4px_0_var(--color-primary)]"
          >
            <span className="text-primary text-sm font-bold uppercase">{count}</span>
            <h2 className="text-2xl font-black">{title}</h2>
            <span className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span key={chip} lang={chipLang} className="bg-muted rounded-sm px-3 py-1.5 font-bold">
                  {chip}
                </span>
              ))}
            </span>
            <span className="text-muted-foreground leading-relaxed">{text}</span>
          </Link>
        ))}
      </div>
    </main>
  )
}
