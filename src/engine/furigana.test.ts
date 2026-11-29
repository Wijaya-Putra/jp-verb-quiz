import { describe, expect, it } from 'vitest'
import { kanaForm, kanjiForm, wordWithParenReading } from './furigana'

describe('kanjiForm', () => {
  it('strips a single furigana bracket', () => {
    expect(kanjiForm('守[まも]る')).toBe('守る')
  })

  it('strips every bracket in a word with multiple kanji segments (regression: previously only the first pair was left untouched)', () => {
    expect(kanjiForm('突[とっ]出[しゅつ]しない')).toBe('突出しない')
  })

  it('leaves plain kana words untouched', () => {
    expect(kanjiForm('なる')).toBe('なる')
  })

  it('keeps trailing okurigana after the last bracket', () => {
    expect(kanjiForm('食[た]べなかった')).toBe('食べなかった')
  })
})

describe('kanaForm', () => {
  it('replaces a single kanji with its reading', () => {
    expect(kanaForm('守[まも]る')).toBe('まもる')
  })

  it('replaces every kanji segment with its reading in a multi-segment word', () => {
    expect(kanaForm('突[とっ]出[しゅつ]しない')).toBe('とっしゅつしない')
  })

  it('leaves plain kana words untouched', () => {
    expect(kanaForm('なる')).toBe('なる')
  })
})

describe('wordWithParenReading', () => {
  // Words imported without any furigana bracket data (e.g. the whole 2834-
  // word import) still have a separately-conjugated whole-word kana reading
  // available. wordWithParenReading trims that reading down to just the part
  // that differs from the kanji form's trailing okurigana, so only the
  // actual kanji gets a parenthetical, matching how furigana is normally
  // written (e.g. "食べます" + "たべます" -> "食(た)べます", not "(たべます)食べます").
  it('parenthesizes only the reading for the kanji portion, keeping trailing okurigana plain', () => {
    expect(wordWithParenReading('食べます', 'たべます')).toBe('食(た)べます')
  })

  it('parenthesizes the whole reading when there is no shared trailing okurigana at all', () => {
    expect(wordWithParenReading('曇る', 'くもる')).toBe('曇(くも)る')
  })

  it('returns the plain kanji form unchanged when there is no reading to add (kanji === kana)', () => {
    expect(wordWithParenReading('なる', 'なる')).toBe('なる')
  })

  it('delegates to the precise per-segment bracket rendering when bracket data is present', () => {
    const html = wordWithParenReading('突[とっ]出[しゅつ]する', 'とっしゅつする')
    expect(html).toBe('突(とっ)出(しゅつ)する')
  })
})
