import { Button } from '@/components/ui/button'

const MODES: Array<{ title: string; ready: boolean }> = [
  { title: 'Conjugation', ready: true },
  { title: 'Meaning Quiz', ready: false },
  { title: 'Scenes', ready: false },
  { title: 'Review', ready: false },
]

/** The mode row at the top of /practice. Only Conjugation exists, so it is always the selected mode. */
export function ModePicker() {
  return (
    <div role="group" aria-label="Mode" className="flex gap-2 overflow-x-auto pb-1">
      {MODES.map(({ title, ready }) => (
        <Button key={title} variant={ready ? 'default' : 'outline'} size="sm" className="shrink-0" aria-pressed={ready} disabled={!ready}>
          {title}
          {!ready && ' '}
          {!ready && <span className="text-muted-foreground text-xs font-normal">Coming soon</span>}
        </Button>
      ))}
    </div>
  )
}
