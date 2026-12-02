import { cn } from '@/lib/utils'

/**
 * A teacher's red-pen mark: a hanamaru (◎) for a correct answer, a ✓ for a wrong one.
 * Red pen goes on Paper only, never on a highlighter (contrast under 4.5:1).
 */
export function RedPenMark({ correct, className }: { correct: boolean; className?: string }) {
  // pathLength=1 lets .pen-stroke (app/globals.css) draw any path with the same dash values.
  const strokes = correct ? ['M20 4a16 16 0 1 1-0.1 0', 'M20 12a8 8 0 1 1-0.1 0'] : ['M7 21l9 11L34 7']
  return (
    <svg
      role="img"
      aria-label={correct ? 'Correct' : 'Not quite'}
      viewBox="0 0 40 40"
      className={cn('text-destructive inline-block size-9 shrink-0', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {strokes.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="pen-stroke" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
  )
}
