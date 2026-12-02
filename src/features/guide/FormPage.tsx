import Link from 'next/link'
import type { ReactNode } from 'react'
import type { GrammarPattern } from '@/features/grammar/grammarData'
import { formLabel, formSlug, type FormGuide, type GuideGroup } from './guideData'

export function FormLink({ form }: { form: string }) {
  if (form === 'dictionary') return <span>Dictionary form</span>
  return (
    <Link href={`/guide/${formSlug(form)}`} className="underline underline-offset-4">
      {formLabel(form)}
    </Link>
  )
}

function RuleTable({ id, title, groups }: { id: string; title: string; groups: GuideGroup[] }) {
  if (!groups.length) return null
  return (
    <section className="space-y-2">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table aria-labelledby={id} className="w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th scope="col" className="p-2 font-medium">
                Verb Group
              </th>
              <th scope="col" className="p-2 font-medium">
                Rule
              </th>
              <th scope="col" className="p-2 font-medium">
                Example
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.flatMap(({ group, label, rows }) =>
              rows.map((row, i) => (
                <tr key={`${group}-${i}`} className="border-t">
                  <th scope="row" className="p-2 text-left font-normal">
                    {i === 0 ? label : ''}
                  </th>
                  <td className="jp-text p-2" lang="ja">
                    {row.rule}
                  </td>
                  <td className="jp-text p-2" lang="ja">
                    {row.example && (
                      <>
                        <Link href={`/dictionary/${encodeURIComponent(row.example.key)}`} className="underline underline-offset-4">
                          {row.example.dictionary}
                        </Link>{' '}
                        → {row.example.result} <span className="text-muted-foreground">({row.example.reading})</span>
                      </>
                    )}
                  </td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/** One Guide page: the prose from MDX, then the rule tables and the Form map links that the engine generates. */
export function FormPage({ guide, patterns = [], children }: { guide: FormGuide; patterns?: GrammarPattern[]; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/guide" className="hover:text-foreground underline underline-offset-4">
          Guide
        </Link>
      </nav>
      <h1 className="text-4xl font-semibold">{guide.label}</h1>
      <div className="space-y-4">{children}</div>
      <RuleTable id="rules" title="Rules" groups={guide.rules} />
      <RuleTable id="exceptions" title="Exceptions" groups={guide.exceptions} />
      <section aria-labelledby="related" className="space-y-2">
        <h2 id="related" className="text-xl font-semibold">
          Related Forms
        </h2>
        <p>
          Builds on: <FormLink form={guide.parent} />
        </p>
        {guide.children.length > 0 && (
          <p>
            Forms that build on it:{' '}
            {guide.children.map((child, i) => (
              <span key={child}>
                {i > 0 && ', '}
                <FormLink form={child} />
              </span>
            ))}
          </p>
        )}
      </section>
      {patterns.length > 0 && (
        <section aria-labelledby="grammar" className="space-y-2">
          <h2 id="grammar" className="text-xl font-semibold">
            Grammar Patterns that use it
          </h2>
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {patterns.map((p) => (
              <li key={p.slug}>
                <Link href={`/grammar/${p.slug}`} className="jp-text underline underline-offset-4" lang="ja">
                  {p.pattern}
                </Link>{' '}
                <span className="text-muted-foreground text-sm">JLPT {p.level}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
