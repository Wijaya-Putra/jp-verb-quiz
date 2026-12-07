import { beforeAll, describe, expect, it } from 'vitest'
import { targetReading } from './build-jlpt.mjs'
import { buildWritingQuestion, DROP, kanjiTable, kanjiWriting } from './kanji-writing.mjs'
import { makeTokenizer } from './reading.mjs'

/** A small kanji table in the shape of kanjiTable: only these kanji are real here. */
const KANJI_TABLE = {
  保: { on: ['ほ'], kun: ['たも'], parts: ['口', '木', '化'], radical: 9, freq: 100, meaning: 'protect' },
  補: { on: ['ほ'], kun: ['おぎな'], parts: ['用', '衣'], radical: 145, freq: 200, meaning: 'supplement' },
  険: { on: ['けん'], kun: ['けわ'], parts: ['口', '人', '个', '阡'], radical: 170, freq: 300, meaning: 'steep' },
  検: { on: ['けん'], kun: [], parts: ['口', '人', '木', '个'], radical: 75, freq: 400, meaning: 'examine' },
  待: { on: ['たい'], kun: ['ま'], parts: ['寸', '土', '彳'], radical: 60, freq: 391, meaning: 'wait' },
  持: { on: ['じ'], kun: ['も'], parts: ['寸', '土', '扎'], radical: 64, freq: 100, meaning: 'hold' },
  特: { on: ['とく'], kun: [], parts: ['牛', '寸', '土'], radical: 93, freq: 200, meaning: 'special' },
  侍: { on: ['じ'], kun: ['さむらい'], parts: ['化', '寸', '土'], radical: 9, freq: 1500, meaning: 'samurai' },
  湯: { on: ['とう'], kun: ['ゆ'], parts: ['日', '勿', '汁'], radical: 85, freq: 900, meaning: 'hot water' },
  温: { on: ['おん'], kun: ['あたた'], parts: ['日', '皿', '汁'], radical: 85, freq: 600, meaning: 'warm' },
  泳: { on: ['えい'], kun: ['およ'], parts: ['水', '汁'], radical: 85, freq: 1300, meaning: 'swim' },
  池: { on: ['ち'], kun: ['いけ'], parts: ['也', '汁'], radical: 85, freq: 800, meaning: 'pond' },
  気: { on: ['き'], kun: [], parts: ['气', '乂'], radical: 84, freq: 100, meaning: 'spirit' },
  大: { on: ['だい'], kun: ['おお'], parts: ['大'], radical: 37, freq: 7, meaning: 'large' },
  太: { on: ['たい'], kun: ['ふと'], parts: ['大', '丶'], radical: 37, freq: 600, meaning: 'plump' },
  犬: { on: ['けん'], kun: ['いぬ'], parts: ['大', '丶'], radical: 94, freq: 1300, meaning: 'dog' },
  会: { on: ['かい'], kun: ['あ'], parts: ['二', '厶', '人'], radical: 9, freq: 4, meaning: 'meeting' },
  二: { on: ['に'], kun: ['ふた'], parts: ['二'], radical: 7, freq: 9, meaning: 'two' },
  人: { on: ['じん'], kun: ['ひと'], parts: ['人'], radical: 9, freq: 5, meaning: 'person' },
  云: { on: ['うん'], kun: ['い'], parts: ['二', '厶'], radical: 7, freq: 2000, meaning: 'say' },
}
const NOTHING_IS_A_SPELLING = () => false
const write = (word, form, extra = {}) =>
  kanjiWriting(word, targetReading(word.dictionary, word.reading, form), { table: KANJI_TABLE, level: 'N3', seed: 0, isSpelling: NOTHING_IS_A_SPELLING, ...extra })
const HOKEN = { dictionary: '保険する', reading: 'ほけんする' }
const MATSU = { dictionary: '待つ', reading: 'まつ' }
const YUGE = { dictionary: '湯気だ', reading: 'ゆげだ' }
const OOKII = { dictionary: '大きい', reading: 'おおきい' }
const texts = (w) => w.distractors.map((d) => d.text)

