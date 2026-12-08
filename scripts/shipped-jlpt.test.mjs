// The content check of ADR 0006 over the shipped JLPT Drill questions: fast, no AI, runs in `npm run check`.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { flattenPassage, JLPT_LEVELS, JLPT_TYPES, recordQuestions } from '@/engine/jlpt'
import { JLPT_CONTENT } from '@/features/practice/jlptContent'
import { aiCheckIsCurrent, contentHash } from './ai-check.mjs'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'jlpt')
/** [level, type, questions] for each content file data/jlpt/<level>/<type>.json. */
const files = () =>
  readdirSync(dir).flatMap((level) => readdirSync(join(dir, level)).map((file) => [level.toUpperCase(), file.replace(/\.json$/, ''), JSON.parse(readFileSync(join(dir, level, file), 'utf8'))]))

/** "id: why" for each bad question of one content file. */
function problems(level, type, records) {
  const found = []
  // A Reading record is a passage with its questions (issue #130): each question is checked with the passage.
  const questions = records.flatMap((r) => {
    if (!('questions' in r)) return [r]
    if (!r.passage?.length || !r.questions?.length) found.push(`${r.id}: no passage or no questions`)
    return flattenPassage(r)
  })
  for (const q of questions) {
    const bad = (why) => found.push(`${q.id}: ${why}`)
    if (!JLPT_LEVELS.includes(q.level) || q.level !== level) bad(`unknown level ${q.level} or not the level of its file`)
    if (!JLPT_TYPES.some((t) => t.id === q.type) || q.type !== type) bad(`unknown type ${q.type} or not the type of its file`)
    if (!Array.isArray(q.choices) || q.choices.length !== 4 || new Set(q.choices).size !== 4 || q.choices.some((c) => !c?.trim())) bad('not 4 different choices')
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) bad('no valid answer index')
    if (!q.explanation?.trim()) bad('no explanation')
    if (!q.instruction?.trim() || !q.stem?.length) bad('no instruction or no stem')
    if (q.source === 'ai' ? !aiCheckIsCurrent(q) : q.source !== 'generated') bad('an AI-written question without a passed AI check of its current content, or an unknown source')
    if (type === 'sentence-building') {
      const slots = q.stem?.filter((p) => p.slot) ?? []
      const star = slots.findIndex((p) => p.slot === 'star')
      if (slots.length !== 4 || slots.filter((p) => p.slot === 'star').length !== 1) bad('not 4 slots with one ★')
      if ([...(q.order ?? [])].sort().join('') !== '0123' || q.order[star] !== q.answer) bad('no order of the 4 pieces, or the answer is not the piece of the ★ slot')
    }
    if (q.choiceParts && q.choiceParts.map((parts) => parts.map((p) => p.text).join('')).join('|') !== q.choices.join('|')) bad('the furigana of the choices do not spell the choices')
  }
  return found
}

