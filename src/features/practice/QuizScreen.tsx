import { Check, Volume2, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AnswerList } from '@/features/practice/AnswerList'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { convertRomajiAtCursor, MEANING } from '@/engine'
import { speak, useJapaneseVoice } from '@/features/practice/useJapaneseVoice'
import { playCorrectSfx, playTypingSfx, playWrongSfx } from '@/lib/sfx'

type Engine = ReturnType<typeof useQuizEngine>

const JAPANESE_TEXT_PATTERN =
  /^[\u{3040}-\u{309f}\u{30a0}-\u{30ff}\u{3190}-\u{319f}\u{31f0}-\u{31ff}\u{3400}-\u{4dbf}\u{4e00}-\u{9ffc}\u{f900}-\u{faff}\u{ff00}-\u{ffef}]*$/u

export function QuizScreen(engine: Engine) {
  const { session, questionData, feedback, showHint } = engine
  const inputRef = useRef<HTMLInputElement>(null)
  const [inputError, setInputError] = useState(false)

  // The input stays mounted during feedback, so that a phone keeps its keyboard open. Clear it for each new question.
  useEffect(() => {
    if (inputRef.current) inputRef.current.value = ''
  }, [questionData])

  useEffect(() => {
    inputRef.current?.focus()
  }, [feedback, questionData, showHint])

  useEffect(() => {
    if (!feedback) return
    if (feedback.correct) playCorrectSfx()
    else playWrongSfx()
  }, [feedback])

  // Accessibility: once feedback is showing, Enter advances straight to the next
  // question without a mouse click. Tab keeps its normal job (reaching the audio
  // and End-session buttons), and Enter on a focused button keeps its own action.
  useEffect(() => {
    if (!feedback) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Enter' || (e.target instanceof Element && e.target.closest('button'))) return
      e.preventDefault()
      engine.proceed()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [feedback, engine])

  if (!session || !questionData) return null

  const progress = (session.masteredCount / session.totalQuestions) * 100

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (feedback) {
      engine.proceed()
      return
    }
    // romaji-assist only turns "n" into ん once the next letter arrives, so a final "n" is still raw
    const value = (inputRef.current?.value.trim() ?? '').replace(/n$/, questionData!.isKatakana ? 'ン' : 'ん')
    if (!value) return
    if (!JAPANESE_TEXT_PATTERN.test(value)) {
      setInputError(true)
      return
    }
    engine.submitAnswer(value)
  }

  function handleInput(e: React.FormEvent<HTMLInputElement>) {
    if (feedback) return
    playTypingSfx()
    setInputError(false)
    const el = e.currentTarget
    const pos = el.selectionStart ?? el.value.length
    const result = convertRomajiAtCursor(el.value, pos, questionData!.isKatakana)
    if (result) {
      el.value = result.value
      el.setSelectionRange(result.cursorPos, result.cursorPos)
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 pt-4 sm:px-6 sm:pt-6">
      <div className="flex items-center gap-3">
        <Button variant="destructive" size="icon" className="shrink-0" onClick={engine.endSession} aria-label="End session" title="End session">
          <X />
        </Button>
        <Progress value={progress} className="flex-1" aria-label="Progress" />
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
        className={'rounded-lg p-4 text-center text-white sm:p-6 ' + (feedback ? (feedback.correct ? 'bg-emerald-600' : 'bg-red-700') : 'bg-indigo-600')}
      >
        <p className="sm:text-lg">
          <HighlightedPhrase phrase={questionData.questionPhrase} highlight={questionData.questionHighlight} />
        </p>
        <p className="jp-text mt-2 text-3xl break-words" dangerouslySetInnerHTML={{ __html: questionData.givenWordHtml }} />
        <p className="mt-2 text-sm text-white/80">{questionData.explanation.meaning}</p>
        {questionData.sentence && (
          <div className="mt-3 border-t border-white/20 pt-3" data-testid="example-sentence">
            <span className="rounded bg-white/15 px-2 py-0.5 text-xs">{questionData.sentence.formLabel}</span>
            <p className="jp-text mt-2 text-xl">
              {questionData.sentence.before}
              <span className="mx-1 inline-block min-w-16 border-b-2 border-white/70" aria-label="blank">
                {feedback ? questionData.sentence.blank : ' '}
              </span>
              {questionData.sentence.after}
            </p>
            <p className="mt-1 text-sm text-white/80">{questionData.sentence.en}</p>
          </div>
        )}
      </div>

      {feedback ? <Explanation questionData={questionData} /> : showHint && <Hint questionData={questionData} />}

      {/* Sticky at the bottom: with interactive-widget=resizes-content (app/layout.tsx), the bottom is right above the phone keyboard. */}
      <div className="bg-background sticky bottom-0 mt-auto space-y-3 border-t py-3">
        {feedback && <AnswerComparison questionData={questionData} feedback={feedback} />}
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            ref={inputRef}
            lang="ja"
            placeholder="答え"
            aria-label="Your answer"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint={feedback ? 'next' : 'done'}
            onInput={handleInput}
            aria-invalid={inputError}
            aria-describedby={inputError ? 'answer-error' : undefined}
            className="jp-text h-14 text-center text-2xl md:text-2xl"
          />
          {inputError && (
            <p id="answer-error" role="alert" className="text-sm text-red-700 dark:text-red-400">
              Type your answer in Japanese (kana or kanji). Romaji turns into kana as you type.
            </p>
          )}
          {feedback ? (
            <Button type="submit" size="lg" className="w-full">
              OK, next question
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button type="button" variant="outline" size="lg" className="shrink-0" onClick={engine.toggleHint}>
                {showHint ? 'Hide hint' : 'Hint'}
              </Button>
              <Button type="submit" size="lg" className="flex-1">
                Submit
              </Button>
            </div>
          )}
        </form>
      </div>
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
    <div role="status" className="space-y-1 text-center">
      <p className={'flex items-center justify-center gap-1.5 font-semibold ' + (feedback.correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400')}>
        {feedback.correct ? <Check className="size-4" aria-hidden /> : <X className="size-4" aria-hidden />}
        {feedback.correct ? 'Correct' : 'Not quite'}
      </p>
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

function Explanation({ questionData }: { questionData: NonNullable<Engine['questionData']> }) {
  const { explanation } = questionData
  const voice = useJapaneseVoice()
  return (
    <div className="space-y-4 rounded-lg border p-4 text-left">
      <div>
        <h3 className="font-semibold">Root Word</h3>
        <p className="flex items-center gap-1.5">
          <span className="jp-text" dangerouslySetInnerHTML={{ __html: explanation.dictionaryHtml }} />
          {voice && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => speak(explanation.reading, voice)}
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
      {questionData.spec.transformation.type === MEANING ? (
        <div>
          <h3 className="font-semibold">Accepted Answers</h3>
          <p>
            <AnswerList answers={questionData.answerReadingHtml} />
          </p>
        </div>
      ) : (
        <FormSteps questionData={questionData} />
      )}
    </div>
  )
}

/** Steps 1 and 2 of the explanation: from the given Form to the asked Form. */
function FormSteps({ questionData }: { questionData: NonNullable<Engine['questionData']> }) {
  const { explanation } = questionData
  return (
    <>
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
        {explanation.rule && (
          <p className="mt-2 text-sm">
            <span className="text-muted-foreground">Rule: </span>
            {explanation.rule.exception && <Badge variant="secondary" className="mr-1.5">Exception</Badge>}
            <span className="jp-text">{explanation.rule.text}</span>{' '}
            <Link href={explanation.rule.guideHref} className="underline underline-offset-4">
              See the Guide
            </Link>
          </p>
        )}
        {questionData.isTrick && <p className="text-muted-foreground text-sm italic">This was a trick question — the form was already correct.</p>}
      </div>
    </>
  )
}
