import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { calculateAllConjugations, calculateAllReadingConjugations } from './conjugate'
import { meaningQuizSpecs } from './meaningQuiz'
import { buildQuestionPool, DEFAULT_OPTIONS } from './options'
import { buildQuestionData } from './renderQuestion'
import type { Rules, WordsMap } from './types'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules
const conjugations = calculateAllConjugations(words, rules)
const readings = calculateAllReadingConjugations(words, rules)

const meaningQuestion = (entry: string) => {
  const spec = meaningQuizSpecs(words, [entry], DEFAULT_OPTIONS)[0]
  return buildQuestionData(spec, words, conjugations, DEFAULT_OPTIONS, Math.random, readings, rules)
}

describe('Meaning Quiz (issue #28)', () => {
  it('"to eat" accepts 食べる and たべる', () => {
    const q = meaningQuestion('食べる')
    expect(q.givenWordHtml).toBe('to eat')
    expect(q.answerKanji).toContain('食べる')
    expect(q.answerKana).toContain('たべる')
  })

  it('accepts every Word with the same English meaning', () => {
    expect(words['食う'].meaning).toBe(words['食べる'].meaning)
    const q = meaningQuestion('食べる')
    expect(q.answerKanji).toEqual(expect.arrayContaining(['食べる', '食う']))
    expect(q.answerKana).toEqual(expect.arrayContaining(['たべる', 'くう']))
    expect(meaningQuestion('食う').answerKanji).toContain('食べる')
  })

  it('asks one question per Word in the Quiz Pool, after the Word filters', () => {
    const pool = buildQuestionPool(words, DEFAULT_OPTIONS)
    const specs = meaningQuizSpecs(words, pool, DEFAULT_OPTIONS)
    expect(specs.length).toBeGreaterThan(0)
    expect(new Set(specs.map((s) => s.entry)).size).toBe(specs.length)
    // DEFAULT_OPTIONS leaves N1 off.
    expect(specs.every((s) => !words[s.entry].tags.includes('n1') || words[s.entry].tags.some((t) => ['n5', 'n4', 'n3'].includes(t)))).toBe(true)
  })
})
