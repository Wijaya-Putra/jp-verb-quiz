import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GROUP_LABELS, kanjiForm, type ExampleSentence, type FormRow, type Word } from '@/engine'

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

      <section aria-labelledby="forms" className="space-y-2">
        <h2 id="forms" className="text-xl font-semibold">
          Every Form
        </h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted text-left">
              <tr>
                <th scope="col" className="p-2 font-medium">
                  Form
                </th>
                <th scope="col" className="p-2 font-medium">
                  Kanji
                </th>
                <th scope="col" className="p-2 font-medium">
                  Kana
                </th>
              </tr>
            </thead>
            <tbody>
              {forms.map((row) => (
                <tr key={row.form} className="border-t">
                  <th scope="row" className="p-2 text-left font-normal">
                    {row.label}
                  </th>
                  <td className="jp-text p-2" lang="ja">
                    {row.kanji.join(' / ')}
                  </td>
                  <td className="jp-text text-muted-foreground p-2" lang="ja">
                    {row.kana.join(' / ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
