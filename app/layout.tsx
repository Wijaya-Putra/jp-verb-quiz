import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Toolbar } from '@/components/layout/Toolbar'
import './globals.css'

export const metadata: Metadata = {
  title: 'JP-Verb-Quiz',
  description: 'Practise Japanese verb and adjective conjugation.',
  icons: '/favicon.svg',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Toolbar />
        {children}
      </body>
    </html>
  )
}
