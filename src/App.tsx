import { OptionsScreen } from '@/components/OptionsScreen'
import { ProgressScreen } from '@/components/ProgressScreen'
import { QuizScreen } from '@/components/QuizScreen'
import { ScoreScreen } from '@/components/ScoreScreen'
import { SfxToggle } from '@/components/SfxToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useQuizEngine } from '@/hooks/useQuizEngine'

function App() {
  const engine = useQuizEngine()

  const screens = { quiz: QuizScreen, score: ScoreScreen, progress: ProgressScreen, options: OptionsScreen }
  const Screen = screens[engine.screen]
  const screen = <Screen {...engine} />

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
