import Link from 'next/link'
import { LEVELS, patternsOfLevel } from '@/features/grammar/grammarData'

export const metadata = { title: 'Grammar · JP-Verb-Quiz', description: 'Grammar Patterns for JLPT N5 to N1: structure, meaning, Forms and Example Sentences.' }

export default function GrammarPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-semibold">Grammar</h1>
        <p className="text-muted-foreground">
          Grammar Patterns for JLPT N5 to N1. No official list exists since 2010, so each JLPT Level is an estimate.
        </p>
      </header>
      {LEVELS.map((level) => {
        const patterns = patternsOfLevel(level)
        return (
          <section key={level} aria-labelledby={level} className="space-y-2">
            <h2 id={level} className="text-xl font-semibold">
              JLPT {level} (est.) <span className="text-muted-foreground text-sm font-normal">{patterns.length} patterns</span>
            </h2>
            <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {patterns.map((p) => (
                <li key={p.slug}>
                  <Link href={`/grammar/${p.slug}`} className="jp-text underline underline-offset-4" lang="ja">
                    {p.pattern}
                  </Link>{' '}
                  <span className="text-muted-foreground text-sm">{p.meaning}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}
