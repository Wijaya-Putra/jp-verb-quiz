import { describe, expect, it } from 'vitest'
import { getLevelLabels } from './options'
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