describe('kanjiWriting (issue #124)', () => {
  it('makes a 2 × 2 grid of same-reading kanji at N2: each kanji alone, and both together', () => {
    const w = write(HOKEN, '保険して', { level: 'N2', patterns: ['grid'] })
    expect(w.correct).toBe('保険して')
    expect(texts(w)).toEqual(['補険して', '保検して', '補検して'])
    expect(w.distractors[0].changes).toEqual(['補 (supplement) also reads ほ, like 保'])
    expect(w.distractors[2].changes).toHaveLength(2)
  })

  it('pairs each kanji with a look-alike kanji at N3–N5, before a same-reading kanji', () => {
    const w = write(HOKEN, '保険して', { patterns: ['grid'] })
    // 検 differs from 険 in one part; 保 has no look-alike here, so its same-reading partner 補 stays.
    expect(texts(w)).toEqual(['補険して', '保検して', '補検して'])
    expect(w.distractors[1].changes).toEqual(['検 (examine) looks like 険'])
  })

  it('fills one slot with 3 kanji that share a part with the target kanji, with the same okurigana', () => {
    const w = write(MATSU, '待って', { patterns: ['shared-part'] })
    expect(w.correct).toBe('待って')
    expect(texts(w).sort()).toEqual(['持って', '特って', '侍って'].sort())
    for (const d of w.distractors) expect(d.changes[0]).toMatch(/looks like 待$/)
  })

  it('uses kanji with the same radical when the slot has too few look-alike kanji', () => {
    const w = write(YUGE, '湯気', { patterns: ['shared-part'], seed: 0 })
    expect(texts(w).sort()).toEqual(['池気', '泳気', '温気'].sort())
    expect(w.distractors.map((d) => d.changes[0])).toContain('池 (pond) has the same radical as 湯')
  })

  it('makes the okurigana grid: the kanji or a look-alike, with the right or a wrong okurigana', () => {
    const w = write(OOKII, '大きい', { patterns: ['okurigana'] })
    expect(w.correct).toBe('大きい')
    expect(texts(w)).toEqual(['太きい', '大い', '太い'])
    expect(w.distractors[1].changes).toEqual(['the okurigana is wrong: 大きい, not 大い'])
  })

  it('does not take a part of the target kanji as a look-alike: 二 is in 会, but does not look like it', () => {
    const w = write({ dictionary: '会う', reading: 'あう' }, '会って', { patterns: ['shared-part'] })
    expect(texts(w)).toEqual(['云って', '保って', '侍って'])
  })

  it('never offers a correct spelling of the target as a Distractor', () => {
    // 補険 is here a correct spelling of ほけん: the grid takes another partner or gives none.
    const isSpelling = (form, reading) => form === '補険する' && reading === 'ほけんする'
    for (let seed = 0; seed < 10; seed++) {
      const w = write(HOKEN, '保険して', { seed, isSpelling })
      if (w) expect(texts(w)).not.toContain('補険して')
    }
    expect(write(HOKEN, '保険して', { level: 'N2', patterns: ['grid'], isSpelling })).toBeNull()
  })

  it('uses only kanji of the table, and 4 different choices', () => {
    for (let seed = 0; seed < 20; seed++) {
      for (const [word, form] of [[HOKEN, '保険して'], [MATSU, '待って'], [YUGE, '湯気'], [OOKII, '大きい']]) {
        const w = write(word, form, { seed })
        expect(new Set([w.correct, ...texts(w)]).size).toBe(4)
        for (const t of texts(w)) for (const ch of t) if (/\p{Script=Han}/u.test(ch)) expect(KANJI_TABLE).toHaveProperty(ch)
      }
    }
  })
})

describe('kanjiTable (issue #124)', () => {
  it('keeps the jōyō kanji of KANJIDIC2 with their readings, KRADFILE parts, radical, frequency and meaning', () => {
    const char = (literal, grade, readings) => ({
      literal,
      radicals: [{ type: 'classical', value: 60 }],
      misc: { grade, frequency: 391 },
      readingMeaning: { groups: [{ readings, meanings: [{ lang: 'en', value: 'wait' }] }] },
    })
    const kanjidic = { characters: [char('待', 3, [{ type: 'ja_on', value: 'タイ' }, { type: 'ja_kun', value: 'ま.つ' }, { type: 'ja_kun', value: '-ま.ち' }]), char('乂', 9, []), char('丶', undefined, []), char('亖', null, [])] }
    const table = kanjiTable(kanjidic, { kanji: { 待: ['寸', '土', '彳'] } })
    expect(Object.keys(table)).toEqual(['待'])
    expect(table.待).toEqual({ on: ['たい'], kun: ['ま', 'ま'], parts: ['寸', '土', '彳'], radical: 60, freq: 391, meaning: 'wait' })
  })
})

describe('buildWritingQuestion (issue #124)', () => {
  let tokenize
  beforeAll(async () => {
    tokenize = await makeTokenizer()
  }, 60_000)

  const build = (word, ja, blank, extra = {}) =>
    buildWritingQuestion({ word, sentence: { id: 7, ja, blank }, level: 'N3', tokens: tokenize(ja), easyKanji: new Set(), table: KANJI_TABLE, isSpelling: NOTHING_IS_A_SPELLING, ...extra })

  it('shows the target in hiragana, underlined, and offers kanji spellings with the answer at its index', () => {
    const q = build(MATSU, '駅で待ってください。', '待って')
    expect(q).toMatchObject({ id: 'n3-kanji-writing-7-待つ', level: 'N3', type: 'kanji-writing', source: 'generated', tatoeba: 7 })
    expect(q.stem.find((p) => p.target)).toEqual({ text: 'まって', target: true })
    expect(q.stem.map((p) => p.text).join('')).toBe('駅でまってください。')
    expect(q.choices[q.answer]).toBe('待って')
    expect(new Set(q.choices).size).toBe(4)
    expect(q.explanation).toMatch(/^まって is written 待って\./)
    for (const [i, choice] of q.choices.entries()) if (i !== q.answer) expect(q.explanation).toContain(`${choice}: `)
  })

  it('words the instruction in the style of the level: kana and spaces at N5, 選びなさい at N2', () => {
    expect(build(MATSU, '駅で待ってください。', '待って', { level: 'N5' }).instruction).toBe('＿＿＿の ことばは どう かきますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。')
    expect(build(MATSU, '駅で待ってください。', '待って', { level: 'N2' }).instruction).toBe('＿＿＿の言葉を漢字で書くとき、最もよいものを1・2・3・4から一つ選びなさい。')
  })

  it('drops a Word whose kanji part has kana inside, or a kanji outside the table', () => {
    expect(build({ dictionary: '取り消す', reading: 'とりけす' }, '予約を取り消した。', '取り消した')).toEqual({ reason: DROP.shape })
    expect(build({ dictionary: '泣く', reading: 'なく' }, '子供が泣いた。', '泣いた')).toEqual({ reason: DROP.shape })
  })
})
