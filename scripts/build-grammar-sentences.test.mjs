import { describe, expect, it } from 'vitest'
import { pickSentences, readMatches } from './build-grammar-sentences.mjs'

describe('build-grammar-sentences', () => {
  it('reads the match and the excluded IDs from the frontmatter, and skips a file with no match', () => {
    const matches = readMatches({ a: '---\nmatch: もいい\nexclude: [3]\n---\nbody', b: '---\nmatch: ""\n---\n' })
    expect(Object.keys(matches)).toEqual(['a'])
    expect(matches.a.exclude).toEqual([3])
  })

  it('keeps the first sentences that match, up to the limit, and never an excluded one', () => {
    const sentences = [1, 2, 3, 4].map((id) => ({ ja: `見てもいい${id}`, en: '', id }))
    const picked = pickSentences(sentences, { a: { re: /もいい/, exclude: [2] }, b: { re: /だめ/, exclude: [] } }, 2)
    expect(picked.a.map((s) => s.id)).toEqual([1, 3])
    expect(picked.b).toEqual([])
  })
})
