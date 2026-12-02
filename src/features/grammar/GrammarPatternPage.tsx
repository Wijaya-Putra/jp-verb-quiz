import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { FormLink } from '@/features/guide/FormPage'
import { MarginNote, TextWithNote } from '@/features/guide/MarginNote'
import { exampleTarget, type GrammarPattern, type GrammarSentence, type WordType } from './grammarData'

const WORD_TYPE_LABELS: Record<WordType, string> = {
  verb: 'Verb',
  'i-adjective': 'i-adjective',
  'na-adjective': 'na-adjective',
  noun: 'Noun',
  other: 'Other',
}

function Source({ sentence }: { sentence: GrammarSentence }) {
  if (sentence.source === 'site') return <Badge variant="outline">Written for this site</Badge>
  if (sentence.source === 'openjlpt') return <span>OpenJLPT</span>
  return (
    <a href={`https://tatoeba.org/sentences/show/${sentence.id}`} className="underline underline-offset-4" target="_blank" rel="noreferrer">
      Tatoeba #{sentence.id}
    </a>
  )
}

/** An Example Sentence with its pattern marked. Every highlighter color means a Verb Group, so the pattern gets an ink underline. */
function MarkedSentence({ pattern, ja }: { pattern: GrammarPattern; ja: string }) {
  const target = exampleTarget(pattern, ja)
  if (!target) return <>{ja}</>
  const [start, end] = target
  return (
    <>
      {ja.slice(0, start)}
      <mark className="text-foreground decoration-foreground/60 bg-transparent underline decoration-[3px] underline-offset-[6px]">{ja.slice(start, end)}</mark>
      {ja.slice(end)}
    </>
  )
}

/** One Grammar Pattern page: every field of the pattern, with links to the Guide and to related patterns. */
export function GrammarPatternPage({ pattern, related }: { pattern: GrammarPattern; related: GrammarPattern[] }) {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6 lg:max-w-5xl">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link href="/grammar" className="hover:text-foreground underline underline-offset-4">
          Grammar
        </Link>
      </nav>

      <header className="space-y-3">
        <h1 className="jp-text text-4xl font-semibold" lang="ja">
          {pattern.pattern}
        </h1>
        <p className="text-muted-foreground">{pattern.romaji}</p>
        <Badge variant="secondary">JLPT {pattern.level} (est.)</Badge>
        <p className="text-xl">{pattern.meaning}</p>
      </header>

      <TextWithNote
        note={
          <MarginNote title="Notes">
            {pattern.body.split(/\n\s*\n/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </MarginNote>
        }
      >
        <section aria-labelledby="structure" className="space-y-2">
          <h2 id="structure" className="text-xl font-semibold">
            Structure
          </h2>
          <div className="overflow-x-auto rounded-lg border">
            <table aria-labelledby="structure" className="w-full text-sm">
              <tbody>
                {Object.entries(pattern.connections).map(([type, alternatives]) => (
                  <tr key={type} className="border-t first:border-t-0">
                    <th scope="row" className="w-32 p-2 text-left font-medium">
                      {WORD_TYPE_LABELS[type as WordType]}
                    </th>
                    <td className="jp-text p-2" lang="ja">
                      {alternatives.map((alternative) => (
                        <div key={alternative}>{alternative}</div>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {pattern.forms.length > 0 && (
            <p>
              Forms used:{' '}
              {pattern.forms.map((form, i) => (
                <span key={form}>
                  {i > 0 && ', '}
                  <FormLink form={form} />
                </span>
              ))}
            </p>
          )}
        </section>

      </TextWithNote>

      <section aria-labelledby="examples" className="space-y-2">
        <h2 id="examples" className="text-xl font-semibold">
          Example Sentences
        </h2>
        <ul className="space-y-3">
          {pattern.examples.map((sentence) => (
            <li key={sentence.ja} className="space-y-1">
              <p className="jp-text text-lg" lang="ja">
                <MarkedSentence pattern={pattern} ja={sentence.ja} />
              </p>
              <p>{sentence.en}</p>
              <p className="text-muted-foreground text-xs">
                <Source sentence={sentence} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="space-y-2">
          <h2 id="related" className="text-xl font-semibold">
            Related patterns
          </h2>
          <ul className="space-y-1">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/grammar/${p.slug}`} className="jp-text underline underline-offset-4" lang="ja">
                  {p.pattern}
                </Link>{' '}
                <span className="text-muted-foreground text-sm">{p.meaning}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
