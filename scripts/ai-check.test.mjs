import { describe, expect, it } from 'vitest'
import { flattenPassage } from '../src/engine/jlpt.ts'
import { aiCheckIsCurrent, checkQuestion, checkRecord, contentHash } from './ai-check.mjs'

const question = {
  id: 'n5-grammar-form-ai-1',
  level: 'N5',
  type: 'grammar-form',
  instruction: '（　）に 何を 入れますか。',
  stem: [{ text: 'わたしは 毎朝 パン（　）食べます。' }],
  choices: ['を', 'に', 'で', 'へ'],
  answer: 0,
  explanation: 'を marks the object of 食べます.',
  source: 'ai',
}
const goodJudge = { natural: true, levelRight: true, explanationRight: true, reasons: 'Natural N5 sentence.' }
/** A fake AI: each solver picks `picks[n]`, and the judge answers `judge`; it records what each role was shown. */
function fakeAi(picks, judge = goodJudge) {
  const shown = []
  let solver = 0
  const ask = async (role, prompt) => {
    shown.push({ role, prompt })
    // The solvers answer 1–4, as the instruction numbers the choices.
    return role === 'solver' ? { choice: picks[solver++] + 1 } : judge
  }
  return { ask, shown }
}
const token = (surface_form, pos = '名詞', word_type = 'KNOWN') => ({ surface_form, basic_form: surface_form, pos, pos_detail_1: '一般', word_type })
const deps = (ai, tokens = [token('パン'), token('を', '助詞')], dictionary = ['パン']) => ({ ask: ai.ask, tokenize: () => tokens, inJmdict: (w) => dictionary.includes(w) })

describe('the AI check of an AI-written question (issue #127)', () => {
  it('passes when 3 solvers pick the keyed answer, the judge agrees and every word is in JMdict, and stores the hash of the content', async () => {
    const ai = fakeAi([0, 0, 0])
    const result = await checkQuestion(question, deps(ai))
    expect(result.passed).toBe(true)
    expect(result.hash).toBe(contentHash(question))
    expect(result.solvers).toEqual([0, 0, 0])
    expect(result.judge.reasons).toBe('Natural N5 sentence.')
    const solverPrompts = ai.shown.filter((s) => s.role === 'solver').map((s) => s.prompt)
    expect(solverPrompts).toHaveLength(3)
    // The solvers never see the answer key or the explanation.
    for (const p of solverPrompts) expect(p).not.toContain(question.explanation)
  })

  it('fails when one solver picks another choice', async () => {
    expect((await checkQuestion(question, deps(fakeAi([0, 2, 0])))).passed).toBe(false)
  })

  it('fails when the judge finds the Japanese unnatural, the level wrong or the explanation wrong', async () => {
    for (const bad of [{ natural: false }, { levelRight: false }, { explanationRight: false }]) {
      expect((await checkQuestion(question, deps(fakeAi([0, 0, 0], { ...goodJudge, ...bad })))).passed).toBe(false)
    }
  })

  it('fails on a word that kuromoji does not know or that is not in JMdict, but not on particles', async () => {
    const unknown = await checkQuestion(question, deps(fakeAi([0, 0, 0]), [token('パン'), token('ぽよ', '名詞', 'UNKNOWN')]))
    expect(unknown).toMatchObject({ passed: false, unknownWords: ['ぽよ'] })
    const notInJmdict = await checkQuestion(question, deps(fakeAi([0, 0, 0]), [token('パン'), token('を', '助詞')], []))
    expect(notInJmdict).toMatchObject({ passed: false, unknownWords: ['パン'] })
  })
})

describe('the AI check of a passage record (issue #130)', () => {
  const passage = {
    id: 'n5-short-passage-ai-1',
    level: 'N5',
    type: 'short-passage',
    instruction: 'つぎの ぶんしょうを 読んで、しつもんに こたえて ください。',
    passage: [{ text: 'けさ パンを 食べました。' }, { text: 'それから', target: true }, { text: ' 学校へ 行きました。' }],
    source: 'ai',
    questions: [
      { stem: [{ text: 'けさ 何を 食べましたか。' }], choices: ['パン', 'ごはん', 'りんご', 'たまご'], answer: 0, explanation: 'けさ パンを 食べました.' },
      { stem: [{ text: '「それから」は いつですか。' }], choices: ['あさ', 'ひる', 'よる', 'きのう'], answer: 0, explanation: 'After breakfast.' },
    ],
  }
  const known = [token('パン')]

  it('shows each solver the passage with the underlined part in 【】, and stores a passed result in each question', async () => {
    const ai = fakeAi([0, 0, 0, 0, 0, 0])
    const { record, checked } = await checkRecord(passage, deps(ai, known))
    expect(checked.map((c) => c.id)).toEqual(['n5-short-passage-ai-1-1', 'n5-short-passage-ai-1-2'])
    expect(ai.shown.find((s) => s.role === 'solver').prompt).toContain('けさ パンを 食べました。【それから】 学校へ 行きました。')
    expect(record.questions.map((q) => q.aiCheck.passed)).toEqual([true, true])
    expect(flattenPassage(record).every(aiCheckIsCurrent)).toBe(true)
    // Checked once: a second run asks no AI.
    const again = fakeAi([])
    expect((await checkRecord(record, deps(again, known))).checked).toEqual([])
    expect(again.shown).toEqual([])
  })

  it('drops the whole passage when one of its questions fails', async () => {
    const { record } = await checkRecord(passage, deps(fakeAi([0, 0, 0, 0, 1, 0]), known))
    expect(record).toBeNull()
  })
})
