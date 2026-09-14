import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import type { Rules } from './types'
import { getConversionHint } from './conversionHint'

const rules = rulesData as unknown as Rules

describe('getConversionHint', () => {
  it('describes the before/after suffix rule for a regular godan verb', () => {
    const hint = getConversionHint('godan', 'negative', '成る', rules)
    expect(hint).toContain('drop 「る」')
    expect(hint).toContain('add 「らない」')
    expect(hint).not.toContain('成らない') // never the conjugated answer itself
  })

  it('picks the one matching ending out of the group’s several alternatives', () => {
    // godan.negative has 9 alternative endings (る/つ/う/く/ぐ/す/ぬ/ぶ/む) - only the one
    // matching this word's actual dictionary ending should be selected.
    const hint = getConversionHint('godan', 'negative', '書く', rules)
    expect(hint).toContain('drop 「く」')
    expect(hint).toContain('add 「かない」')
    expect(hint).not.toContain('「る」')
    expect(hint).not.toContain('「う」')
  })

  it('joins multiple applicable alternatives (e.g. na-adjective negative has two valid endings)', () => {
    const hint = getConversionHint('na-adjective', 'negative', '静かだ', rules)
    expect(hint).toContain('ではない')
    expect(hint).toContain('じゃない')
    expect(hint).toContain(', or ')
  })

  it('never leaks the literal answer for irregular closed-class groups (kuru)', () => {
    const hint = getConversionHint('kuru', 'negative', '来る', rules)
    expect(hint.toLowerCase()).toContain('irregular')
    expect(hint).not.toContain('来ない')
    expect(hint).not.toContain('こない')
  })

  it('never leaks the literal answer for irregular closed-class groups (aru)', () => {
    const hint = getConversionHint('aru', 'negative', 'ある', rules)
    expect(hint.toLowerCase()).toContain('irregular')
    expect(hint).not.toContain('ない')
  })

  it('never leaks the literal answer for irregular closed-class groups (ii)', () => {
    const hint = getConversionHint('ii', 'negative', 'いい', rules)
    expect(hint.toLowerCase()).toContain('irregular')
    expect(hint).not.toContain('良くない')
    expect(hint).not.toContain('よくない')
  })

  it('falls back gracefully when the group/form combination has no rule at all', () => {
    const hint = getConversionHint('nonexistent-group', 'negative', 'x', rules)
    expect(hint).toContain("doesn't follow")
  })

  describe('compound (3+ tag) targets', () => {
    // Regression: a reviewer converting 省略しなかった (past negative) to "desire" form got a hint
    // reading "add 「したくなかった」" - which, since a suru word's stem is already fully visible
    // in the given word, IS the complete answer. Unlike a single tag (a fact learners memorize as
    // one atomic ending), a 3-tag compound like "desire past negative" is *composed* from three
    // separate rules, so revealing the one fully-composed suffix skips the actual challenge.
    it('never leaks the fully-composed suffix for a suru compound target (the exact reported case)', () => {
      const hint = getConversionHint('suru', 'desire past negative', '省略する', rules)
      expect(hint).not.toContain('したくなかった')
      expect(hint).toContain('desire')
      expect(hint).toContain('past')
      expect(hint).toContain('negative')
    })

    it('applies the same suppression to godan, not just suru (the composed suffix is just as revealing there)', () => {
      const hint = getConversionHint('godan', 'desire past negative', '成る', rules)
      expect(hint).not.toContain('りたくなかった')
      expect(hint).toContain('desire')
    })

    it('still reveals the suffix for a simple 2-tag target - only 3+ tag compounds are suppressed', () => {
      const hint = getConversionHint('godan', 'past negative', '成る', rules)
      expect(hint).toContain('drop 「る」')
      expect(hint).toContain('add 「らなかった」')
    })
  })
})
