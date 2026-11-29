import { describe, expect, it } from 'vitest'
import { EMPTY_PROGRESS, formAccuracy, parseBackup, recordReview, recordSession, toBackup, weakPairs, type Progress } from './progress'

function answer(progress: Progress, entry: string, form: string, results: boolean[]): Progress {
  return results.reduce((p, correct) => recordReview(p, entry, form, correct), progress)
}

describe('progress', () => {
  it('counts correct and wrong answers per Word × Form', () => {
    const p = answer(EMPTY_PROGRESS, '書く', 'past', [true, false, true])
    expect(p.reviews['書く::past']).toEqual({ correct: 2, wrong: 1 })
    expect(EMPTY_PROGRESS.reviews).toEqual({})
  })

  it('gives accuracy per Form over all Words', () => {
    let p = answer(EMPTY_PROGRESS, '書く', 'past', [true, false])
    p = answer(p, '食べる', 'past', [true, true])
    p = answer(p, '書く', 'negative', [false])
    expect(formAccuracy(p)).toEqual([
      { form: 'past', correct: 3, wrong: 1, accuracy: 0.75 },
      { form: 'negative', correct: 0, wrong: 1, accuracy: 0 },
    ])
  })

  it('lists Weak Pairs: at least 3 attempts and a wrong answer, weakest first, at most the limit', () => {
    let p = answer(EMPTY_PROGRESS, '書く', 'past', [false, false]) // 2 attempts: not yet a Weak Pair
    p = answer(p, '食べる', 'past', [true, true, true]) // never wrong
    p = answer(p, '見る', 'te-form', [true, false, true]) // 67%
    p = answer(p, '来る', 'negative', [false, false, true]) // 33%
    p = answer(p, '行く', 'past', [true, false, false, true, true, true]) // 67%, more attempts
    expect(weakPairs(p).map((w) => w.entry)).toEqual(['来る', '行く', '見る'])
    expect(weakPairs(p, () => true, 1).map((w) => w.entry)).toEqual(['来る'])
    expect(weakPairs(p, (entry) => entry !== '来る').map((w) => w.entry)).toEqual(['行く', '見る'])
  })

  it('reads back its own backup with the same progress', () => {
    let p = answer(EMPTY_PROGRESS, '書く', 'polite past negative', [true, false])
    p = recordSession(p, { date: '2026-11-29T10:00:00.000Z', correct: 8, totalQuestions: 10, attempts: 13 })
    expect(parseBackup(toBackup(p))).toEqual(p)
  })

  it.each([
    ['broken JSON', '{"app": "jp-verb', 'not valid JSON'],
    ['a foreign JSON file', '{"name": "my-package", "version": "1.0.0"}', 'not a progress backup'],
    ['a newer backup version', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 2, reviews: {}, sessions: [] }), 'Unsupported backup version'],
    ['a negative count', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 1, reviews: { '書く::past': { correct: -1, wrong: 0 } }, sessions: [] }), 'Bad review record'],
    ['a review key without a Form', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 1, reviews: { 書く: { correct: 1, wrong: 0 } }, sessions: [] }), 'Bad review record'],
    ['a bad session date', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 1, reviews: {}, sessions: [{ date: 'yesterday', correct: 1, totalQuestions: 1, attempts: 1 }] }), 'Bad session record'],
  ])('rejects %s', (_name, text, message) => {
    expect(() => parseBackup(text)).toThrow(message)
  })
})
