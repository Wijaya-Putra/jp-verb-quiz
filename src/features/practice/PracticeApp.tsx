'use client'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { ClientOnly } from '@/components/layout/ClientOnly'
import { JlptQuizScreen } from './JlptQuizScreen'
import { OptionsScreen } from './OptionsScreen'
import { ParticleQuizScreen } from './ParticleQuizScreen'
import { QuizScreen } from './QuizScreen'
import { ScoreScreen } from './ScoreScreen'
import { useQuizEngine } from './useQuizEngine'

const screens = { quiz: QuizScreen, score: ScoreScreen, options: OptionsScreen }

/** The screen for the engine's state; a Particle Question and a JLPT Drill question have their own question screens. */
export function PracticeScreen(engine: ReturnType<typeof useQuizEngine>) {
  const quiz = engine.screen === 'quiz'
  const Screen = quiz && engine.jlptQuestion ? JlptQuizScreen : quiz && engine.particleQuestion ? ParticleQuizScreen : screens[engine.screen]
  return <Screen {...engine} />
}

function Practice() {
  return <PracticeScreen {...useQuizEngine(useSearchParams().toString())} />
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
