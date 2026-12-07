import { beforeAll, describe, expect, it } from 'vitest'
import { buildGrammarQuestion, variantsOf, DROP, familyOf } from './grammar-form.mjs'
import { makeTokenizer } from './reading.mjs'

const pattern = (slug, level, text, extra = {}) => ({ slug, level, pattern: text, meaning: `${slug} meaning`, related: [], variants: variantsOf(text), re: /$^/, ...extra })
const PATTERNS = [
  pattern('ni-tsuite', 'N3', '〜について', { related: ['ni-kanshite'], re: /について/ }),
  pattern('ni-kanshite', 'N3', '〜に関して / 〜に関する'),
  pattern('ni-totte', 'N3', '〜にとって'),
  pattern('ni-taishite', 'N3', '〜に対して'),
  pattern('ni-kurabete', 'N3', '〜に比べて'),
  pattern('to-shite', 'N3', '〜として'),
  pattern('to-shite-mo', 'N3', '〜としても'),
  pattern('kurai', 'N3', '〜くらい / 〜ぐらい（extent）'),
  pattern('ni-tsurete', 'N3', '〜につれて'),
  pattern('ni-naru', 'N5', '〜になる / 〜にする'),
  pattern('ga-suki', 'N5', '〜が好き / 〜が嫌い'),
  pattern('ba-hodo', 'N3', '〜ば〜ほど'),
]
const byslug = (slug) => PATTERNS.find((p) => p.slug === slug)

describe('variantsOf (issue #125)', () => {
  it('gives the text of each variant of a pattern, without 〜 and notes, and nothing for a pattern of 2 parts', () => {
    expect(variantsOf('〜くらい / 〜ぐらい（extent）')).toEqual(['くらい', 'ぐらい'])
    expect(variantsOf('〜場合（は）')).toEqual(['場合'])
    expect(variantsOf('〜ば〜ほど')).toEqual([])
  })
})

describe('familyOf (issue #125)', () => {
  it('takes the patterns that share the head or the tail of the answer, not a related pattern, nor one that contains the answer', () => {
    const family = familyOf('として', byslug('to-shite'), PATTERNS).map((d) => d.text)
    expect(family).toEqual(expect.arrayContaining(['について', 'にとって', 'に対して', 'に比べて', 'につれて']))
    expect(family).not.toContain('としても')
    expect(familyOf('について', byslug('ni-tsuite'), PATTERNS).map((d) => d.text)).not.toContain('に関して')
  })

  it('takes no pattern of a higher level', () => {
    expect(familyOf('が好き', byslug('ga-suki'), PATTERNS)).toEqual([])
  })
})

describe('buildGrammarQuestion (issue #125)', () => {
  let tokenize
  beforeAll(async () => {
    tokenize = await makeTokenizer()
  }, 60_000)
  const SENTENCE = { id: 7, ja: '日本の文化について話した。', en: 'We talked about Japanese culture.' }
  const build = (extra = {}) => buildGrammarQuestion({ pattern: byslug('ni-tsuite'), sentence: SENTENCE, level: 'N3', tokens: tokenize(SENTENCE.ja), patterns: PATTERNS, easyKanji: new Set('日本文化話'), seen: () => false, ...extra })

  it('blanks the pattern of the original sentence: the answer is that pattern, the 3 Distractors come from its family', () => {
    const q = build()
    expect(q.choices[q.answer]).toBe('について')
    expect(q.stem.map((p) => p.text).join('')).toBe('日本の文化（　　）話した。')
    const family = familyOf('について', byslug('ni-tsuite'), PATTERNS).map((d) => d.text)
    const distractors = q.choices.filter((_, i) => i !== q.answer)
    expect(distractors).toHaveLength(3)
    for (const d of distractors) expect(family).toContain(d)
    expect(q).toMatchObject({ level: 'N3', type: 'grammar-form', source: 'generated', tatoeba: 7 })
    expect(q.explanation).toContain('We talked about Japanese culture.')
  })

  it('drops a Distractor that native sentences use after the same character, because it can be right there too', () => {
    const native = ['日本文化にとって大切だ', '東京は大阪の文化に比べて']
    const q = build({ seen: (text) => native.some((s) => s.includes(text)) })
    expect(q.choices.filter((_, i) => i !== q.answer).sort()).toEqual(['として', 'につれて', 'に対して'].sort())
  })

  it('gives no question when only punctuation or a sentence-final particle follows the blank, where most endings are right', () => {
    const sentence = { id: 9, ja: '私は日本について。', en: 'x' }
    expect(build({ sentence, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.end })
  })

  it('takes at most one Distractor from each pattern, because 2 variants of one pattern mean the same', () => {
    const q = build({ seen: (text) => !/になる|にする|に対して|として/.test(text) })
    const distractors = q.choices.filter((_, i) => i !== q.answer)
    expect(distractors).toHaveLength(3)
    expect(distractors.filter((d) => d === 'になる' || d === 'にする')).toHaveLength(1)
  })

  it('gives no question when fewer than 3 Distractors are left', () => {
    expect(build({ seen: () => true })).toEqual({ reason: DROP.family })
  })

  it('gives no question when the pattern does not start or end on a word boundary', () => {
    const sentence = { id: 8, ja: '寒さにつれて行った。', en: 'x' }
    const p = { ...byslug('ni-tsuite'), variants: ['につ'], re: /につ/ }
    expect(build({ sentence, pattern: p, tokens: tokenize(sentence.ja) })).toEqual({ reason: DROP.word })
  })
})
