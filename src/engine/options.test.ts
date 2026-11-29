import { describe, expect, it } from 'vitest'
import wordsData from '@/data/words.json'
import { buildQuestionPool, DEFAULT_OPTIONS, getLevelLabels, LEVEL_OPTION_KEYS } from './options'
import { wordPassesFilters } from './validQuestion'
import type { Word } from './types'

function makeWord(tags: string[]): Word {
  return {
    group: 'godan', dictionary: '', meaning: '', reading: '', level: '',
    word: '', id: '1', sentences: ['', ''], tags, notes: [''], audio: '',
  }
}

describe('getLevelLabels', () => {
  it('returns a single JLPT level label', () => {
    expect(getLevelLabels(makeWord(['verb', 'godan', 'n4']))).toEqual(['N4 (est.)'])
  })

  it('returns nothing when the word has no level/common tags', () => {
    expect(getLevelLabels(makeWord(['verb', 'godan']))).toEqual([])
  })

  it('orders multiple JLPT levels from N5 to N1', () => {
    expect(getLevelLabels(makeWord(['n1', 'n3', 'n5']))).toEqual(['N5 (est.)', 'N3 (est.)', 'N1 (est.)'])
  })

  it('puts the common-verb badge last, after any JLPT levels', () => {
    expect(getLevelLabels(makeWord(['common', 'n5']))).toEqual(['N5 (est.)', 'Top 100 Common'])
  })

  it('returns just the common badge when the word has no JLPT level tag', () => {
    expect(getLevelLabels(makeWord(['common']))).toEqual(['Top 100 Common'])
  })
})

describe('buildQuestionPool', () => {
  it('never picks an Unverified Word, even when its Verb Group is on', () => {
    const words = { 行く: { ...makeWord([]), group: 'godan' }, 有る: { ...makeWord([]), group: 'godan', unverified: true } }
    expect(buildQuestionPool(words, DEFAULT_OPTIONS)).toEqual(['行く'])
  })

  it('leaves every Unverified Word in words.json out of the pool', () => {
    const words = wordsData as unknown as Record<string, Word>
    const allOn = { ...DEFAULT_OPTIONS, flags: Object.fromEntries(Object.values(words).map((w) => [w.group, true])) }
    const unverified = Object.keys(words).filter((key) => words[key].unverified)
    expect(unverified.length).toBeGreaterThan(0)
    expect(buildQuestionPool(words, allOn).filter((key) => unverified.includes(key))).toEqual([])
  })
})

describe('JLPT Levels in words.json', () => {
  const words = Object.values(wordsData as unknown as Record<string, Word>)
  const levels = LEVEL_OPTION_KEYS.filter((key) => /^n[1-5]$/.test(key))

  it('gives every Word exactly one of N5, N4, N3, N2, N1, in its level and in its tags', () => {
    for (const word of words) {
      expect(['N5', 'N4', 'N3', 'N2', 'N1'], word.word).toContain(word.level)
      expect(word.tags.filter((tag) => /^n[1-5]$/.test(tag)), word.word).toEqual([word.level.toLowerCase()])
    }
  })

  it('makes each level filter pick exactly the Words of that level', () => {
    for (const level of levels) {
      const flags = { ...DEFAULT_OPTIONS.flags, ...Object.fromEntries(LEVEL_OPTION_KEYS.map((key) => [key, key === level])), uncommon: true }
      const picked = words.filter((word) => wordPassesFilters(word, { ...DEFAULT_OPTIONS, flags }))
      expect(picked.length, level).toBeGreaterThan(0)
      expect(picked.every((word) => word.level === level.toUpperCase()), level).toBe(true)
      expect(picked.length, level).toBe(words.filter((word) => word.level === level.toUpperCase() && flags[word.group] !== false).length)
    }
  })
})
