import { describe, expect, it } from 'vitest'
import { pickSentences, readMatches, readUseMatches } from './build-grammar-sentences.mjs'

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

  it('reads one match for each use of a Particle, keyed by the Particle and the use number (issue #97)', () => {
    const matches = readUseMatches({
      ni: [
        '---',
        'uses:',
        '  - { title: a, match: に行く, exclude: [5], examples: [{ ja: 京都に行く, en: x }] }',
        '  - { title: b, match: "" }',
        '  - { title: c, match: 時に }',
        '---',
      ].join('\n'),
    })
    expect(Object.keys(matches)).toEqual(['ni#0', 'ni#2'])
    expect(matches['ni#0'].re.test('駅に行く')).toBe(true)
    expect(matches['ni#0'].exclude).toEqual([5])
    expect(matches['ni#0'].known).toEqual(['京都に行く'])
    expect(matches['ni#2'].exclude).toEqual([])
  })
})
