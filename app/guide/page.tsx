import Link from 'next/link'
import { FormLink } from '@/features/guide/FormPage'
import { formGloss, groupByFamily } from '@/features/guide/formFamilies'
import { GUIDE_FORMS, OVERVIEWS } from '@/features/guide/guideData'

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
        <div className="grid gap-4 sm:grid-cols-2">
          {groupByFamily(GUIDE_FORMS, (form) => form).map(({ family, items }) => (
            <section key={family.key} aria-label={family.label} className="space-y-2 rounded-lg border p-3">
              <h3 className="font-semibold">{family.label}</h3>
              <ul className="space-y-1 text-sm">
                {items.map((form) => (
                  <li key={form}>
                    <FormLink form={form} /> <span className="text-muted-foreground">{formGloss(form)}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </main>
  )
}
