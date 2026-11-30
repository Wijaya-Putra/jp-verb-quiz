import Link from 'next/link'
import type { ReactNode } from 'react'
import { childForms, formLabel, formSlug } from './guideData'

/** The Forms that build on `form`, as nested lists. */
export function FormTree({ form = 'dictionary' }: { form?: string }) {
  const children = childForms(form)
  if (!children.length) return null
  return (
    <ul className="border-muted space-y-1 border-l pl-4">
      {children.map((child) => (
        <li key={child}>
          <Link href={`/guide/${formSlug(child)}`} className="underline underline-offset-4">
            {formLabel(child)}
          </Link>
          <FormTree form={child} />
        </li>
      ))}
    </ul>
  )
}

/** One overview page of the Guide: MDX prose, and for the Form map the generated tree. */
export function OverviewPage({ title, children, showFormMap }: { title: string; children: ReactNode; showFormMap: boolean }) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/guide" className="hover:text-foreground underline underline-offset-4">
          Guide
        </Link>
      </nav>
      <h1 className="text-4xl font-semibold">{title}</h1>
      <div className="space-y-4">{children}</div>
      {showFormMap && (
        <nav aria-label="Form map">
          <p className="font-medium">Dictionary form</p>
          <FormTree />
        </nav>
      )}
    </main>
  )
}
