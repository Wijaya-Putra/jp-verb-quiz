'use client'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { ClientOnly } from '@/components/layout/ClientOnly'
import { ScenesScreen } from '@/features/scenes/ScenesScreen'
import { OptionsScreen } from './OptionsScreen'
import { QuizScreen } from './QuizScreen'
import { ScoreScreen } from './ScoreScreen'
import { useQuizEngine } from './useQuizEngine'

const screens = { quiz: QuizScreen, score: ScoreScreen, options: OptionsScreen, scenes: ScenesScreen }

function Practice() {
  const engine = useQuizEngine(useSearchParams().toString())
  const Screen = screens[engine.screen]
  return <Screen {...engine} />
}

export function PracticeApp() {
  // useSearchParams needs a Suspense boundary on a prerendered page.
  return (
    <Suspense>
      <ClientOnly>
        <Practice />
      </ClientOnly>
    </Suspense>
  )
}
