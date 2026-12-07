import { describe, expect, it } from 'vitest'
import { buildAnswerIndex, DISTRUST, findAnswers, judge, readTrust } from './build-sentences.mjs'

const index = buildAnswerIndex({
  書く: { dictionary: ['書く'], past: ['書いた'], conditional: ['書いたら'], 'imperative negative': ['書くな'] },
  会う: { dictionary: ['会う'], past: ['会った'] },
  いる: { dictionary: ['いる'] },
  静かだ: { dictionary: ['静かだ'], provisional: ['静かなら'], conditional: ['静かなら'] },
})

const answers = (text, word) => (findAnswers(text, index).get(word) ?? []).map((m) => [m.text, m.forms])

describe('findAnswers', () => {
  it('lets the longest Accepted Answer win (書いたら is the conditional, not the past)', () => {
    expect(answers('手紙を書いたら送ります。', '書く')).toEqual([['書いたら', ['conditional']]])
  })

  it('skips a match that continues a word starting before it (会う inside 出会う, いる inside ている)', () => {
    expect(answers('駅で出会った。', '会う')).toEqual([])
    expect(answers('本を読んでいる。', 'いる')).toEqual([])
    expect(answers('駅で会った。', '会う')).toEqual([['会った', ['past']]])
  })

  it('reads 書くなんて as 書く + なんて, not the imperative negative 書くな', () => {
    expect(answers('手紙を書くなんて。', '書く')).toEqual([['書く', ['dictionary']]])
    expect(answers('書くなよ。', '書く')).toEqual([['書くな', ['imperative negative']]])
    expect(answers('書くな！', '書く')).toEqual([['書くな', ['imperative negative']]])
  })
})

describe('judge (rule 3)', () => {
  it('keeps a sentence with exactly one Accepted Answer of one Form', () => {
    expect(judge(findAnswers('駅で会った。', index).get('会う'), '駅で会った。')).toEqual({ ok: true, form: 'past', blank: '会った' })
  })

  it('drops a sentence with two Accepted Answers of the Word', () => {
    expect(judge(findAnswers('会った人にまた会う。', index).get('会う'), '会った人にまた会う。').ok).toBe(false)
  })

  it('drops a sentence whose Accepted Answer fits more than one Form', () => {
    expect(judge(findAnswers('静かなら寝る。', index).get('静かだ'), '静かなら寝る。')).toMatchObject({ ok: false, reason: 'the Accepted Answer fits more than one Form' })
  })
})

describe('the 2 bugs that the data test found', () => {
  it('drops a sentence whose blank text appears twice, even when the boundary rule skipped one copy', () => {
    const idx = buildAnswerIndex({ いい: { dictionary: ['いい'], polite: ['いいです'] } })
    const text = '「吸ってもいいですか」「はい、いいですよ」'
    expect(judge(findAnswers(text, idx).get('いい'), text).ok).toBe(false)
  })

  it('never matches a form that does not start like the Word (ない for ある)', () => {
    const idx = buildAnswerIndex({ ある: { dictionary: ['ある'], negative: ['ない'], past: ['あった'] } })
    expect(findAnswers('申し訳ない。', idx).get('ある')).toBeUndefined()
    expect(findAnswers('机があった。', idx).get('ある')).toBeUndefined() // が + あった: same script, skipped
    expect([...findAnswers('机、あった。', idx).get('ある')].map((m) => m.text)).toEqual(['あった'])
  })
})

describe('readTrust, the native-speaker and quality filter (issue #119)', () => {
  const users = ['jpn\t5\tkenji\t', 'jpn\t4\tsam\t', 'eng\t5\tsam\t']
  const ratings = ['kenji\t10\t1\tx\tx', 'sam\t11\t-1\tx\tx', 'sam\t12\t0\tx\tx']

  it('trusts a sentence only when a native Japanese speaker owns it and no user marks it as not OK', async () => {
    const trust = await readTrust(users, ratings)
    expect(trust.reason({ id: 10, user: 'kenji' })).toBeNull()
    expect(trust.reason({ id: 10, user: 'sam' })).toBe(DISTRUST.native)
    expect(trust.reason({ id: 11, user: 'kenji' })).toBe(DISTRUST.notOk)
    expect(trust.reason({ id: 12, user: 'kenji' })).toBeNull()
  })

  it('stops with a clear message when the export lacks the user-language or the quality data', async () => {
    await expect(readTrust([], ratings)).rejects.toThrow(/user-language data/)
    await expect(readTrust(users, [])).rejects.toThrow(/quality data/)
  })
})
