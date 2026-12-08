import { useEffect, type ReactNode } from 'react'
import type { Feedback } from '@/features/practice/useQuizEngine'
import { cn } from '@/lib/utils'

/**
 * The 4 choices of a Choice question; after the answer, the accepted choice and a wrong pick are marked. The keys 1–4 pick a choice.
 * labels: what each button shows instead of the plain choice, such as the choice with furigana. long: the choices are sentences, one per row.
 */
export function ChoiceButtons({ choices, labels, long, accepted, feedback, onPick }: { choices: string[]; labels?: ReactNode[]; long?: boolean; accepted: string; feedback: Feedback | null; onPick: (choice: string) => void }) {
  useEffect(() => {
    if (feedback) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || !/^[1-4]$/.test(e.key)) return
      e.preventDefault()
      onPick(choices[Number(e.key) - 1])
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [choices, feedback, onPick])

  return (
    <div role="group" aria-label="Choices" className={cn('grid gap-2', long ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-4')}>
      {choices.map((choice, i) => {
        const mark = feedback && (choice === accepted ? 'accepted' : feedback.response === choice ? 'picked' : null)
        return (
          <button
            key={choice}
            type="button"
            disabled={!!feedback}
            onClick={() => onPick(choice)}
            className={cn(
              'focus-visible:ring-ring flex min-h-14 items-center gap-3 rounded-md border-2 border-b-4 px-4 py-2 outline-none focus-visible:ring-2',
              mark === 'accepted' ? 'border-correct bg-correct-tint' : mark === 'picked' ? 'border-destructive bg-wrong-tint' : 'border-input bg-background enabled:hover:bg-accent',
            )}
          >
            <span className="text-muted-foreground rounded-sm border px-2 text-sm font-semibold">{i + 1}</span>
            <span lang="ja" className={cn('jp-text text-left', long ? 'text-base' : 'text-xl')}>
              {labels?.[i] ?? choice}
            </span>
          </button>
        )
      })}
    </div>
  )
}
