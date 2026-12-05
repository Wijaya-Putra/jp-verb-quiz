import Link from 'next/link'
import { PARTICLES } from '@/features/particles/particleData'

export const metadata = { title: 'Particles · JP-Verb-Quiz', description: 'The small words that tell each part of a Japanese sentence its job.' }

export default function ParticlesPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/resources" className="hover:text-foreground underline underline-offset-4">
          Resources
        </Link>
      </nav>
      <header className="space-y-1">
        <h1 className="text-3xl font-black">Particles</h1>
        <p className="text-muted-foreground">The small words that tell each part of a sentence its job, sorted by JLPT Level.</p>
      </header>
      <ul aria-label="Particles" className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
        {PARTICLES.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/particles/${p.slug}`}
              aria-label={`${p.particle}: ${p.gloss}`}
              className="bg-primary text-primary-foreground flex h-full flex-col gap-1 rounded-lg p-4 shadow-[0_4px_0_var(--color-blue-ink-edge)] hover:opacity-90"
            >
              <span lang="ja" className="text-4xl font-black">
                {p.particle}
              </span>
              <span className="text-sm font-bold">
                {p.romaji} · {p.level}
              </span>
              <span className="text-sm opacity-90">{p.gloss}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
