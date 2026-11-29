'use client'
import { useState } from 'react'
import { ClientOnly } from '@/components/layout/ClientOnly'
import { type Mode, ModeScreen } from './ModeScreen'
import { OptionsScreen } from './OptionsScreen'
import { QuizScreen } from './QuizScreen'
import { ScoreScreen } from './ScoreScreen'
import { useQuizEngine } from './useQuizEngine'

function Practice() {
  const engine = useQuizEngine()
  // Kept here, not in OptionsScreen, so that the learner does not choose the mode again after each quiz.
  const [mode, setMode] = useState<Mode | null>(null)

  if (engine.screen === 'quiz') return <QuizScreen {...engine} />
  if (engine.screen === 'score') return <ScoreScreen {...engine} />
  if (!mode) return <ModeScreen onChoose={setMode} />
  return <OptionsScreen {...engine} onChangeMode={() => setMode(null)} />
}

export function PracticeApp() {
  return (
    <ClientOnly>
      <Practice />
    </ClientOnly>
  )
}
