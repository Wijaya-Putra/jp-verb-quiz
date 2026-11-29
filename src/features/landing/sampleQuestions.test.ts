import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import type { Rules, WordsMap } from '@/engine'
import { buildSampleQuestions } from './sampleQuestions'

describe('buildSampleQuestions', () => {
  const samples = buildSampleQuestions(wordsData as unknown as WordsMap, rulesData as unknown as Rules)

  it('takes the Accepted Answers from the engine, in kanji and in kana', () => {
    expect(samples[0]).toMatchObject({ word: '食べる', form: 'past' })
    expect(samples[0].answers).toEqual(expect.arrayContaining(['食べた', 'たべた']))
    expect(samples.find((s) => s.word === '行く')!.answers).toEqual(expect.arrayContaining(['行って', 'いって']))
  })

  it('gives every sample at least one answer', () => {
    for (const sample of samples) expect(sample.answers.length).toBeGreaterThan(0)
  })
})
