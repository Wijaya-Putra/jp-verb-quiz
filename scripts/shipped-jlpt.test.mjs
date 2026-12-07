// The content check of ADR 0006 over the shipped JLPT Drill questions: fast, no AI, runs in `npm run check`.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { JLPT_LEVELS, JLPT_TYPES } from '@/engine/jlpt'
import { JLPT_CONTENT } from '@/features/practice/jlptContent'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'jlpt')
/** [level, type, questions] for each content file data/jlpt/<level>/<type>.json. */
const files = () =>
  readdirSync(dir).flatMap((level) => readdirSync(join(dir, level)).map((file) => [level.toUpperCase(), file.replace(/\.json$/, ''), JSON.parse(readFileSync(join(dir, level, file), 'utf8'))]))

/** "id: why" for each bad question of one content file. */
function problems(level, type, questions) {
  const found = []
  for (const q of questions) {
    const bad = (why) => found.push(`${q.id}: ${why}`)
    if (!JLPT_LEVELS.includes(q.level) || q.level !== level) bad(`unknown level ${q.level} or not the level of its file`)
    if (!JLPT_TYPES.some((t) => t.id === q.type) || q.type !== type) bad(`unknown type ${q.type} or not the type of its file`)
    if (!Array.isArray(q.choices) || q.choices.length !== 4 || new Set(q.choices).size !== 4 || q.choices.some((c) => !c?.trim())) bad('not 4 different choices')
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) bad('no valid answer index')
    if (!q.explanation?.trim()) bad('no explanation')
    if (!q.instruction?.trim() || !q.stem?.length) bad('no instruction or no stem')
    if (q.source === 'ai' ? q.aiCheck?.passed !== true : q.source !== 'generated') bad('an AI-written question without a passed AI check, or an unknown source')
  }
  return found
}

describe('the shipped JLPT Drill questions (issue #123)', () => {
  it('each have a known level and type, 4 different choices, a valid answer index and an explanation', () => {
    expect(files().flatMap(([level, type, questions]) => problems(level, type, questions))).toEqual([])
  })

  it('have unique IDs', () => {
    const ids = files().flatMap(([, , questions]) => questions.map((q) => q.id))
    expect(ids.length).toBe(new Set(ids).size)
  })

  it('are all offered on the Practice page, and every offered type has a content file', () => {
    const shipped = files().map(([level, type]) => `${level}/${type}`).sort()
    const offered = Object.entries(JLPT_CONTENT).flatMap(([level, types]) => Object.keys(types).map((type) => `${level}/${type}`)).sort()
    expect(offered).toEqual(shipped)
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
  })
})
