'use client'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { convertRomajiAtCursor } from '@/engine'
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
    <Card className="w-full max-w-md text-left">
      <CardContent className="space-y-4">
        <p className="text-muted-foreground text-sm">
          Make the <span className="text-foreground font-semibold">{sample.form}</span> form of
        </p>
        <p className="text-3xl font-semibold">
          {sample.word} <span className="text-muted-foreground text-lg font-normal">({sample.reading})</span>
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
            onChange={(e) => {
              const pos = e.target.selectionStart ?? e.target.value.length
              const converted = convertRomajiAtCursor(e.target.value, pos)
              setAnswer(converted ? converted.value : e.target.value)
            }}
          />
          <Button type="submit">{result === null ? 'Check' : 'Next'}</Button>
        </form>
        <p aria-live="polite" className="min-h-5 text-sm">
          {result === true && <span className="text-emerald-600">Correct!</span>}
          {result === false && <span className="text-destructive">Not quite. The answer is {sample.answers[0]}.</span>}
        </p>
      </CardContent>
    </Card>
  )
}
