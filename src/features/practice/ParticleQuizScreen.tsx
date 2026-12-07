import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { convertRomajiAtCursor } from '@/engine'
import { FeedbackBar } from '@/features/practice/FeedbackBar'
import { JAPANESE_TEXT_PATTERN, QuizHeader, REPORT_URL } from '@/features/practice/QuizScreen'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { playCorrectSfx, playTypingSfx, playWrongSfx } from '@/lib/sfx'
import { cn } from '@/lib/utils'

type Engine = ReturnType<typeof useQuizEngine>
type Question = NonNullable<Engine['particleQuestion']>

/** A Particle Question: a real sentence with one Particle blanked out, its reading and its translation; Typed (issue #121) or Choice (issue #122). */
export function ParticleQuizScreen(engine: Engine) {
  const { session, particleQuestion: question, feedback } = engine
  const choices = question?.choices ?? null
  const inputRef = useRef<HTMLInputElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const [inputError, setInputError] = useState(false)

  // The input stays mounted during feedback, so that a phone keeps its keyboard open. Clear it for each new question.
  useEffect(() => {
    if (inputRef.current) inputRef.current.value = ''
    inputRef.current?.focus()
  }, [question])

  // A Choice question has no text field: after the answer, Enter or Space on the focused Next goes on.
  useEffect(() => {
    if (choices && feedback) nextRef.current?.focus()
  }, [choices, feedback])

  // The keys 1–4 pick a choice.
  useEffect(() => {
    if (!choices || feedback) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || !/^[1-4]$/.test(e.key)) return
      e.preventDefault()
      engine.submitAnswer(choices![Number(e.key) - 1])
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [choices, feedback, engine])

  useEffect(() => {
    if (!feedback) return
    if (feedback.correct) playCorrectSfx()
    else playWrongSfx()
  }, [feedback])

  if (!session || !question) return null
  const blank = feedback ? question.particle : '＿'

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (feedback) return engine.proceed()
    const value = inputRef.current?.value.trim()
    if (!value) return
    if (!JAPANESE_TEXT_PATTERN.test(value)) return setInputError(true)
    engine.submitAnswer(value)
  }

  function handleInput(e: React.FormEvent<HTMLInputElement>) {
    if (feedback) return
    playTypingSfx()
    setInputError(false)
    const el = e.currentTarget
    const result = convertRomajiAtCursor(el.value, el.selectionStart ?? el.value.length)
    if (result) {
      el.value = result.value
      el.setSelectionRange(result.cursorPos, result.cursorPos)
    }
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 pt-4 sm:px-6 sm:pt-6">
      <QuizHeader session={session} onEnd={engine.endSession} />

      <div className="space-y-2 rounded-lg border p-4 text-center sm:p-6">
        <p className="text-muted-foreground text-sm">Fill in the missing particle</p>
        <p lang="ja" data-testid="particle-sentence" className="jp-text text-2xl break-words sm:text-3xl">
          {question.ja.slice(0, question.blank[0])}
          <span className="text-blue-ink mx-1 font-semibold">{blank}</span>
          {question.ja.slice(question.blank[1])}
        </p>
        <p lang="ja" data-testid="particle-reading" className="jp-text text-muted-foreground">
          {question.kana.slice(0, question.kanaBlank[0])}
          {blank}
          {question.kana.slice(question.kanaBlank[1])}
        </p>
        <p className="text-muted-foreground text-sm">{question.en}</p>
      </div>

      {feedback && (
        <aside aria-label="Explanation" className="border-border space-y-1 border-l-2 pl-4 text-sm">
          <p>
            <span lang="ja" className="jp-text font-semibold">
              {question.particle}
            </span>
            {question.use ? `: ${question.use}.` : ' is the particle of this sentence.'}
          </p>
          <Link href={`/particles/${question.slug}`} className="underline underline-offset-4">
            See the Particle {question.particle}
          </Link>
        </aside>
      )}

      {/* Sticky above the phone tab bar (h-14), as on the other question screen. */}
      <div className="bg-background sticky bottom-14 mt-auto space-y-3 border-t py-3 md:bottom-0">
        {feedback && <FeedbackBar correct={feedback.correct}>{!feedback.correct && <>Accepted Answer: {question.particle}</>}</FeedbackBar>}
        {choices ? (
          <div role="group" aria-label="Choices" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {choices.map((choice, i) => {
              const mark = feedback && (choice === question.particle ? 'accepted' : feedback.response === choice ? 'picked' : null)
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={!!feedback}
                  onClick={() => engine.submitAnswer(choice)}
                  className={cn(
                    'focus-visible:ring-ring flex min-h-14 items-center gap-3 rounded-md border-2 border-b-4 px-4 py-2 outline-none focus-visible:ring-2',
                    mark === 'accepted' ? 'border-correct bg-correct-tint' : mark === 'picked' ? 'border-destructive bg-wrong-tint' : 'border-input bg-background enabled:hover:bg-accent',
                  )}
                >
                  <span className="text-muted-foreground rounded-sm border px-2 text-sm font-semibold">{i + 1}</span>
                  <span lang="ja" className="jp-text text-xl">
                    {choice}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          // After the answer only the text field is left, so Enter submits the form and goes on.
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Input
              ref={inputRef}
              lang="ja"
              aria-label="Your answer"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint={feedback ? 'next' : 'done'}
              onInput={handleInput}
              aria-invalid={inputError}
              aria-describedby={inputError ? 'answer-error' : undefined}
              className="jp-text text-blue-ink h-12 flex-1 text-xl md:text-xl"
            />
            {!feedback && (
              <Button type="submit" size="lg" className="h-12">
                Check
              </Button>
            )}
          </form>
        )}
        {inputError && (
          <p id="answer-error" role="alert" className="text-destructive text-sm">
            Type the particle in Japanese. Romaji turns into kana as you type.
          </p>
        )}
        <div className="flex items-center justify-between gap-4">
          <a href={reportHref(question)} target="_blank" rel="noreferrer" className="text-muted-foreground text-sm underline underline-offset-4">
            Report a problem
          </a>
          <Button ref={nextRef} type="button" size="lg" disabled={!feedback} onClick={engine.proceed}>
            Next
          </Button>
        </div>
      </div>
    </main>
  )
}

/** A new GitHub issue that names the exact sentence and, in Choice style, its choices. */
function reportHref(question: Question): string {
  const lines = [
    `Particle: ${question.particle}`,
    `Tatoeba sentence: https://tatoeba.org/sentences/show/${question.id}`,
    `Sentence: ${question.ja}`,
    `Translation: ${question.en}`,
    ...(question.choices ? [`Choices: ${question.choices.join(' / ')}`] : []),
    '',
    'What is wrong:',
  ]
  return `${REPORT_URL}?${new URLSearchParams({ title: `Problem with Particle sentence ${question.id}`, body: lines.join('\n') })}`
}
