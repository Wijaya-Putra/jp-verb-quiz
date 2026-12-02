import Link from 'next/link'
import { LEVELS, patternsOfLevel } from '@/features/grammar/grammarData'
import { FormLink } from '@/features/guide/FormPage'
import { formGloss, groupByFamily } from '@/features/guide/formFamilies'
import { GUIDE_FORMS, OVERVIEWS } from '@/features/guide/guideData'

export const metadata = { title: 'Study · JP-Verb-Quiz', description: 'Every Form and every Grammar Pattern, in the order to learn them.' }

export default function StudyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 p-4 sm:p-6">
      <h1 className="text-4xl font-semibold">Study</h1>

      <section aria-labelledby="forms" className="space-y-4">
        <h2 id="forms" className="text-2xl font-semibold">
          Forms
        </h2>
        <p className="text-muted-foreground">
          A Form is one way to change a Word, such as the te-form or the past. Study these first. Start with{' '}
          {OVERVIEWS.map(({ slug, title }, i) => (
            <span key={slug}>
              {i > 0 && (i === OVERVIEWS.length - 1 ? ' and ' : ', ')}
              <Link href={`/guide/${slug}`} className="text-foreground underline underline-offset-4">
                {title}
              </Link>
            </span>
          ))}
          .
        </p>
        {groupByFamily(GUIDE_FORMS, (form) => form).map(({ family, items }) => (
          <section key={family.key} aria-labelledby={`family-${family.key || 'base'}`} className="space-y-1">
            <h3 id={`family-${family.key || 'base'}`} className="font-semibold">
              {family.label}
            </h3>
            <ul className="space-y-1 pl-4">
              {items.map((form) => (
                <li key={form}>
                  <FormLink form={form} /> <span className="text-muted-foreground text-sm">{formGloss(form)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section aria-labelledby="grammar" className="space-y-4">
        <h2 id="grammar" className="text-2xl font-semibold">
          Grammar Patterns
        </h2>
        <p className="text-muted-foreground">
          A Grammar Pattern is a structure built on a Form, such as 〜てもいい on the te-form. They are sorted by JLPT Level, easiest first.
        </p>
        {LEVELS.map((level) => (
          <section key={level} aria-labelledby={`level-${level}`} className="space-y-1">
            <h3 id={`level-${level}`} className="font-semibold">
              JLPT {level} (est.)
            </h3>
            <ul className="grid gap-x-6 gap-y-1 pl-4 sm:grid-cols-2">
              {patternsOfLevel(level).map((p) => (
                <li key={p.slug}>
                  <Link href={`/grammar/${p.slug}`} className="jp-text underline underline-offset-4" lang="ja">
                    {p.pattern}
                  </Link>{' '}
                  <span className="text-muted-foreground text-sm">{p.meaning}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </main>
  )
}
