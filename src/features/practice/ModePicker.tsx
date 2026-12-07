import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  /** True when the Meaning Quiz is the selected mode; false for Conjugation. */
  meaning: boolean
  onMeaning: (meaning: boolean) => void
}

/** Step 1 of /practice. Conjugation or the Meaning Quiz is the selected mode. */
export function ModePicker({ meaning, onMeaning }: Props) {
  return (
    <div role="group" aria-label="Mode" className="grid gap-2 sm:grid-cols-2">
      <ModeItem id="conjugation" pressed={!meaning} onClick={() => onMeaning(false)} description="Change a Word into the Form that the question asks for.">
        Conjugation
      </ModeItem>
      <ModeItem id="meaning" pressed={meaning} onClick={() => onMeaning(true)} description="Read an English meaning and type the Japanese Word.">
        Meaning Quiz
      </ModeItem>
    </div>
  )
}

function ModeItem({ id, pressed, onClick, description, children }: { id: string; pressed: boolean; onClick: () => void; description: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-describedby={`mode-${id}`}
      onClick={onClick}
      className={cn(
        'focus-visible:ring-ring rounded-md border px-4 py-3 text-left outline-none focus-visible:ring-2',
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
