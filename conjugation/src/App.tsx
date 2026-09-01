import { OptionsScreen } from '@/components/OptionsScreen'
import { QuizScreen } from '@/components/QuizScreen'
import { ScoreScreen } from '@/components/ScoreScreen'
import { useQuizEngine } from '@/hooks/useQuizEngine'

function App() {
  const engine = useQuizEngine()

  if (engine.screen === 'quiz') return <QuizScreen {...engine} />
  if (engine.screen === 'score') return <ScoreScreen {...engine} />
  return <OptionsScreen {...engine} />
}

export default App
