import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import wordsData from '@/data/words.json'
import { replyPasses, turnAnswers, type WordsMap } from '@/engine'
import { SCENE_FORMS, SCENES } from './data'

const words = wordsData as unknown as WordsMap

describe('Scenes in content/scenes/ (issue #29)', () => {
  it('lists every Scene file', () => {
    const files = readdirSync(join(process.cwd(), 'content/scenes')).filter((f) => f.endsWith('.json'))
    expect(SCENES.map((s) => s.slug + '.json').sort()).toEqual(files.sort())
    expect(SCENES.length).toBeGreaterThanOrEqual(10)
  })

  it.each(SCENES.map((s) => [s.slug, s] as const))('%s: has N5–N4 turns with a known Word and Form, and each model reply passes its turn', (_slug, { scene }) => {
    expect(scene.title).toBeTruthy()
    expect(['N5', 'N4']).toContain(scene.level)
    expect(scene.turns.length).toBeGreaterThan(0)
    for (const turn of scene.turns) {
      expect(words[turn.word]?.unverified, turn.word).not.toBe(true)
      expect(words[turn.word], turn.word).toBeDefined()
      expect(turnAnswers(turn, SCENE_FORMS), `${turn.word} ${turn.form}`).not.toEqual([])
      expect(turn.prompt && turn.en, turn.model).toBeTruthy()
      expect(replyPasses(turn.model, turn, SCENE_FORMS), turn.model).toBe(true)
    }
  })
})
