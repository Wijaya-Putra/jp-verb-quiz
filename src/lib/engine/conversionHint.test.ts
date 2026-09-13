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
})
