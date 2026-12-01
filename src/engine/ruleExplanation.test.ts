import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import type { Rules, WordsMap } from './types'
import { explainRule } from './ruleExplanation'

const rules = rulesData as unknown as Rules
const words = wordsData as unknown as WordsMap

describe('explainRule', () => {
  it('gives the suffix rule of a regular godan verb and links to the Guide page of the Form', () => {
    expect(explainRule('godan', 'te-form', '書く', rules)).toEqual({
      text: 'godan verb: 〜く → 〜いて',
      exception: false,
      guideHref: '/guide/te-form',
    })
  })

  it('marks 行く as an exception and shows its fixed result', () => {
    expect(explainRule('iku', 'te-form', '行[い]く', rules)).toEqual({
      text: 'godan verb: 行(い)く → 行(い)って',
      exception: true,
      guideHref: '/guide/te-form',
    })
  })

  it('marks only the Forms that break the regular rule as an exception', () => {
    expect(explainRule('iku', 'negative', '行[い]く', rules).exception).toBe(false) // 行かない, as godan
    expect(explainRule('honorific', 'negative', '下[くだ]さる', rules).exception).toBe(false) // 下さらない, as godan
    expect(explainRule('honorific', 'polite', '下[くだ]さる', rules).exception).toBe(true) // 下さいます, not 下さります
    expect(explainRule('aru', 'negative', 'ある', rules).exception).toBe(true) // ない, not あらない
    expect(explainRule('kuru', 'negative', '来[く]る', rules).exception).toBe(true)
  })

  it('keeps the reading of a fixed result, because the reading change is the exception', () => {
    expect(explainRule('kuru', 'negative', '来[く]る', rules).text).toBe('special verb: 来(く)る → 来(こ)ない')
  })

  it('has a rule for each pair of Verb Group and Form, for every curated Word of the group', () => {
    const missing: string[] = []
    for (const [group, forms] of Object.entries(rules)) {
      const groupWords = Object.values(words).filter((w) => w.group === group)
      expect(groupWords.length, group).toBeGreaterThan(0)
      for (const form of Object.keys(forms)) {
        for (const word of groupWords) {
          const { text } = explainRule(group, form, word.dictionary, rules)
          if (!text.includes('→')) missing.push(`${group} ${form} ${word.dictionary}`)
        }
      }
    }
    expect(missing).toEqual([])
  })
})
