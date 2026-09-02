import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import { convertRomajiAtCursor } from '@/lib/engine'

type Engine = ReturnType<typeof useQuizEngine>

const JAPANESE_TEXT_PATTERN =
  /^[\u{3040}-\u{309f}\u{30a0}-\u{30ff}\u{3190}-\u{319f}\u{31f0}-\u{31ff}\u{3400}-\u{4dbf}\u{4e00}-\u{9ffc}\u{f900}-\u{faff}\u{ff00}-\u{ffef}]*$/u

export function QuizScreen(engine: Engine) {
  const { session, questionData, feedback, showExplanation } = engine
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!feedback) inputRef.current?.focus()
  }, [feedback, questionData])

  if (!session || !questionData) return null

  const progress = (session.masteredCount / session.totalQuestions) * 100

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (feedback) return
    const value = inputRef.current?.value.trim() ?? ''
    if (!value || !JAPANESE_TEXT_PATTERN.test(value)) return
    engine.submitAnswer(value)
  }

  function handleInput(e: React.FormEvent<HTMLInputElement>) {
    const el = e.currentTarget
    const pos = el.selectionStart ?? el.value.length
    const result = convertRomajiAtCursor(el.value, pos)
    if (result) {
      el.value = result.value
      el.setSelectionRange(result.cursorPos, result.cursorPos)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div className="flex items-center gap-3">
        <Button variant="destructive" size="icon-sm" className="shrink-0" onClick={engine.endSession} aria-label="End session" title="End session">
          <X />
        </Button>
        <Progress value={progress} className="flex-1" />
        <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
          {session.masteredCount} of {session.totalQuestions}
        </span>
      </div>

      {questionData.levelLabels.length > 0 && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {questionData.levelLabels.map((label) => (
            <Badge key={label} variant="secondary">
              {label}
            </Badge>
          ))}
        </div>
      )}

      <div
        className={'rounded-lg p-6 text-center text-white ' + (feedback ? (feedback.correct ? 'bg-emerald-600' : 'bg-red-700') : 'bg-indigo-600')}
      >
        <p className="text-lg">{feedback ? feedback.response : questionData.questionPhrase}</p>
        {!feedback && <p className="jp-text mt-2 text-3xl" dangerouslySetInnerHTML={{ __html: questionData.givenWordHtml }} />}
      </div>

      {!feedback ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            ref={inputRef}
            placeholder="答え"
            autoComplete="off"
            autoCapitalize="off"
            onInput={handleInput}
            className="jp-text border-input w-full rounded-md border px-4 py-3 text-center text-2xl focus:outline-none"
          />
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </form>
      ) : (
        <div className="space-y-4">
          {!feedback.correct && (
            <p className="text-center">
              The correct answer was <span className="jp-text">{questionData.answerPlain.join(' or ')}</span>
            </p>
          )}
          {showExplanation ? (
            <Explanation questionData={questionData} onNext={engine.proceed} />
          ) : (
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={engine.explain}>
                Explain
              </Button>
              <Button onClick={engine.proceed}>Next question</Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Explanation({ questionData, onNext }: { questionData: NonNullable<Engine['questionData']>; onNext: () => void }) {
  const { explanation } = questionData
  return (
    <div className="space-y-4 rounded-lg border p-4 text-left">
      <div>
        <h3 className="font-semibold">Root Word</h3>
        <p>
          <span className="jp-text" dangerouslySetInnerHTML={{ __html: explanation.dictionaryHtml }} /> — meaning: {explanation.meaning}
        </p>
        {explanation.sentenceJp && (
          <>
            <p className="text-muted-foreground jp-text text-sm">{explanation.sentenceJp}</p>
            <p className="text-muted-foreground text-sm">{explanation.sentenceEn}</p>
          </>
        )}
        {explanation.notes && <p className="mt-2 text-sm">{explanation.notes}</p>}
      </div>
      <div>
        <h3 className="font-semibold">1. Recognise the given form</h3>
        <p>
          This is the {explanation.givenTags.join(', ') || 'plain'} form of the {explanation.groupLabel}.
        </p>
      </div>
      <div>
        <h3 className="font-semibold">2. Produce the required form</h3>
        <p>
          The question asked for the <strong>{explanation.transformPhrase}</strong> version, giving the {explanation.answerTags.join(', ')} form:{' '}
          <span className="jp-text">{questionData.answerPlain.join(' or ')}</span>
        </p>
        {questionData.isTrick && <p className="text-muted-foreground text-sm italic">This was a trick question — the form was already correct.</p>}
      </div>
      <Button onClick={onNext} className="w-full">
        OK, next question
      </Button>
    </div>
  )
}
