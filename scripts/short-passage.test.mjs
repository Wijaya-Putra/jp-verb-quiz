import { beforeAll, describe, expect, it } from 'vitest'
import { makeTokenizer } from './reading.mjs'
import { buildShortPassage } from './short-passage.mjs'

let tokenize
beforeAll(async () => {
  tokenize = await makeTokenizer()
}, 60_000)

const ITEM = {
  n: 1,
  level: 'N3',
  passage: '駅の近くに本屋ができた。【こういう店】は楽しい。',
  questions: [{ ja: '「こういう店」とは、どのような店か。', choices: ['駅の近くの本屋', '大きな店', '古い店', '便利な店'], explanation: 'x' }],
}

describe('buildShortPassage (issue #130)', () => {
  it('makes a passage record: the level instruction, the passage with furigana on kanji above the level and the 【】 part underlined, and its questions with the answer (the first choice) at a mixed place', () => {
    const p = buildShortPassage(ITEM, { tokenize, easyKanji: new Set([...'近本屋楽店大古便利']) })
    expect(p).toMatchObject({
      id: 'n3-short-passage-ai-1',
      level: 'N3',
      type: 'short-passage',
      instruction: 'つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。',
      passage: [{ text: '駅', ruby: 'えき' }, { text: 'の近くに本屋ができた。' }, { text: 'こういう店', target: true }, { text: 'は楽しい。' }],
      source: 'ai',
    })
    const [q] = p.questions
    expect(q.stem).toEqual([{ text: '「こういう店」とは、どのような店か。' }])
    expect(q.choices[q.answer]).toBe('駅の近くの本屋')
    expect([...q.choices].sort()).toEqual([...ITEM.questions[0].choices].sort())
    expect(q.explanation).toBe('x')
    expect(q.choiceParts[q.choices.indexOf('駅の近くの本屋')]).toEqual([{ text: '駅', ruby: 'えき' }, { text: 'の近くの本屋' }])
  })

  it('writes the digits of the choices full-width, as the tokenizer writes them in the passage, so that a choice and its furigana match', () => {
    const item = { ...ITEM, questions: [{ ja: '何時か。', choices: ['10時', '9時', '8時', '駅'], explanation: 'x' }] }
    const [q] = buildShortPassage(item, { tokenize, easyKanji: new Set([...'近本屋楽店']) }).questions
    expect([...q.choices].sort()).toEqual(['駅', '１０時', '８時', '９時'])
    expect(q.choiceParts.map((parts) => parts.map((p) => p.text).join(''))).toEqual(q.choices)
  })

  it('puts no furigana at N2–N1, as the real papers have almost none (and the kanji list by level is rough)', () => {
    const p = buildShortPassage({ ...ITEM, level: 'N1' }, { tokenize, easyKanji: new Set() })
    expect([p.passage, ...p.questions.map((q) => q.stem)].flat().filter((part) => part.ruby)).toEqual([])
    expect(p.questions[0].choiceParts).toBeUndefined()
    expect(p.passage).toContainEqual({ text: 'こういう店', target: true })
  })

  it('uses the kana-heavy instruction at N5, and refuses an underlined kanji above the level, as an underline has no furigana', () => {
    const item = { ...ITEM, level: 'N5' }
    expect(buildShortPassage(item, { tokenize, easyKanji: new Set([...'駅近本屋楽店大古便利']) }).instruction).toBe(
      'つぎの ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
    )
    expect(() => buildShortPassage(item, { tokenize, easyKanji: new Set() })).toThrow(/店/)
  })
})

describe('buildShortPassage for mid passages (issue #131)', () => {
  it('makes a mid-passage record with its own ID when given the type', () => {
    const p = buildShortPassage(ITEM, { tokenize, easyKanji: new Set([...'近本屋楽店大古便利']) }, 'mid-passage')
    expect(p).toMatchObject({ id: 'n3-mid-passage-ai-1', type: 'mid-passage', instruction: 'つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。' })
  })
})
