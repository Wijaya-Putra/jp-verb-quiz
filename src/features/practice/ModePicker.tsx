import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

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

/** Step 1 of /practice. Conjugation or the Meaning Quiz is the selected mode; Scenes opens the Scene list; Review starts a quiz of the due Reviews. */
export function ModePicker({ meaning, onMeaning, onScenes, dueCount, nextDue, onReview }: Props) {
  return (
    <div role="group" aria-label="Mode" className="grid gap-2 sm:grid-cols-2">
      <ModeItem id="conjugation" pressed={!meaning} onClick={() => onMeaning(false)} description="Change a Word into the Form that the question asks for.">
        Conjugation
      </ModeItem>
      <ModeItem id="meaning" pressed={meaning} onClick={() => onMeaning(true)} description="Read an English meaning and type the Japanese Word.">
        Meaning Quiz
      </ModeItem>
      <ModeItem id="scenes" pressed={false} onClick={onScenes} description="Answer the turns of a short everyday dialogue.">
        Scenes
      </ModeItem>
      <ModeItem id="review" pressed={false} disabled={dueCount === 0} onClick={onReview} description="Practise the Words and Forms that are due again.">
        Review <span className="text-muted-foreground text-sm font-normal">{reviewNote(dueCount, nextDue)}</span>
      </ModeItem>
    </div>
  )
}

function ModeItem({ id, pressed, disabled, onClick, description, children }: { id: string; pressed: boolean; disabled?: boolean; onClick: () => void; description: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-describedby={`mode-${id}`}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'focus-visible:ring-ring rounded-md border px-4 py-3 text-left outline-none focus-visible:ring-2 disabled:opacity-50',
        pressed ? 'border-foreground ring-foreground bg-background ring-1' : 'hover:bg-accent border-input bg-background',
      )}
    >
      <span className="block font-semibold">{children}</span>
      {/* Kept out of the button's name; read as its description. */}
      <span id={`mode-${id}`} aria-hidden className="text-muted-foreground block text-sm">
        {description}
      </span>
    </button>
  )
}
