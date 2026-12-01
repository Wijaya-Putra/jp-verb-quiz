import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { replyPasses, sceneForms, type SceneTurn } from './scenes'
import type { Rules, WordsMap } from './types'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules

const turn: SceneTurn = { prompt: '何を食べますか。', en: 'What will you eat?', word: '食べる', form: 'polite', model: 'ラーメンを食べます。' }
const forms = sceneForms([{ title: 'test', level: 'N5', turns: [turn] }], words, rules)

describe('replyPasses (issue #29)', () => {
  it('passes a reply that contains the target Word in the target Form, in kanji or kana', () => {
    expect(replyPasses('ラーメンを食べます。', turn, forms)).toBe(true)
    expect(replyPasses('すしをたべます', turn, forms)).toBe(true)
    // The app does not judge the rest of the reply.
    expect(replyPasses('食べます', turn, forms)).toBe(true)
  })

  it('fails a reply in the wrong Form, or without the target Word', () => {
    expect(replyPasses('ラーメンを食べました。', turn, forms)).toBe(false)
    expect(replyPasses('ラーメンを食べる。', turn, forms)).toBe(false)
    expect(replyPasses('ラーメンを飲みます。', turn, forms)).toBe(false)
  })

  it('fails a longer Form that starts with the target Form', () => {
    const negative = { ...turn, form: 'polite negative', model: '食べません。' }
    const teForm = { ...turn, form: 'te-form', model: '食べてください。' }
    const both = sceneForms([{ title: 'test', level: 'N5', turns: [negative, teForm] }], words, rules)
    expect(replyPasses('いいえ、食べません。', negative, both)).toBe(true)
    expect(replyPasses('いいえ、食べませんでした。', negative, both)).toBe(false)
    expect(replyPasses('食べてください', teForm, both)).toBe(true)
    expect(replyPasses('食べています', teForm, both)).toBe(false)
    expect(replyPasses('食べてはいけません', teForm, both)).toBe(false)
    // The target Form can still appear again later in the reply.
    expect(replyPasses('食べています。でも、食べてください', teForm, both)).toBe(true)
  })
})
