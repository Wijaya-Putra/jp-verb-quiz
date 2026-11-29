import { describe, expect, it } from 'vitest'
import { checkWord, indexEntries, suruMeaning } from './check-words.mjs'

const entry = (kanji, kana, pos, kanjiTags = []) => ({
  kanji: kanji.map((text) => ({ text, tags: kanjiTags })),
  kana: kana.map((text) => ({ text, tags: [] })),
  sense: [{ partOfSpeech: pos, gloss: [{ text: 'gloss' }] }],
})
const word = (group, dictionary, reading) => ({ group, dictionary, reading, meaning: '', tags: [group] })

const byText = indexEntries([
  entry(['帰る'], ['かえる'], ['v5r']),
  entry(['変える'], ['かえる'], ['v1']),
  entry(['勉強'], ['べんきょう'], ['n', 'vs']),
  entry(['静か'], ['しずか'], ['adj-na']),
  entry(['詰まる', '詰る'], ['つまる'], ['v5r'], []),
  entry(['要る'], ['いる'], ['v5r']),
  entry(['居る'], ['いる'], ['v1']),
])
// 詰る is search-only (sK) in JMdict.
byText.get('詰る')[0].kanji[1].tags = ['sK']

describe('checkWord', () => {
  it('keeps a Word whose Verb Group JMdict confirms', () => {
    expect(checkWord('帰る', word('godan', '帰る', 'かえる'), byText)).toMatchObject({ group: 'godan', unverified: false, keyMismatch: false })
    expect(checkWord('勉強', word('suru', '勉強する', 'べんきょうする'), byText)).toMatchObject({ group: 'suru', unverified: false })
    expect(checkWord('静かだ', word('na-adjective', '静かだ', 'しずかだ'), byText)).toMatchObject({ group: 'na-adjective', unverified: false })
  })

  it('corrects the Verb Group when JMdict clearly gives another one', () => {
    expect(checkWord('変える', word('godan', '変える', 'かえる'), byText)).toMatchObject({ group: 'ichidan', unverified: false })
  })

  it('marks a Word unverified when JMdict has no match', () => {
    expect(checkWord('無い', word('godan', '無る', 'なる'), byText)).toMatchObject({ group: 'godan', unverified: true })
  })

  it('marks a Word unverified when the JMdict match is ambiguous', () => {
    const result = checkWord('いる', word('i-adjective', 'いる', 'いる'), byText)
    expect(result).toMatchObject({ group: 'i-adjective', unverified: true })
    expect(result.reason).toContain('ambiguous')
  })

  it('never moves a suru Word to another group, because its dictionary form would also change', () => {
    expect(checkWord('帰', word('suru', '帰るする', 'かえるする'), byText).unverified).toBe(true)
  })

  it('reports a key that is only a search-only spelling, without changing the key', () => {
    expect(checkWord('詰る', word('godan', '詰まる', 'つまる'), byText)).toMatchObject({ group: 'godan', unverified: false, keyMismatch: true })
  })
})

describe('suruMeaning', () => {
  const nounEntry = entry(['現像'], ['げんぞう'], ['n', 'vs'])
  const verbEntry = { ...entry(['対'], ['たい'], ['n', 'vs']), sense: [
    { partOfSpeech: ['prt'], gloss: [{ text: 'to (e.g. score of 4 to 2)' }] },
    { partOfSpeech: ['vs-s'], gloss: [{ text: 'to face (each other)' }] },
  ] }

  it('uses the written meaning first', () => {
    expect(suruMeaning('現像', [nounEntry], { 現像: 'to develop (film)' })).toBe('to develop (film)')
  })

  it('else uses a "to ..." gloss from a suru sense only', () => {
    expect(suruMeaning('対', [verbEntry], {})).toBe('to face (each other)')
  })

  it('gives null when JMdict has only a noun gloss and no meaning is written', () => {
    expect(suruMeaning('現像', [nounEntry], {})).toBeNull()
  })
})
