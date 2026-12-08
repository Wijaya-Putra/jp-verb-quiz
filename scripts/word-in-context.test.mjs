import { beforeAll, describe, expect, it } from 'vitest'
import { buildWordInContext } from './word-in-context.mjs'
import { makeTokenizer } from './reading.mjs'

let tokenize
beforeAll(async () => {
  tokenize = await makeTokenizer()
}, 60_000)

const ITEM = { n: 1, level: 'N5', ja: '寒いので、セーターを（　　）。', choices: ['きました', 'はきました', 'かぶりました', 'かけました'], explanation: 'x' }

describe('buildWordInContext (issue #128)', () => {
  it('makes an AI-written 文脈規定 question: the level instruction, the answer (the first choice of the item) at a mixed place, the sentence with the blank, and furigana on kanji above the level', () => {
    const q = buildWordInContext(ITEM, { tokenize, easyKanji: new Set(['寒']) })
    expect(q).toEqual({
      id: 'n5-word-in-context-ai-1',
      level: 'N5',
      type: 'word-in-context',
      instruction: '（　）に なにを いれますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。',
      stem: [{ text: '寒いので、セーターを（　　）。' }],
      choices: ['きました', 'はきました', 'かぶりました', 'かけました'],
      answer: 0,
      explanation: 'x',
      source: 'ai',
    })
    const hard = buildWordInContext({ ...ITEM, ja: '駅で（　　）を買いました。' }, { tokenize, easyKanji: new Set(['買']) })
    expect(hard.stem).toEqual([{ text: '駅', ruby: 'えき' }, { text: 'で（　　）を買いました。' }])
  })

  it('gives choices furigana on kanji above the level at N5–N4, on every kanji at N3, and none at N2–N1 (research 4.4)', () => {
    const choices = ['会議', '会話', '会場', '会社']
    const at = (level, easy) => buildWordInContext({ ...ITEM, level, ja: '（　　）に行きます。', choices }, { tokenize, easyKanji: new Set(easy) })
    const n4 = at('N4', ['会', '社', '話', '行'])
    expect(n4.choiceParts).toEqual(n4.choices.map((c) => (c === '会議' ? [{ text: '会議', ruby: 'かいぎ' }] : c === '会場' ? [{ text: '会場', ruby: 'かいじょう' }] : [{ text: c }])))
    const n3 = at('N3', [...'会社話議場行'])
    expect(n3.choiceParts[n3.choices.indexOf('会話')]).toEqual([{ text: '会話', ruby: 'かいわ' }])
    expect(at('N2', []).choiceParts).toBeUndefined()
    expect(at('N5', [...'会社話議場行']).choiceParts).toBeUndefined()
  })
})
