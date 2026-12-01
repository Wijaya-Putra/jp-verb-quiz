import { Button } from '@/components/ui/button'

interface Props {
  /** True when the Meaning Quiz is the selected mode; false for Conjugation. */
  meaning: boolean
  onMeaning: (meaning: boolean) => void
  onScenes: () => void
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

/** The mode row at the top of /practice. Conjugation or the Meaning Quiz is the selected mode; Scenes opens the Scene list; Review starts a quiz of the due Reviews. */
export function ModePicker({ meaning, onMeaning, onScenes, dueCount, nextDue, onReview }: Props) {
  return (
    <div role="group" aria-label="Mode" className="flex gap-2 overflow-x-auto pb-1">
      <Button variant={meaning ? 'outline' : 'default'} size="sm" className="shrink-0" aria-pressed={!meaning} onClick={() => onMeaning(false)}>
        Conjugation
      </Button>
      <Button variant={meaning ? 'default' : 'outline'} size="sm" className="shrink-0" aria-pressed={meaning} onClick={() => onMeaning(true)}>
        Meaning Quiz
      </Button>
      <Button variant="outline" size="sm" className="shrink-0" aria-pressed={false} onClick={onScenes}>
        Scenes
      </Button>
      <Button variant="outline" size="sm" className="shrink-0" aria-pressed={false} disabled={dueCount === 0} onClick={onReview}>
        Review <span className="text-muted-foreground text-xs font-normal">{reviewNote(dueCount, nextDue)}</span>
      </Button>
    </div>
  )
}
