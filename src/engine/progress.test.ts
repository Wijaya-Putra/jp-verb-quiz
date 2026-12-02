import { describe, expect, it } from 'vitest'
import { EMPTY_PROGRESS, formAccuracy, parseBackup, practiceDays, recordReview, recordSession, reviewSchedule, toBackup, weakPairs, type Progress } from './progress'

function answer(progress: Progress, entry: string, form: string, results: boolean[]): Progress {
  return results.reduce((p, correct) => recordReview(p, entry, form, correct), progress)
}

describe('progress', () => {
  it('counts correct and wrong answers per Word × Form', () => {
    const p = answer(EMPTY_PROGRESS, '書く', 'past', [true, false, true])
    expect(p.reviews['書く::past']).toMatchObject({ correct: 2, wrong: 1 })
    expect(EMPTY_PROGRESS.reviews).toEqual({})
  })

  describe('Review schedule (issue #27)', () => {
    const t0 = new Date('2026-12-01T09:00:00.000Z')
    const days = (n: number) => new Date(t0.getTime() + n * 24 * 60 * 60 * 1000)

    it('a first correct answer makes the Review due in 1 day; a first wrong answer makes it due now', () => {
      expect(recordReview(EMPTY_PROGRESS, '書く', 'past', true, t0).reviews['書く::past']).toEqual({ correct: 1, wrong: 0, interval: 1, due: days(1).toISOString() })
      expect(recordReview(EMPTY_PROGRESS, '書く', 'past', false, t0).reviews['書く::past']).toEqual({ correct: 0, wrong: 1, interval: 0, due: t0.toISOString() })
    })

    it('a run of correct answers, each on its due date, doubles the delay', () => {
      let p = EMPTY_PROGRESS
      let now = t0
      const intervals: number[] = []
      for (let i = 0; i < 5; i++) {
        p = recordReview(p, '書く', 'past', true, now)
        intervals.push(p.reviews['書く::past'].interval)
        now = new Date(p.reviews['書く::past'].due)
      }
      expect(intervals).toEqual([1, 2, 4, 8, 16])
    })

    it('a correct answer before the due date keeps the schedule', () => {
      const p = recordReview(EMPTY_PROGRESS, '書く', 'past', true, t0)
      expect(recordReview(p, '書く', 'past', true, days(0.5)).reviews['書く::past']).toEqual({ correct: 2, wrong: 0, interval: 1, due: days(1).toISOString() })
    })

    it('a wrong answer after a long delay resets the delay', () => {
      let p = EMPTY_PROGRESS
      for (const day of [0, 1, 3, 7, 15]) p = recordReview(p, '書く', 'past', true, days(day))
      expect(p.reviews['書く::past'].interval).toBe(16)
      p = recordReview(p, '書く', 'past', false, days(31))
      expect(p.reviews['書く::past']).toMatchObject({ interval: 0, due: days(31).toISOString() })
      expect(recordReview(p, '書く', 'past', true, days(31)).reviews['書く::past']).toMatchObject({ interval: 1, due: days(32).toISOString() })
    })

    it('lists the due Reviews, most overdue first, and the next due date', () => {
      let p = recordReview(EMPTY_PROGRESS, '書く', 'past', true, t0) // due day 1
      p = recordReview(p, '見る', 'negative', false, t0) // due day 0
      p = recordReview(p, '来る', 'past', true, days(2)) // due day 3
      expect(reviewSchedule(p, days(2))).toEqual({
        due: [
          { entry: '見る', form: 'negative' },
          { entry: '書く', form: 'past' },
        ],
        next: days(3).toISOString(),
      })
      expect(reviewSchedule(p, days(2), (entry) => entry !== '見る').due).toEqual([{ entry: '書く', form: 'past' }])
      expect(reviewSchedule(EMPTY_PROGRESS, t0)).toEqual({ due: [], next: null })
    })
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
    ['a newer backup version', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 3, reviews: {}, sessions: [] }), 'Unsupported backup version'],
    ['an old backup without the Review schedule', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 1, reviews: {}, sessions: [] }), 'Unsupported backup version'],
    ['a negative count', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 2, reviews: { '書く::past': { correct: -1, wrong: 0, interval: 0, due: '2026-12-01T00:00:00.000Z' } }, sessions: [] }), 'Bad review record'],
    ['a review without a due date', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 2, reviews: { '書く::past': { correct: 1, wrong: 0, interval: 1 } }, sessions: [] }), 'Bad review record'],
    ['a review key without a Form', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 2, reviews: { 書く: { correct: 1, wrong: 0, interval: 1, due: '2026-12-01T00:00:00.000Z' } }, sessions: [] }), 'Bad review record'],
    ['a bad session date', JSON.stringify({ app: 'jp-verb-quiz-progress', version: 2, reviews: {}, sessions: [{ date: 'yesterday', correct: 1, totalQuestions: 1, attempts: 1 }] }), 'Bad session record'],
  ])('rejects %s', (_name, text, message) => {
    expect(() => parseBackup(text)).toThrow(message)
  })
})

describe('practiceDays (issue #79)', () => {
  const session = (date: Date) => ({ date: date.toISOString(), correct: 1, totalQuestions: 1, attempts: 1 })
  const withSessions = (...dates: Date[]) => dates.reduce((p, d) => recordSession(p, session(d)), EMPTY_PROGRESS)

  it('gives no days for no sessions', () => {
    expect(practiceDays(EMPTY_PROGRESS)).toEqual([])
  })

  it('gives one day for two sessions on one local day', () => {
    expect(practiceDays(withSessions(new Date(2026, 10, 29, 0, 5), new Date(2026, 10, 29, 23, 55)))).toEqual(['2026-11-29'])
  })

  it('gives two days for sessions on two days, the earliest first', () => {
    expect(practiceDays(withSessions(new Date(2026, 11, 1, 9), new Date(2026, 10, 30, 9)))).toEqual(['2026-11-30', '2026-12-01'])
  })
})
