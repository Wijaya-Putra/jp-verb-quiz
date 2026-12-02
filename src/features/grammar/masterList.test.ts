import { describe, expect, it } from 'vitest'
import n1 from '@/data/grammar/openjlpt-n1.json'
import n2 from '@/data/grammar/openjlpt-n2.json'
import n3 from '@/data/grammar/openjlpt-n3.json'
import n4 from '@/data/grammar/openjlpt-n4.json'
import n5 from '@/data/grammar/openjlpt-n5.json'

const LEVELS = { N5: n5, N4: n4, N3: n3, N2: n2, N1: n1 }

describe('Grammar Pattern master list', () => {
  it('has one entry for each slug, a valid romaji slug, the level of its file, and every field', () => {
    const slugs = Object.values(LEVELS).flatMap((list) => list.map((entry) => entry.id))
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const [level, list] of Object.entries(LEVELS)) {
      for (const entry of list) {
        expect(entry.id, entry.pattern).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
        expect(entry.level, entry.id).toBe(level)
        expect(entry.pattern && entry.meaning && entry.formation, entry.id).toBeTruthy()
        expect(entry.examples.length, entry.id).toBeGreaterThan(0)
      }
    }
  })
})
