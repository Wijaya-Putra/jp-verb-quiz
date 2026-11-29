'use client'
import { ClientOnly } from './ClientOnly'
import { SfxToggle } from './SfxToggle'
import { ThemeToggle } from './ThemeToggle'

export function Toolbar() {
  return (
    <ClientOnly>
      <div className="fixed top-4 right-4 z-10 flex items-center gap-2">
        <SfxToggle />
        <ThemeToggle />
      </div>
    </ClientOnly>
  )
}
