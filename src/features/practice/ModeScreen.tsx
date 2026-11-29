import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export type Mode = 'conjugation'

const MODES: Array<{ id: Mode | null; title: string; text: string }> = [
  { id: 'conjugation', title: 'Conjugation', text: 'See a Word in one Form and type it in another Form.' },
  { id: null, title: 'Meaning Quiz', text: 'See an English meaning and type the Japanese Word.' },
  { id: null, title: 'Scenes', text: 'Reply in a short dialogue with a Word in the right Form.' },
  { id: null, title: 'Review', text: 'Practise the Words and Forms that are due on your schedule.' },
]

/** Step 1 of /practice: choose a mode. A mode with no id does not exist yet. */
export function ModeScreen({ onChoose }: { onChoose: (mode: Mode) => void }) {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <h1 className="text-center text-2xl font-semibold sm:text-3xl">Choose a mode</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {MODES.map(({ id, title, text }) => (
          <Card key={title} className={id ? undefined : 'opacity-70'}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                {title}
              </CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full" disabled={!id} aria-label={id ? `Start ${title}` : undefined} onClick={() => id && onChoose(id)}>
                {id ? 'Start' : 'Coming soon'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
