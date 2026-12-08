import { beforeAll, describe, expect, it } from 'vitest'
import { buildParaphrase } from './paraphrase.mjs'
import { makeTokenizer } from './reading.mjs'

let tokenize
beforeAll(async () => {
  tokenize = await makeTokenizer()
}, 60_000)

const N3 = { n: 1, level: 'N3', ja: '駅に着くと、雨は【たちまち】やんだ。', choices: ['すぐに', 'ゆっくり', 'ときどき', 'やっと'], explanation: 'x' }

describe('buildParaphrase (issue #129)', () => {
  it('makes an AI-written 言い換え類義 question: the level instruction, the target underlined without furigana, furigana on other kanji above the level, and the answer (the first choice of the item) at a mixed place', () => {
    const q = buildParaphrase(N3, { tokenize, easyKanji: new Set(['着', '雨']) })
    expect(q).toEqual({
      id: 'n3-paraphrase-ai-1',
      level: 'N3',
      type: 'paraphrase',
      instruction: '＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。',
      stem: [{ text: '駅', ruby: 'えき' }, { text: 'に着くと、雨は' }, { text: 'たちまち', target: true }, { text: 'やんだ。' }],
      choices: q.choices,
      answer: q.choices.indexOf('すぐに'),
      explanation: 'x',
      source: 'ai',
    })
    expect([...q.choices].sort()).toEqual([...N3.choices].sort())
  })

  it('at N5–N4 underlines the whole sentence, with the kana-heavy instruction, and refuses a target kanji above the level, as the target has no furigana (research 4.5)', () => {
    const item = { n: 2, level: 'N5', ja: '【きのうは 雨でした。】', choices: ['きのうは てんきが わるかったです。', 'きのうは はれでした。', 'きのうは さむかったです。', 'きのうは あつかったです。'], explanation: 'x' }
    const q = buildParaphrase(item, { tokenize, easyKanji: new Set(['雨']) })
    expect(q.instruction).toBe('＿＿＿の ぶんと だいたい おなじ いみの ぶんが あります。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。')
    expect(q.stem).toEqual([{ text: 'きのうは 雨でした。', target: true }])
    expect(() => buildParaphrase(item, { tokenize, easyKanji: new Set() })).toThrow(/雨/)
  })

  it('gives choices furigana on kanji above the level at N5–N3, and none at N2–N1', () => {
    const choices = ['予定', 'ほかの 国から 買う', '時間', '天気']
    const at = (level, easy) => buildParaphrase({ ...N3, level, ja: '【スケジュール】', choices }, { tokenize, easyKanji: new Set(easy) })
    const n3 = at('N3', [...'予定時間天気買'])
    expect(n3.choiceParts[n3.choices.indexOf('ほかの 国から 買う')]).toEqual([{ text: 'ほかの ' }, { text: '国', ruby: 'くに' }, { text: 'から 買う' }])
    expect(n3.choiceParts[n3.choices.indexOf('予定')]).toEqual([{ text: '予定' }])
    expect(at('N5', [...'予定時間天気買国']).choiceParts).toBeUndefined()
    expect(at('N2', []).choiceParts).toBeUndefined()
  })
})
