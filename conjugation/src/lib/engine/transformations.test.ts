import { describe, expect, it } from 'vitest'
import type { WordConjugations } from './types'
import { arrayDifference, arrayUnique, calculateTransformations, commaList } from './transformations'

describe('arrayDifference', () => {
  it('returns items in a not present in b', () => {
    expect(arrayDifference(['a', 'b', 'c'], ['b'])).toEqual(['a', 'c'])
  })
})

describe('arrayUnique', () => {
  it('removes duplicate entries preserving order', () => {
    expect(arrayUnique(['a', 'b', 'a', 'c', 'b'])).toEqual(['a', 'b', 'c'])
  })
})

describe('commaList', () => {
  it('joins two items with the conjunction and no comma', () => {
    expect(commaList(['a', 'b'])).toBe('a and b')
  })

  it('joins three+ items with commas and a trailing conjunction', () => {
    expect(commaList(['a', 'b', 'c'], 'or')).toBe('a, b or c')
  })

  it('returns a single item unchanged', () => {
    expect(commaList(['a'])).toBe('a')
  })
})

describe('calculateTransformations', () => {
  // A tiny synthetic conjugation set: dictionary <-> negative <-> "negative past"
  const sampleConjugations: Record<string, WordConjugations> = {
    word1: {
      dictionary: { forms: ['する'] },
      negative: { forms: ['しない'] },
      'negative past': { forms: ['しなかった'] },
    },
  }

  it('builds a from/to edge between conjugations differing by exactly one tag', () => {
    const transformations = calculateTransformations(sampleConjugations)
    const dictToNegative = transformations.find((t) => t.from === 'dictionary' && t.to === 'negative')
    const negativeToDict = transformations.find((t) => t.from === 'negative' && t.to === 'dictionary')
    expect(dictToNegative).toBeDefined()
    expect(negativeToDict).toBeDefined()
  })

  it('builds an edge between "negative" and "negative past" (differ by one tag: past)', () => {
    const transformations = calculateTransformations(sampleConjugations)
    const edge = transformations.find((t) => t.from === 'negative' && t.to === 'negative past')
    expect(edge).toBeDefined()
    expect(edge?.type).toBe('past')
  })

  it('labels the plain/polite distinction as "politeness"', () => {
    const conjugations: Record<string, WordConjugations> = {
      word1: {
        dictionary: { forms: ['する'] },
        polite: { forms: ['します'] },
      },
    }
    const transformations = calculateTransformations(conjugations)
    const edge = transformations.find((t) => t.from === 'dictionary' && t.to === 'polite')
    expect(edge?.type).toBe('politeness')
  })

  it('synthesizes a trick counterpart for every real transformation (from === to, tagged "trick")', () => {
    const transformations = calculateTransformations(sampleConjugations)
    const real = transformations.filter((t) => !t.tags.includes('trick'))
    const trick = transformations.filter((t) => t.tags.includes('trick'))
    expect(trick.length).toBe(real.length)
    trick.forEach((t) => expect(t.from).toBe(t.to))
  })
})
