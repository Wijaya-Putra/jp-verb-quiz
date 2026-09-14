import { OptionsScreen } from '@/components/OptionsScreen'
import { QuizScreen } from '@/components/QuizScreen'
import { ScoreScreen } from '@/components/ScoreScreen'
import { SfxToggle } from '@/components/SfxToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useQuizEngine } from '@/hooks/useQuizEngine'

function App() {
  const engine = useQuizEngine()

  const screen =
    engine.screen === 'quiz' ? <QuizScreen {...engine} /> : engine.screen === 'score' ? <ScoreScreen {...engine} /> : <OptionsScreen {...engine} />

  return (
    <>
      <div className="fixed top-4 right-4 z-10 flex items-center gap-2">
        <SfxToggle />
        <ThemeToggle />
      </div>
      {screen}
    </>
  )
}

export default App
