import { Badge } from '@/components/ui/badge'

/**
 * Renders the accepted answer(s) for a question. A single answer stays as
 * plain inline text; multiple alternatives are broken into separate chips
 * instead of one run-on "X or Y or Z" line, which is hard to scan.
 */
export function AnswerList({ answers }: { answers: string[] }) {
  if (answers.length <= 1) return <span className="jp-text">{answers[0] ?? ''}</span>

  return (
    <span className="jp-text inline-flex flex-wrap items-center justify-center gap-1.5 align-middle">
      {answers.map((answer) => (
        <Badge key={answer} variant="secondary" className="jp-text text-sm font-normal">
          {answer}
        </Badge>
      ))}
    </span>
  )
}
