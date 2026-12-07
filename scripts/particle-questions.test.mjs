import { beforeAll, describe, expect, it } from 'vitest'
import { DROP, markBlank, pickQuestions } from './particle-questions.mjs'
import { makeTokenizer } from './reading.mjs'

const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'でも', 'も', 'へ', 'と', 'から', 'まで']

describe('markBlank (issue #120)', () => {
  let tokenize
  beforeAll(async () => {
    tokenize = await makeTokenizer()
  }, 60_000)

  it('marks the Particle token in the sentence and in its hiragana reading', () => {
    expect(markBlank(tokenize('東京へ行く。'), 'へ', PARTICLES)).toEqual({ blank: [2, 3], kanaBlank: [5, 6] })
  })

  it('drops a sentence where the Particle occurs more than once', () => {
    expect(markBlank(tokenize('私は猫は好きだ。'), 'は', PARTICLES)).toEqual({ reason: DROP.twice })
  })

  it('drops a sentence where kuromoji does not tag the Particle as a particle, as the で of a te-form', () => {
    expect(markBlank(tokenize('本を読んでいる。'), 'で', PARTICLES)).toEqual({ reason: DROP.notParticle })
    expect(markBlank(tokenize('本を読んでいる。'), 'に', PARTICLES)).toEqual({ reason: DROP.notParticle })
  })

  it('drops a sentence where the Particle is part of a longer particle, as で in でも', () => {
    expect(markBlank(tokenize('学校でも勉強する。'), 'で', PARTICLES)).toEqual({ reason: DROP.longer })
  })

  it('drops a sentence whose reading kuromoji gets wrong: a number of 2 or more digits, or 一人 and 二人', () => {
    expect(markBlank(tokenize('彼は30歳くらいだ。'), 'くらい', PARTICLES)).toEqual({ reason: DROP.reading })
    expect(markBlank(tokenize('一人でできるの？'), 'で', PARTICLES)).toEqual({ reason: DROP.reading })
    expect(markBlank(tokenize('三人で行く。'), 'で', PARTICLES)).toEqual({ blank: [2, 3], kanaBlank: [4, 5] })
  })

  it('keeps the case particle で when a te-form で is also in the sentence', () => {
    expect(markBlank(tokenize('図書館で本を読んでいる。'), 'で', PARTICLES)).toEqual({ blank: [3, 4], kanaBlank: [5, 6] })
  })
})

describe('pickQuestions (issue #120)', () => {
  let tokenize
  beforeAll(async () => {
    tokenize = await makeTokenizer()
  }, 60_000)

  const sentences = [
    { id: 1, ja: '駅へ行く。', en: 'a' },
    { id: 2, ja: '本を読んでいる。', en: 'b' },
    { id: 3, ja: '学校でも勉強する。', en: 'c' },
    { id: 4, ja: '家で寝る。', en: 'd' },
    { id: 5, ja: '公園で遊ぶ。', en: 'e' },
    { id: 6, ja: '海で泳ぐ。', en: 'f' },
  ]
  const particles = { de: { particle: 'で', uses: [{ title: 'Place of an action', re: /公園で|海で/ }], exclude: [6] }, e: { particle: 'へ', uses: [], exclude: [] }, demo: { particle: 'でも', uses: [], exclude: [] } }

  it("takes the sentences of the Particle's uses first, with the use's title (issue #122), then more from Tatoeba, and never an excluded one", () => {
    const { questions } = pickQuestions(sentences, particles, tokenize, { want: 2, min: 2 })
    expect(questions.de).toEqual({
      particle: 'で',
      offered: true,
      sentences: [
        { id: 5, ja: '公園で遊ぶ。', en: 'e', kana: 'こうえんであそぶ。', blank: [2, 3], kanaBlank: [4, 5], use: 'Place of an action' },
        { id: 4, ja: '家で寝る。', en: 'd', kana: 'いえでねる。', blank: [1, 2], kanaBlank: [2, 3] },
      ],
    })
  })

  it('marks a Particle with fewer than the minimum of sentences as not offered, and counts the dropped sentences', () => {
    const { questions, drops } = pickQuestions(sentences, particles, tokenize, { want: 20, min: 2 })
    expect(questions.e.offered).toBe(false)
    expect(questions.e.sentences.map((s) => s.id)).toEqual([1])
    expect(drops.de).toEqual({ [DROP.notParticle]: 1, [DROP.longer]: 1 })
  })
})
