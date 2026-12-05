'use client'
import { BookA, BookOpen, ChartColumn, PenLine } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ClientOnly } from './ClientOnly'
import { SfxToggle } from './SfxToggle'

// Resources holds Forms (the Guide), the Particles and the Grammar Patterns.
const TABS = [
  { href: '/practice', label: 'Practice', icon: PenLine, sections: ['/practice'] },
  { href: '/resources', label: 'Resources', icon: BookOpen, sections: ['/resources', '/forms', '/grammar', '/particles'] },
  { href: '/dictionary', label: 'Dictionary', icon: BookA, sections: ['/dictionary'] },
  { href: '/progress', label: 'Progress', icon: ChartColumn, sections: ['/progress'] },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="bg-background sticky top-0 z-20 border-b">
      <div className="mx-auto flex h-12 max-w-5xl items-end gap-6 px-4 sm:px-6">
        <Link href="/" className="focus-visible:ring-ring mb-3 rounded-sm font-semibold outline-none focus-visible:ring-2">
          JP-Verb-Quiz
        </Link>

        {/* One landmark: a bottom tab bar below md, index tabs along the top from md. */}
        <nav
          aria-label="Main"
          className="bg-background fixed inset-x-0 bottom-0 z-20 grid h-14 grid-cols-4 border-t md:static md:-mb-px md:flex md:h-auto md:gap-1 md:border-0 md:bg-transparent"
        >
          {TABS.map(({ href, label, icon: Icon, sections }) => {
            const active = sections.some((s) => pathname === s || pathname.startsWith(s + '/'))
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'focus-visible:ring-ring flex flex-col items-center justify-center gap-0.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset',
                  'md:flex-row md:rounded-t-md md:border md:px-4 md:py-1.5 md:text-sm',
                  active
                    ? 'text-foreground border-t-foreground border-t-2 md:bg-background md:border-border md:border-b-background md:border-t'
                    : 'text-muted-foreground hover:text-foreground md:bg-muted md:border-transparent',
                )}
              >
                <Icon aria-hidden className="size-5 md:hidden" />
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="mb-2 ml-auto">
          <ClientOnly>
            <SfxToggle />
          </ClientOnly>
        </div>
      </div>
    </header>
  )
}
