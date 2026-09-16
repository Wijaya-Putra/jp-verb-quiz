import { Volume2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { AnswerList } from '@/components/AnswerList'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import { convertRomajiAtCursor } from '@/lib/engine'
import { playCorrectSfx, playTypingSfx, playWrongSfx } from '@/lib/sfx'

function playPronunciation(url: string) {
  // play() returns a Promise that rejects on a broken/unreachable URL - but some environments
  // (jsdom in tests) don't return a Promise at all, so guard with ?. rather than assuming one.
  new Audio(url).play()?.catch(() => {})
}

type Engine = ReturnType<typeof useQuizEngine>

const JAPANESE_TEXT_PATTERN =
  /^[\u{3040}-\u{309f}\u{30a0}-\u{30ff}\u{3190}-\u{319f}\u{31f0}-\u{31ff}\u{3400}-\u{4dbf}\u{4e00}-\u{9ffc}\u{f900}-\u{faff}\u{ff00}-\u{ffef}]*$/u

export function QuizScreen(engine: Engine) {
  const { session, questionData, feedback, showHint } = engine
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!feedback) inputRef.current?.focus()
  }, [feedback, questionData])

  useEffect(() => {
    if (!feedback) return
    if (feedback.correct) playCorrectSfx()
    else playWrongSfx()
  }, [feedback])

  // Accessibility: once feedback is showing, Tab or Enter advances straight to
  // the next question instead of requiring a mouse click (or first tabbing to
  // find the "next question" button), so keyboard-only users stay unblocked.
  useEffect(() => {
    if (!feedback) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault()
        engine.proceed()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [feedback, engine])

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
    playTypingSfx()
    const el = e.currentTarget
    const pos = el.selectionStart ?? el.value.length
    const result = convertRomajiAtCursor(el.value, pos, questionData!.isKatakana)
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
        <p className="text-lg">
          <HighlightedPhrase phrase={questionData.questionPhrase} highlight={questionData.questionHighlight} />
        </p>
        <p className="jp-text mt-2 text-3xl" dangerouslySetInnerHTML={{ __html: questionData.givenWordHtml }} />
        {engine.options.flags.sentence_context && (
          <>
            <p className="jp-text mt-3 text-lg text-white/90">
              <ContextSentence context={questionData.sentenceContext} />
            </p>
            {/* The sentence's own gloss - deliberately separate from the word's meaning below,
                since "swim" and "Yesterday, I ___ alone." are two different translations. */}
            <p className="mt-1 text-sm text-white/70 italic">{questionData.sentenceContext.translation}</p>
          </>
        )}
        <p className="mt-2 text-sm text-white/80">{questionData.explanation.meaning}</p>
      </div>

      {!feedback ? (
        <div className="space-y-3">
          {showHint && <Hint questionData={questionData} />}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              ref={inputRef}
              placeholder="答え"
              aria-label="Your answer"
              autoComplete="off"
              autoCapitalize="off"
              onInput={handleInput}
              className="jp-text border-input w-full rounded-md border px-4 py-3 text-center text-2xl focus:outline-none"
            />
            <div className="flex gap-3">
              <Button type="button" variant="outline" className="shrink-0" onClick={engine.toggleHint}>
                {showHint ? 'Hide hint' : 'Hint'}
              </Button>
              <Button type="submit" className="flex-1">
                Submit
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <div className="space-y-4">
          <AnswerComparison questionData={questionData} feedback={feedback} />
          <Explanation questionData={questionData} onNext={engine.proceed} />
        </div>
      )}
    </div>
  )
}

/** Bolds the `highlight` substring within `phrase`, e.g. "convert the following to the **present tense**". */
function HighlightedPhrase({ phrase, highlight }: { phrase: string; highlight: string }) {
  const idx = highlight ? phrase.indexOf(highlight) : -1
  if (idx === -1) return <>{phrase}</>
  return (
    <>
      {phrase.slice(0, idx)}
      <strong>{highlight}</strong>
      {phrase.slice(idx + highlight.length)}
    </>
  )
}

/** Renders a fill-in-the-blank context sentence, e.g. "私は昨日、＿＿＿。" - the blank is purely
 * visual, the answer still goes in the same input box as always. */
function ContextSentence({ context }: { context: NonNullable<Engine['questionData']>['sentenceContext'] }) {
  return (
    <>
      {context.before}
      <span className="mx-1 inline-block min-w-12 border-b-2 border-white/70">&nbsp;</span>
      {context.after}
    </>
  )
}

function Hint({ questionData }: { questionData: NonNullable<Engine['questionData']> }) {
  const { explanation } = questionData
  return (
    <div className="space-y-2 rounded-lg border p-4 text-left text-sm">
      <p>
        This word is a <strong>{explanation.groupLabel}</strong>.
      </p>
      <p>{explanation.conversionHint}</p>
    </div>
  )
}

function AnswerComparison({
  questionData,
  feedback,
}: {
  questionData: NonNullable<Engine['questionData']>
  feedback: NonNullable<Engine['feedback']>
}) {
  return (
    <div className="space-y-1 rounded-lg border p-4 text-center">
      <p>
        <span className="text-muted-foreground">Your answer: </span>
        <span className="jp-text">{feedback.response}</span>
      </p>
      <p>
        <span className="text-muted-foreground">Correct answer: </span>
        <AnswerList answers={questionData.answerReadingHtml} />
      </p>
    </div>
  )
}

function Explanation({ questionData, onNext }: { questionData: NonNullable<Engine['questionData']>; onNext: () => void }) {
  const { explanation } = questionData
  return (
    <div className="space-y-4 rounded-lg border p-4 text-left">
      <div>
        <h3 className="font-semibold">Root Word</h3>
        <p className="flex items-center gap-1.5">
          <span className="jp-text" dangerouslySetInnerHTML={{ __html: explanation.dictionaryHtml }} />
          {explanation.audio && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => playPronunciation(explanation.audio)}
              aria-label="Play pronunciation"
              title="Play pronunciation"
            >
              <Volume2 />
            </Button>
          )}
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
          The question asked for the <strong>{explanation.transformPhrase}</strong> version, giving the {explanation.answerTags.join(', ')} form:
        </p>
        <p>
          <AnswerList answers={questionData.answerReadingHtml} />
        </p>
        {questionData.isTrick && <p className="text-muted-foreground text-sm italic">This was a trick question — the form was already correct.</p>}
      </div>
      <Button onClick={onNext} className="w-full">
        OK, next question
      </Button>
    </div>
  )
}
