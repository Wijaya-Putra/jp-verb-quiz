import Link from 'next/link'
import { Button } from '@/components/ui/button'

// shortcut: placeholder until the landing page (#20).
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-3xl font-semibold">JP-Verb-Quiz</h1>
      <p className="text-muted-foreground">Practise Japanese verb and adjective conjugation.</p>
      <Button size="lg" asChild>
        <Link href="/practice">Practice</Link>
      </Button>
    </main>
  )
}
