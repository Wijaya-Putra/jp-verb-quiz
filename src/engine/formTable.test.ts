import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { formTable } from './formTable'
import type { Rules, WordsMap } from './types'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules

function formOf(key: string, form: string) {
  const row = formTable(words[key], rules).find((r) => r.form === form)
  return { kanji: row?.kanji ?? [], kana: row?.kana ?? [] }
}

describe('formTable: every Form that the engine supports, for one Word of each Verb Group', () => {
  it.each([
    ['書く', 'godan', 'past', '書いた', 'かいた'],
    ['食べる', 'ichidan', 'polite past negative', '食べませんでした', 'たべませんでした'],
    ['行く', 'iku', 'te-form', '行って', 'いって'],
    ['来る', 'kuru', 'negative', '来ない', 'こない'],
    ['勉強', 'suru', 'polite', '勉強します', 'べんきょうします'],
    ['ある', 'aru', 'negative', 'ない', 'ない'],
    ['いる', 'iru', 'polite', 'います', 'います'],
    ['高い', 'i-adjective', 'past', '高かった', 'たかかった'],
    ['いい', 'ii', 'past', '良かった', 'よかった'],
    ['静かだ', 'na-adjective', 'past', '静かだった', 'しずかだった'],
    ['演ずる', 'zuru', 'negative', '演じない', 'えんじない'],
    ['いらっしゃる', 'honorific', 'polite', 'いらっしゃいます', 'いらっしゃいます'],
    ['問う', 'tou', 'te-form', '問うて', 'とうて'],
    ['学生だ', 'copula', 'past', '学生だった', 'がくせいだった'],
  ])('%s (%s): %s is %s', (key, group, form, kanji, kana) => {
    expect(words[key].group).toBe(group)
    expect(formOf(key, form).kanji).toContain(kanji)
    expect(formOf(key, form).kana).toContain(kana)
  })

  it('starts with the dictionary form, then follows the order of the rules, and leaves out a Form with no result', () => {
    const table = formTable(words['食べる'], rules)
    expect(table[0]).toMatchObject({ form: 'dictionary', label: 'Dictionary', kanji: ['食べる'], kana: ['たべる'] })
    expect(table.map((r) => r.form)).toEqual(['dictionary', ...Object.keys(rules.ichidan).filter((f) => table.some((r) => r.form === f))])
    expect(table.every((r) => r.kanji.length > 0)).toBe(true)
  })

  it('labels each Form in words', () => {
    expect(formTable(words['食べる'], rules).find((r) => r.form === 'te-form negative')?.label).toBe('Te-form negative')
  })

  it('uses the irregular keigo Words and the humble allow-list (issue #30)', () => {
    expect(formTable(words['食べる'], rules, '食べる').find((r) => r.form === 'sonkeigo')?.kanji).toEqual(['召し上がる'])
    expect(formTable(words['分かる'], rules, '分かる').some((r) => r.form === 'kenjougo')).toBe(false)
  })
})