describe('the shipped JLPT Drill questions (issue #123)', () => {
  it('each have a known level and type, 4 different choices, a valid answer index and an explanation', () => {
    expect(files().flatMap(([level, type, questions]) => problems(level, type, questions))).toEqual([])
  })

  it('have unique IDs', () => {
    const ids = files().flatMap(([, , records]) => records.flatMap(recordQuestions).map((q) => q.id))
    expect(ids.length).toBe(new Set(ids).size)
  })

  it('are all offered on the Practice page, and every offered type has a content file', () => {
    const shipped = files().map(([level, type]) => `${level}/${type}`).sort()
    const offered = Object.entries(JLPT_CONTENT).flatMap(([level, types]) => Object.keys(types).map((type) => `${level}/${type}`)).sort()
    expect(offered).toEqual(shipped)
  })

  it('fail the check for an AI-written question with no AI check result, a failed one, or one for older content (issue #127)', () => {
    const ai = { id: 'a', level: 'N5', type: 'kanji-reading', instruction: 'x', stem: [{ text: 'x', target: true }], choices: ['あ', 'い', 'う', 'え'], answer: 0, explanation: 'x', source: 'ai' }
    const checked = { ...ai, aiCheck: { passed: true, hash: contentHash(ai) } }
    expect(problems('N5', 'kanji-reading', [checked])).toEqual([])
    const bad = [{ ...ai, id: 'none' }, { ...checked, id: 'failed', aiCheck: { ...checked.aiCheck, passed: false } }, { ...checked, id: 'changed', answer: 1 }]
    expect(problems('N5', 'kanji-reading', bad).map((p) => p.split(':')[0])).toEqual(['none', 'failed', 'changed'])
  })

  it('put the ★ of 文の組み立て in slot 3 for about 85–90% of items, and in slot 1 or 4 only at N1–N2 (issue #126)', () => {
    for (const [level, type, questions] of files().filter(([, type]) => type === 'sentence-building')) {
      const stars = questions.map((q) => q.stem.filter((p) => p.slot).findIndex((p) => p.slot === 'star') + 1)
      const share = stars.filter((s) => s === 3).length / stars.length
      const long = ['N1', 'N2'].includes(level)
      // At N1–N2, slots 1 and 4 take about 4% too.
      expect(share, `${level}/${type}`).toBeGreaterThanOrEqual(long ? 0.81 : 0.85)
      expect(share, `${level}/${type}`).toBeLessThanOrEqual(0.9)
      if (!long) expect(stars.filter((s) => s === 1 || s === 4), `${level}/${type}`).toEqual([])
    }
  })

  it('fail the check for a wrong level, repeated choices, a bad answer index, no explanation or an unchecked AI-written question', () => {
    const good = { id: 'a', level: 'N5', type: 'kanji-reading', instruction: 'x', stem: [{ text: 'x', target: true }], choices: ['あ', 'い', 'う', 'え'], answer: 0, explanation: 'x', source: 'generated' }
    expect(problems('N5', 'kanji-reading', [good])).toEqual([])
    const bad = [
      { ...good, id: 'level', level: 'N6' },
      { ...good, id: 'choices', choices: ['あ', 'あ', 'う', 'え'] },
      { ...good, id: 'answer', answer: 4 },
      { ...good, id: 'explanation', explanation: ' ' },
      { ...good, id: 'ai', source: 'ai', aiCheck: { passed: false } },
    ]
    expect(problems('N5', 'kanji-reading', bad).map((p) => p.split(':')[0])).toEqual(['level', 'choices', 'answer', 'explanation', 'ai'])
    const slot = (s) => ({ text: '＿', slot: s })
    const building = { ...good, type: 'sentence-building', stem: [slot('blank'), slot('blank'), slot('star'), slot('blank')], order: [2, 0, 3, 1], answer: 3 }
    expect(problems('N5', 'sentence-building', [building])).toEqual([])
    expect(problems('N5', 'sentence-building', [{ ...building, answer: 0 }])).toHaveLength(1)
    expect(problems('N5', 'sentence-building', [{ ...building, stem: building.stem.slice(0, 3) }])).toHaveLength(1)
    expect(problems('N5', 'sentence-building', [{ ...building, choiceParts: [[{ text: 'あ' }], [{ text: 'い' }], [{ text: 'う' }], [{ text: 'お' }]] }])).toHaveLength(1)
  })
})

describe('the shipped Reading passages (issue #130)', () => {
  const question = { stem: [{ text: 'x' }], choices: ['あ', 'い', 'う', 'え'], answer: 0, explanation: 'x' }
  const record = { id: 'p', level: 'N5', type: 'short-passage', instruction: 'x', passage: [{ text: 'x' }], source: 'ai', questions: [question] }
  const checked = (r) => ({ ...r, questions: r.questions.map((q, i) => ({ ...q, aiCheck: { passed: true, hash: contentHash({ ...flattenPassage(r)[i], aiCheck: undefined }) } })) })

  it('check each question of a passage record, with the passage, and fail a record with no passage or no questions', () => {
    expect(problems('N5', 'short-passage', [checked(record)])).toEqual([])
    expect(problems('N5', 'short-passage', [record])).toHaveLength(1)
    expect(problems('N5', 'short-passage', [checked({ ...record, questions: [{ ...question, answer: 5 }] })]).length).toBeGreaterThan(0)
    expect(problems('N5', 'short-passage', [{ ...record, passage: [] }])).toContain('p: no passage or no questions')
    expect(problems('N5', 'short-passage', [{ ...record, questions: [] }])).toContain('p: no passage or no questions')
  })
})
