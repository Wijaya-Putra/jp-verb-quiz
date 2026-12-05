import { beforeAll, describe, expect, it } from 'vitest'
import { kanaToRomaji, makeReader } from './reading.mjs'

describe('kanaToRomaji (issue #97)', () => {
  it('writes Hepburn romaji', () => {
    expect(kanaToRomaji('しゃしん')).toBe('shashin')
    expect(kanaToRomaji('ちょっと')).toBe('chotto')
    expect(kanaToRomaji('まっちゃ')).toBe('matcha')
    expect(kanaToRomaji('きんえん')).toBe("kin'en")
    expect(kanaToRomaji('つづく')).toBe('tsuzuku')
    expect(kanaToRomaji('コーヒー')).toBe('koohii')
  })
})

describe('makeReader (issue #97)', () => {
  let read
  beforeAll(async () => {
    read = await makeReader()
    // Loading the dictionary is slow while the whole suite runs.
  }, 60_000)

  it('gives the kana and the romaji of a sentence, with a Particle read as it sounds', () => {
    expect(read('僕は左利きです。')).toEqual({ kana: 'ぼくはひだりききです。', romaji: 'Boku wa hidarikiki desu.' })
    expect(read('野菜を食べたら？')).toEqual({ kana: 'やさいをたべたら？', romaji: 'Yasai o tabetara?' })
  })

  it('keeps a katakana word in katakana, and joins a verb with its endings', () => {
    expect(read('トムに笑われた。')).toEqual({ kana: 'トムにわらわれた。', romaji: 'Tomu ni warawareta.' })
    expect(read('雨が降っている。').romaji).toBe('Ame ga futte iru.')
  })

  it('reads a clock time, with a digit or a kanji', () => {
    expect(read('私は1時に寝た。')).toEqual({ kana: 'わたしはいちじにねた。', romaji: 'Watashi wa ichiji ni neta.' })
    expect(read('七時に家を出ます。').romaji).toBe('Shichiji ni ie o demasu.')
  })
})
