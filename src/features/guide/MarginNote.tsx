import type { ReactNode } from 'react'

/** A textbook margin note: beside the text from lg (the parent is a TextWithNote), a note box below it on a phone. */
export function MarginNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside aria-label={title} className="bg-background space-y-2 rounded-md border p-3 text-sm lg:rounded-none lg:border-0 lg:border-l-2 lg:bg-transparent lg:p-0 lg:pl-4">
      <h2 className="font-semibold">{title}</h2>
      {children}
    </aside>
  )
}

/** The text and its margin note: two columns from lg, one column (note last) on a phone. */
export function TextWithNote({ children, note }: { children: ReactNode; note: ReactNode }) {
  return (
    <div className="space-y-6 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-8 lg:space-y-0">
      <div className="space-y-8">{children}</div>
      {note}
    </div>
  )
}
