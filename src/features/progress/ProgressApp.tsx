'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ClientOnly } from '@/components/layout/ClientOnly'
import { useQuizEngine } from '@/features/practice/useQuizEngine'
import { ProgressScreen } from './ProgressScreen'

function Progress() {
  const engine = useQuizEngine()
  const router = useRouter()
  const [initialSession] = useState(engine.session)

  // "Drill my weak words" starts a new session. The engine saves it to localStorage, and /practice restores it.
  useEffect(() => {
    if (engine.session !== initialSession) router.push('/practice')
  }, [engine.session, initialSession, router])

  return <ProgressScreen {...engine} />
}

export function ProgressApp() {
  return (
    <ClientOnly>
      <Progress />
    </ClientOnly>
  )
}
