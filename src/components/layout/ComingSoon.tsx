import Link from 'next/link'
import { Button } from '@/components/ui/button'

/** The page for a link whose feature does not exist yet. */
export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="text-muted-foreground">{text}</p>
      <p className="text-muted-foreground text-sm">Coming soon.</p>
      <Button asChild>
        <Link href="/practice">Practice now</Link>
      </Button>
    </main>
  )
}
