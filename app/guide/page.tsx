import Link from 'next/link'
import { formLabel, formSlug, GUIDE_FORMS, OVERVIEWS } from '@/features/guide/guideData'

export const metadata = { title: 'Guide · JP-Verb-Quiz', description: 'Every Form explained: what it means, when to use it, and the rule for each Verb Group.' }

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-semibold">Guide</h1>
        <p className="text-muted-foreground">Every Form explained: what it means, when to use it, and the rule for each Verb Group.</p>
      </header>
      <section aria-labelledby="start" className="space-y-2">
        <h2 id="start" className="text-xl font-semibold">
          Start here
        </h2>
        <ul className="list-disc space-y-1 pl-6">
          {OVERVIEWS.map(({ slug, title }) => (
            <li key={slug}>
              <Link href={`/guide/${slug}`} className="underline underline-offset-4">
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="forms" className="space-y-2">
        <h2 id="forms" className="text-xl font-semibold">
          Forms
        </h2>
        <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {GUIDE_FORMS.map((form) => (
            <li key={form}>
              <Link href={`/guide/${formSlug(form)}`} className="underline underline-offset-4">
                {formLabel(form)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
