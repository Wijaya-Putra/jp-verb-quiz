'use client'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { ClientOnly } from './ClientOnly'
import { SfxToggle } from './SfxToggle'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS = [
  { href: '/guide', label: 'Guide' },
  { href: '/grammar', label: 'Grammar' },
  { href: '/dictionary', label: 'Dictionary' },
  { href: '/progress', label: 'Progress' },
]

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className={className}>
      {NAV_LINKS.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(href + '/')
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn('hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors', active ? 'text-foreground' : 'text-muted-foreground')}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-background/80 sticky top-0 z-20 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-4 sm:px-6">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <SheetHeader>
              <SheetTitle>JP-Verb-Quiz</SheetTitle>
            </SheetHeader>
            <NavLinks className="flex flex-col px-2" onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>

        <Link href="/" className="mr-4 font-semibold">
          JP-Verb-Quiz
        </Link>
        <NavLinks className="hidden items-center md:flex" />

        <div className="ml-auto flex items-center gap-2">
          <ClientOnly>
            <SfxToggle />
            <ThemeToggle />
          </ClientOnly>
          <Button size="sm" asChild>
            <Link href="/practice">Practice</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
