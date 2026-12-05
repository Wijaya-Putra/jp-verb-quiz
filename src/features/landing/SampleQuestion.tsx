'use client'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { convertRomajiAtCursor } from '@/engine'
import { FeedbackBar } from '@/features/practice/FeedbackBar'
import type { SampleQuestion as Sample } from './sampleQuestions'

export function SampleQuestion({ samples }: { samples: Sample[] }) {
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const sample = samples[index]

  function submit(e: FormEvent) {
    e.preventDefault()
    if (result !== null) return next()
    setResult(sample.answers.includes(answer.trim()))
  }

  function next() {
    setIndex((index + 1) % samples.length)
    setAnswer('')
    setResult(null)
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-4 text-center">
      <p className="text-muted-foreground text-sm">
        Make the <span className="text-foreground font-semibold">{sample.form}</span> form of
      </p>
      <p className="text-3xl font-semibold">
        <span className="jp-text" lang="ja">
          {sample.word}
        </span>{' '}
        <span className="jp-text text-muted-foreground text-lg font-normal" lang="ja">
          ({sample.reading})
        </span>
      </p>
      <p className="text-muted-foreground text-sm">{sample.meaning}</p>
      <form onSubmit={submit} className="flex gap-2">
        <Input
          aria-label="Your answer"
          placeholder="Type in romaji or kana"
          value={answer}
          readOnly={result !== null}
          autoComplete="off"
          autoCapitalize="off"
          className="jp-text text-blue-ink"
          onChange={(e) => {
            const pos = e.target.selectionStart ?? e.target.value.length
            const converted = convertRomajiAtCursor(e.target.value, pos)
            setAnswer(converted ? converted.value : e.target.value)
          }}
        />
        <Button type="submit">{result === null ? 'Check' : 'Next'}</Button>
      </form>
      {/* min-h keeps the page from jumping when the bar appears. */}
      <div className="min-h-11">
        {result !== null && (
          <FeedbackBar correct={result}>
            {!result && (
              <>
                Accepted Answer:{' '}
                <span className="jp-text" lang="ja">
                  {sample.answers[0]}
                </span>
              </>
            )}
          </FeedbackBar>
        )}
      </div>
    </div>
  )
}
