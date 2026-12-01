import { Button } from '@/components/ui/button'

const COMING_SOON = ['Meaning Quiz', 'Scenes']

interface Props {
  /** The number of due Reviews. */
  dueCount: number
  /** ISO date-time of the next Review that is not due yet, or null. */
  nextDue: string | null
  onReview: () => void
}

function reviewNote(dueCount: number, nextDue: string | null): string {
  if (dueCount > 0) return `${dueCount} due`
  if (nextDue) return `Next: ${new Date(nextDue).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}`
  return 'No Reviews yet'
}

/** The mode row at the top of /practice. Conjugation is the selected mode; Review starts a quiz of the due Reviews. */
export function ModePicker({ dueCount, nextDue, onReview }: Props) {
  return (
    <div role="group" aria-label="Mode" className="flex gap-2 overflow-x-auto pb-1">
      <Button size="sm" className="shrink-0" aria-pressed>
        Conjugation
      </Button>
      {COMING_SOON.map((title) => (
        <Button key={title} variant="outline" size="sm" className="shrink-0" aria-pressed={false} disabled>
          {title} <span className="text-muted-foreground text-xs font-normal">Coming soon</span>
        </Button>
      ))}
      <Button variant="outline" size="sm" className="shrink-0" aria-pressed={false} disabled={dueCount === 0} onClick={onReview}>
        Review <span className="text-muted-foreground text-xs font-normal">{reviewNote(dueCount, nextDue)}</span>
      </Button>
    </div>
  )
}
