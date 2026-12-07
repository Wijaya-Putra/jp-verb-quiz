import { beforeAll, describe, expect, it } from 'vitest'
import { buildSentenceQuestion, DROP, starSlot } from './sentence-building.mjs'
import { makeTokenizer } from './reading.mjs'

describe('starSlot (issue #126)', () => {
  const share = (level) => {
    const counts = [0, 0, 0, 0, 0]
    for (let i = 0; i < 2000; i++) counts[starSlot(`${level}-sentence-building-${i}`, level)]++
    return counts.map((n) => n / 2000)
  }

  it('puts the ★ in slot 3 for about 85–90% of items and in slot 2 for the rest at N3–N5, never in slot 1 or 4', () => {
    for (const level of ['N5', 'N4', 'N3']) {
      const [, s1, s2, s3, s4] = share(level)
      expect(s1 + s4).toBe(0)
      expect(s3).toBeGreaterThan(0.84)
      expect(s3).toBeLessThan(0.91)
      expect(s2).toBeCloseTo(1 - s3)
    }
  })

  it('uses slots 1 and 4 only rarely, at N1–N2', () => {
    for (const level of ['N2', 'N1']) {
      const [, s1, s2, s3, s4] = share(level)
      expect(s3).toBeGreaterThan(0.84)
      expect(s3).toBeLessThan(0.91)
      expect(s2).toBeGreaterThan(0.06)
      expect(s1).toBeGreaterThan(0)
      expect(s4).toBeGreaterThan(0)
      expect(s1 + s4).toBeLessThan(0.06)
    }
  })
})

describe('buildSentenceQuestion (issue #126)', () => {
  let tokenize
  beforeAll(async () => {
    tokenize = await makeTokenizer()
  }, 60_000)
  const PATTERN = { slug: 'bakari', level: 'N4', pattern: '〜たばかり', meaning: 'just did', re: /たばかり/ }
  const SENTENCE = { id: 5, ja: '私はこの本を読み始めたばかりです。', en: 'I have just started reading this book.' }
  const build = (extra = {}) => buildSentenceQuestion({ pattern: PATTERN, sentence: SENTENCE, level: 'N4', tokens: tokenize(SENTENCE.ja), easyKanji: new Set('私本読始'), ...extra })

  it('cuts the sentence into 4 pieces around the pattern; in the original order, the ★ piece is the answer', () => {
    const q = build()
    expect(q).toMatchObject({ level: 'N4', type: 'sentence-building', source: 'generated', tatoeba: 5 })
    const slots = q.stem.filter((p) => p.slot)
    expect(slots).toHaveLength(4)
    const star = slots.findIndex((p) => p.slot === 'star')
    expect(star).toBe(starSlot(q.id, 'N4') - 1)
    // Put back in the original order, the pieces give the original sentence.
    const pieces = q.order.map((i) => q.choices[i])
    expect(pieces).toEqual(['この', '本を', '読み始めた', 'ばかりです'])
    let n = 0
    expect(q.stem.map((p) => (p.slot ? pieces[n++] : p.text)).join('')).toBe(SENTENCE.ja)
    expect(q.choices[q.answer]).toBe(pieces[star])
    expect(q.choices).not.toEqual(pieces)
    expect(q.explanation).toContain(SENTENCE.ja)
  })

  it('gives no question when 2 pieces can trade places, such as 2 phrases that end in a case particle', () => {
    const sentence = { id: 6, ja: '私は日本の文化について友達と話しました。', en: 'x' }
    const pattern = { ...PATTERN, re: /について/ }
    expect(build({ sentence, pattern, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.free })
  })

  it('counts a bare noun and an adverb as pieces that can move', () => {
    const sentence = { id: 8, ja: 'もう５分早く家を出ていればよかったのだが。', en: 'x' }
    const pattern = { ...PATTERN, re: /ばよかった/ }
    expect(build({ sentence, pattern, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.free })
  })

  it('gives no question when 2 modifiers of one noun can trade places', () => {
    const sentence = { id: 7, ja: '兄は日本の古い大学を出たばかりです。', en: 'x' }
    const pattern = { ...PATTERN, re: /の古い/ }
    expect(build({ sentence, pattern, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.free })
    const other = { id: 9, ja: 'これはあくまで私の個人的な意見です。', en: 'x' }
    expect(build({ sentence: other, pattern: { ...PATTERN, re: /あくまで/ }, tokens: tokenize(other.ja) })).toEqual({ reason: DROP.free })
  })

  it('gives no question when 2 〜の phrases can trade places', () => {
    const sentence = { id: 11, ja: '私はドイツ語の授業の後で疲れてるのよ。', en: 'x' }
    expect(build({ sentence, pattern: { ...PATTERN, re: /の後で/ }, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.free })
  })

  it('keeps a modifier before a dependent noun, where the order is fixed (ユリのような花)', () => {
    const sentence = { id: 10, ja: '私はバラやユリのような花が好きです。', en: 'x' }
    const q = build({ sentence, pattern: { ...PATTERN, re: /のような/ }, tokens: tokenize(sentence.ja) })
    expect(q.order.map((i) => q.choices[i])).toEqual(['ユリの', 'ような', '花が', '好きです'])
  })

  it('gives no question for a sentence without the pattern', () => {
    expect(build({ pattern: { ...PATTERN, re: /ために/ } })).toEqual({ reason: DROP.match })
  })
})
