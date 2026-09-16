import { describe, expect, it } from 'vitest'
import { buildSentenceContext } from './sentenceContext'

// Deterministic RNG so slot selection is reproducible in tests.
function seededRng(seed: number) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

describe('buildSentenceContext', () => {
  it('never leaves the blank with zero context, across many seeds', () => {
    for (let seed = 0; seed < 100; seed++) {
      const context = buildSentenceContext('negative', 'kanji-paren', seededRng(seed))
      expect(context.before.length).toBeGreaterThan(0)
    }
  })

  it('always ends `before` with a trailing 、 right before the blank', () => {
    for (let seed = 0; seed < 50; seed++) {
      const context = buildSentenceContext('past', 'kanji-paren', seededRng(seed))
      expect(context.before.endsWith('、')).toBe(true)
    }
  })

  it('always ends `after` with a closing 。', () => {
    for (let seed = 0; seed < 50; seed++) {
      const context = buildSentenceContext('past', 'kanji-paren', seededRng(seed))
      expect(context.after.endsWith('。')).toBe(true)
    }
  })

  it('appends the desire-specific tail for the "desire" transformation type', () => {
    const context = buildSentenceContext('desire', 'kanji-paren', seededRng(1))
    expect(context.after).toBe('と思っている。')
  })

  it('appends the progressive-specific tail for the "progressive" transformation type', () => {
    const context = buildSentenceContext('progressive', 'kanji-paren', seededRng(1))
    expect(context.after).toBe('ところです。')
  })

  it('uses a bare 。 (no extra tail) for a type with no special tail, e.g. "negative"', () => {
    const context = buildSentenceContext('negative', 'kanji-paren', seededRng(1))
    expect(context.after).toBe('。')
  })

  it('produces varied output across different seeds (not the same sentence every time)', () => {
    const outputs = new Set(Array.from({ length: 30 }, (_, i) => buildSentenceContext('past', 'kanji-paren', seededRng(i)).before))
    expect(outputs.size).toBeGreaterThan(1)
  })

  it('defaults to Math.random when no rng is supplied, and still produces a valid result', () => {
    const context = buildSentenceContext('past', 'kanji-paren')
    expect(context.before.endsWith('、')).toBe(true)
    expect(context.after).toBe('。')
  })

  describe('displayMode', () => {
    // rng() => 0 deterministically picks index 0 of every pool it touches, and includes every
    // optional slot (0 < 0.4), so `before` always starts with the first SUBJECTS entry: 私は.
    it('kanji mode shows plain kanji, no reading', () => {
      const context = buildSentenceContext('negative', 'kanji', () => 0)
      expect(context.before.startsWith('私は')).toBe(true)
    })

    it('kana mode shows the reading only, no kanji', () => {
      const context = buildSentenceContext('negative', 'kana', () => 0)
      expect(context.before.startsWith('わたしは')).toBe(true)
      expect(context.before).not.toContain('私')
    })

    it('kanji-paren mode annotates the kanji with its reading, e.g. 私(わたし)は', () => {
      const context = buildSentenceContext('negative', 'kanji-paren', () => 0)
      expect(context.before.startsWith('私(わたし)は')).toBe(true)
    })
  })

  it('never stacks more than one of time/reason/frequency in the same sentence (regression)', () => {
    // Reported bug: independent picks let time+reason+frequency all land in one sentence at
    // once, e.g. "Because I got hungry, Last month, Always, The teacher ___." - nonsensical, and
    // the reason fragment's own trailing comma collided with the join separator's comma too.
    for (let seed = 0; seed < 200; seed++) {
      const { translation } = buildSentenceContext('past', 'kanji-paren', seededRng(seed))
      expect(translation).not.toMatch(/,\s*,/) // no double comma
      expect(translation.split(',').length).toBeLessThanOrEqual(2) // at most one leading clause
    }
  })

  describe('translation', () => {
    it('is a distinct English gloss of the sentence, independent of the word/verb meaning', () => {
      const context = buildSentenceContext('negative', 'kanji-paren', () => 0)
      expect(context.translation).toContain('___') // the blank placeholder
      expect(context.translation).toMatch(/^[A-Z]/) // sentence-cased
      expect(context.translation.endsWith('.')).toBe(true)
    })

    it('defaults the subject to "I" when no subject fragment was picked', () => {
      // Precise rng sequence: skip subject, skip time, include manner (pick index 0 = "alone"),
      // skip reason, skip frequency. Manner alone being present means the "never leave the blank
      // empty" fallback doesn't kick in either, so this exercises the plain "no subject" case.
      let i = 0
      const values = [0.5, 0.5, 0.1, 0, 0.5, 0.5]
      const rng = () => values[Math.min(i++, values.length - 1)]

      const context = buildSentenceContext('negative', 'kanji-paren', rng)
      expect(context.translation).toBe('I ___ alone.')
    })

    it('lower-cases a non-"I" subject when a lead clause pushes it out of sentence-initial position', () => {
      // Precise rng sequence: include subject (index 4 = "Everyone"), include lead (pool 0 =
      // TIMES, item 0 = "Yesterday"), skip manner.
      let i = 0
      const values = [0.1, 0.45, 0.1, 0.1, 0.05, 0.5]
      const rng = () => values[Math.min(i++, values.length - 1)]

      const context = buildSentenceContext('negative', 'kanji-paren', rng)
      expect(context.translation).toBe('Yesterday, everyone ___.')
    })

    it('still capitalizes "I" itself even when pushed out of sentence-initial position', () => {
      // rng() => 0 picks subject index 0 ("I") and a lead fragment too (see displayMode tests above).
      const context = buildSentenceContext('negative', 'kanji-paren', () => 0)
      expect(context.translation.includes(', I ___')).toBe(true)
      expect(context.translation).not.toContain(', i ___')
    })
  })
})
