import { describe, expect, it } from 'vitest'
import wordsData from '@/data/words.json'
import { buildQuestionPool, DEFAULT_OPTIONS, getLevelLabels } from './options'
import type { Word } from './types'

function makeWord(tags: string[]): Word {
  return {
    group: 'godan', dictionary: '', meaning: '', reading: '', level: '',
    word: '', id: '1', sentences: ['', ''], tags, notes: [''], audio: '',
  }
}

describe('getLevelLabels', () => {
  it('returns a single JLPT level label', () => {
    expect(getLevelLabels(makeWord(['verb', 'godan', 'n4']))).toEqual(['N4'])
  })

  it('returns nothing when the word has no level/common tags', () => {
    expect(getLevelLabels(makeWord(['verb', 'godan']))).toEqual([])
  })

  it('orders multiple JLPT levels from N5 to N1', () => {
    expect(getLevelLabels(makeWord(['n1', 'n3', 'n5']))).toEqual(['N5', 'N3', 'N1'])
  })

  it('puts the common-verb badge last, after any JLPT levels', () => {
    expect(getLevelLabels(makeWord(['common', 'n5']))).toEqual(['N5', 'Top 100 Common'])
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
