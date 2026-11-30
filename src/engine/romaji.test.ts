import { describe, expect, it } from 'vitest'
import { convertRomajiAtCursor, romajiToKana } from './romaji'

describe('convertRomajiAtCursor', () => {
  it('converts a single vowel', () => {
    expect(convertRomajiAtCursor('a', 1)).toEqual({ value: 'あ', cursorPos: 1 })
  })

  it('converts a two-letter kana at the cursor', () => {
    expect(convertRomajiAtCursor('ka', 2)).toEqual({ value: 'か', cursorPos: 1 })
  })

  it('prefers the longest match (three letters over two or one)', () => {
    // "kya" should become きゃ, not accidentally split into か + や territory
    expect(convertRomajiAtCursor('kya', 3)).toEqual({ value: 'きゃ', cursorPos: 2 })
  })

  it('builds up a whole word progressively as if typed one character at a time', () => {
    let value = ''
    const romaji = 'wakaranakatta'
    for (const ch of romaji) {
      value += ch
      const result = convertRomajiAtCursor(value, value.length)
      if (result) value = result.value
    }
    expect(value).toBe('わからなかった')
  })

  it('converts "-" to the long-vowel mark ー, in hiragana and katakana mode', () => {
    expect(convertRomajiAtCursor('コ-', 2, true)).toEqual({ value: 'コー', cursorPos: 2 })
    expect(convertRomajiAtCursor('こ-', 2)).toEqual({ value: 'こー', cursorPos: 2 })
  })

  it('converts っ for a doubled consonant (checked 2 chars back from the cursor)', () => {
    expect(convertRomajiAtCursor('tta', 2)).toEqual({ value: 'っta', cursorPos: 2 })
  })

  it('converts ん for a trailing n before a consonant', () => {
    expect(convertRomajiAtCursor('nk', 2)).toEqual({ value: 'んk', cursorPos: 2 })
  })

  it('returns null when nothing before the cursor matches', () => {
    expect(convertRomajiAtCursor('わ', 1)).toBeNull()
  })

  it('only touches the text before the cursor, leaving the tail untouched', () => {
    // cursor is after "ka" in "kaXYZ" -> converts to "かXYZ"
    expect(convertRomajiAtCursor('kaXYZ', 2)).toEqual({ value: 'かXYZ', cursorPos: 1 })
  })

  it('replaces mid-string when the cursor is not at the end (not just append-only)', () => {
    // "kaXka" with cursor right after the second "ka" (position 5)
    expect(convertRomajiAtCursor('kaXka', 5)).toEqual({ value: 'kaXか', cursorPos: 4 })
  })

  describe('useKatakana (for loanword verbs like サボる, コメントする)', () => {
    it('converts to katakana instead of hiragana when requested', () => {
      expect(convertRomajiAtCursor('ka', 2, true)).toEqual({ value: 'カ', cursorPos: 1 })
    })

    it('builds up a whole katakana word progressively, same as the hiragana case', () => {
      let value = ''
      const romaji = 'sabo'
      for (const ch of romaji) {
        value += ch
        const result = convertRomajiAtCursor(value, value.length, true)
        if (result) value = result.value
      }
      expect(value).toBe('サボ')
    })

    it('leaves an already-katakana character (ヴ, which REPLACE_2 writes directly since it has no hiragana form) unshifted, while still converting the rest', () => {
      // "va" maps to ヴぁ even in "hiragana" mode (ヴ has no hiragana equivalent);
      // in katakana mode that should become ヴァ - ヴ untouched, ぁ shifted to ァ.
      expect(convertRomajiAtCursor('va', 2, true)).toEqual({ value: 'ヴァ', cursorPos: 2 })
    })

    it('defaults to hiragana when the flag is omitted (existing behavior unchanged)', () => {
      expect(convertRomajiAtCursor('ka', 2)).toEqual({ value: 'か', cursorPos: 1 })
    })
  })
})

describe('romajiToKana', () => {
  it('turns a whole romaji word into hiragana, as if typed one letter at a time', () => {
    expect(romajiToKana('taberu')).toBe('たべる')
    expect(romajiToKana('benkyou')).toBe('べんきょう')
  })

  it('turns a final "n" into ん, and keeps text that is not romaji', () => {
    expect(romajiToKana('hon')).toBe('ほん')
    expect(romajiToKana('食べる')).toBe('食べる')
  })
})
