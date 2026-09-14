import { OptionsScreen } from '@/components/OptionsScreen'
import { QuizScreen } from '@/components/QuizScreen'
import { ScoreScreen } from '@/components/ScoreScreen'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useQuizEngine } from '@/hooks/useQuizEngine'

function App() {
  const engine = useQuizEngine()

  const screen =
    engine.screen === 'quiz' ? <QuizScreen {...engine} /> : engine.screen === 'score' ? <ScoreScreen {...engine} /> : <OptionsScreen {...engine} />

  return (
    <>
      <ThemeToggle />
      {screen}
    </>
  )
}

export default App
