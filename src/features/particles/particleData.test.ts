import { describe, expect, it } from 'vitest'
import { particleMark, PARTICLES, particleProblems, parseParticleFile, patternsUsingParticle, type Particle } from './particleData'

const FILE = `---
particle: に
romaji: ni
level: N5
gloss: marks a point
uses:
  - title: Where you go
    structure: Place + に + 行く
    match: に行
    examples:
      - { ja: 駅に行く。, en: I go to the station., source: site }
      - { ja: 店に行った。, en: I went to the shop., source: tatoeba, id: 1 }
      - { ja: 京都に行きます。, en: I will go to Kyoto., source: tatoeba, id: 2 }
---

A note.
`

const good = (): Particle => parseParticleFile('ni', FILE)

describe('the Particle library (issue #97)', () => {
  it('has no problems, and sorts the Particles by JLPT Level', () => {
    expect(PARTICLES.map((p) => p.particle)).toEqual(['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'から', 'まで', 'より', 'や', 'か', 'ね', 'よ', 'だけ', 'しか', 'くらい', 'など', 'ばかり', 'ほど', 'でも', 'さえ', 'こそ'])
    expect(particleProblems(PARTICLES)).toEqual([])
  })

  it('adds the Tatoeba sentences to each use', () => {
    const ni = PARTICLES.find((p) => p.slug === 'ni')!
    expect(ni.uses.every((use) => use.examples.some((s) => s.source === 'tatoeba' && s.id))).toBe(true)
  })

  it('accepts a complete Particle', () => {
    expect(particleProblems([good()])).toEqual([])
  })

  it('reports broken content', () => {
    const p = good()
    p.gloss = ''
    p.level = 'N9' as Particle['level']
    p.uses.push({ title: '', structure: 'Noun + に', match: '(', examples: [{ ja: '', en: 'x', source: 'site' }] })
    p.uses[0].examples[0].ja = '駅へ行く。'
    expect(particleProblems([p, good()])).toEqual([
      'ni: no gloss',
      'ni: invalid JLPT Level "N9"',
      'ni: use 1: the match does not find the Example Sentence "駅へ行く。"',
      'ni: use 2: no title',
      'ni: use 2: the match "(" is not a valid regular expression',
      'ni: use 2: 1 Example Sentences, fewer than 3',
      'ni: use 2: an Example Sentence with no Japanese or no English: ""',
      'ni: duplicate slug',
    ])
    expect(particleProblems([{ ...good(), particle: 'ぞ' }])).toContain('ni: "ぞ" is not a core Particle, so no structure block links to it')
  })
})

describe('particleMark (issue #97)', () => {
  it('marks the Particle inside the match of the use', () => {
    // The に of にわとり is not the Particle; the match finds the right one.
    expect(particleMark('に', 'に行', 'にわとりが庭に行く')).toEqual([6, 7])
    expect(particleMark('に', 'に行', '庭で遊ぶ')).toBeNull()
  })
})

describe('patternsUsingParticle (issue #97)', () => {
  it('finds the Grammar Patterns whose structure has a block for the Particle', () => {
    expect(patternsUsingParticle('の').map((p) => p.slug)).toContain('tame-ni')
    expect(patternsUsingParticle('を').length).toBeGreaterThan(0)
  })
})
