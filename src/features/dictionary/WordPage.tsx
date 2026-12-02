import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formSlug, GROUP_LABELS, kanjiForm, type ExampleSentence, type FormRow, type Word } from '@/engine'
import { formGloss, formPlace, groupByFamily } from '@/features/guide/formFamilies'

// shortcut: a Word can have 85 Example Sentences; the page shows the first ones. Add paging when a learner asks for more.
const MAX_SENTENCES = 10

export interface WordPageProps {
  wordKey: string
  word: Word
  /** Every JMdict meaning, one per sense; falls back to the short meaning. */
  meanings: string[]
  /** The curated sentence first, then the Tatoeba sentences, each once. */
  sentences: Array<Pick<ExampleSentence, 'jp' | 'en'>>
  forms: FormRow[]
}

/** One Dictionary page: everything about one Word, with a table of every Form. */
export function WordPage({ wordKey, word, meanings, sentences, forms }: WordPageProps) {
  const spelling = kanjiForm(word.dictionary)
  const allSentences = sentences.slice(0, MAX_SENTENCES)

  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/dictionary" className="hover:text-foreground underline underline-offset-4">
          Dictionary
        </Link>
      </nav>

      <header className="space-y-3">
        <h1 className="jp-text text-4xl font-semibold" lang="ja">
          {spelling}
        </h1>
        <p className="jp-text text-muted-foreground text-xl" lang="ja">
          {word.reading}
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{GROUP_LABELS[word.group] ?? word.group}</Badge>
          <Badge variant="secondary">{word.level ? `JLPT ${word.level} (est.)` : 'No level'}</Badge>
          {word.common !== false && <Badge variant="secondary">Common Word</Badge>}
        </div>
        <Button asChild size="lg">
          <Link href={`/practice?word=${encodeURIComponent(wordKey)}`}>Practise this Word</Link>
        </Button>
      </header>

      <section aria-labelledby="meanings" className="space-y-2">
        <h2 id="meanings" className="text-xl font-semibold">
          Meanings
        </h2>
        <ol className="list-decimal space-y-1 pl-6">
          {meanings.map((meaning) => (
            <li key={meaning}>{meaning}</li>
          ))}
        </ol>
      </section>

      {allSentences.length > 0 && (
        <section aria-labelledby="sentences" className="space-y-2">
          <h2 id="sentences" className="text-xl font-semibold">
            Example Sentences
          </h2>
          <ul className="space-y-3">
            {allSentences.map((sentence) => (
              <li key={sentence.jp}>
                <p className="jp-text" lang="ja">
                  {sentence.jp}
                </p>
                <p className="text-muted-foreground text-sm">{sentence.en}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="forms" className="space-y-4">
        <h2 id="forms" className="text-xl font-semibold">
          Every Form
        </h2>
        {groupByFamily(forms, (row) => row.form).map(({ family, items }) => (
          <FamilyCard key={family.key} label={family.label} id={`family-${family.key || 'plain'}`} rows={items} group={word.group} />
        ))}
      </section>
    </main>
  )
}

const ROWS = [
  { label: 'Plain non-past', polite: false, past: false },
  { label: 'Plain past', polite: false, past: true },
  { label: 'Polite non-past', polite: true, past: false },
  { label: 'Polite past', polite: true, past: true },
]

/** Each spelling on its own line, with its kana under it when the kana differs. */
function Spellings({ row }: { row: FormRow }) {
  return (
    <ul className="space-y-1">
      {row.kanji.map((kanji, i) => (
        <li key={kanji} lang="ja" className="jp-text">
          <span className={i === 0 ? 'font-medium' : ''}>{kanji}</span>
          {row.kana[i] && row.kana[i] !== kanji && <span className="text-muted-foreground block text-xs">{row.kana[i]}</span>}
        </li>
      ))}
    </ul>
  )
}

/** The Form Gloss, linked to the Form's Guide page. The dictionary form has no Guide page. */
function Gloss({ row, group }: { row: FormRow; group: string }) {
  const gloss = formGloss(row.form, group)
  if (row.form === 'dictionary') return <p className="text-muted-foreground text-xs">{gloss}</p>
  return (
    <Link href={`/guide/${formSlug(row.form)}`} aria-label={`${row.label}: ${gloss}`} className="text-muted-foreground hover:text-foreground block text-xs underline-offset-4 hover:underline">
      {gloss}
    </Link>
  )
}

/** One Form Family: a grid of affirmative/negative × plain/polite × non-past/past, then a list of the Forms outside the grid. */
function FamilyCard({ label, id, rows, group }: { label: string; id: string; rows: FormRow[]; group: string }) {
  const cellOf = (polite: boolean, past: boolean, negative: boolean) =>
    rows.find((row) => {
      const cell = formPlace(row.form).cell
      return cell && cell.polite === polite && cell.past === past && cell.negative === negative
    })
  const gridRows = ROWS.filter((r) => cellOf(r.polite, r.past, false) || cellOf(r.polite, r.past, true))
  const listRows = rows.filter((row) => !formPlace(row.form).cell)
  return (
    <section aria-labelledby={id} className="space-y-2 rounded-lg border p-3">
      <h3 id={id} className="font-semibold">
        {label}
      </h3>
      {gridRows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-muted-foreground text-left">
              <tr>
                <td />
                <th scope="col" className="p-2 font-medium">
                  Affirmative
                </th>
                <th scope="col" className="p-2 font-medium">
                  Negative
                </th>
              </tr>
            </thead>
            <tbody>
              {gridRows.map((r) => (
                <tr key={r.label} className="border-t align-top">
                  <th scope="row" className="text-muted-foreground p-2 text-left font-normal">
                    {r.label}
                  </th>
                  {[false, true].map((negative) => {
                    const row = cellOf(r.polite, r.past, negative)
                    return (
                      <td key={String(negative)} className="space-y-1 p-2">
                        {row && (
                          <>
                            <Spellings row={row} />
                            <Gloss row={row} group={group} />
                          </>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {listRows.length > 0 && (
        <dl className="divide-y text-sm">
          {listRows.map((row) => (
            <div key={row.form} className="grid gap-1 p-2 sm:grid-cols-[12rem_1fr]">
              <dt>
                {row.label}
                <Gloss row={row} group={group} />
              </dt>
              <dd>
                <Spellings row={row} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
