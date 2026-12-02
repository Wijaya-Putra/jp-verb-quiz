import { describe, expect, it } from 'vitest'
import { pickSentences, readMatches } from './build-grammar-sentences.mjs'

describe('build-grammar-sentences', () => {
  it('reads the match and the excluded IDs from the frontmatter, and skips a file with no match', () => {
    const matches = readMatches({ a: '---\nmatch: もいい\nexclude: [3]\nexamples: [{ ja: 見てもいい, en: x }]\n---\nbody', b:'---\nmatch: ""\n---\n' })
    expect(Object.keys(matches)).toEqual(['a'])
    expect(matches.a.exclude).toEqual([3])
    expect(matches.a.known).toEqual(['見てもいい'])
  })

  it('keeps the first sentences that match, up to the limit, and never an excluded one or one the pattern has already', () => {
    const sentences = [1, 2, 3, 4].map((id) => ({ ja: `見てもいい${id}`, en: '', id }))
    const picked = pickSentences(sentences, { a: { re: /もいい/, exclude: [2], known: ['見てもいい3'] }, b: { re: /だめ/, exclude: [] } }, 2)
    expect(picked.a.map((s) => s.id)).toEqual([1, 4])
    expect(picked.b).toEqual([])
  })
})
