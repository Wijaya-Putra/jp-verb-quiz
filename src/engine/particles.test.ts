import { describe, expect, it } from 'vitest'
import { DEFAULT_OPTIONS } from './options'
import { particleAnswerAccepted, particleFlag, particleQuizSpecs, type ParticleQuestionsMap } from './particles'

describe('particleAnswerAccepted (issue #121)', () => {
  it('accepts the Particle, and the spoken spelling of は, を and へ', () => {
    expect(particleAnswerAccepted('で', 'で')).toBe(true)
    expect(particleAnswerAccepted('わ', 'は')).toBe(true)
    expect(particleAnswerAccepted('お', 'を')).toBe(true)
    expect(particleAnswerAccepted('え', 'へ')).toBe(true)
  })

  it('accepts no other Particle and no spoken spelling of another Particle', () => {
    expect(particleAnswerAccepted('が', 'は')).toBe(false)
    expect(particleAnswerAccepted('わ', 'が')).toBe(false)
    expect(particleAnswerAccepted('え', 'に')).toBe(false)
  })
})

describe('particleQuizSpecs (issue #121)', () => {
  const sentence = (id: number) => ({ id, ja: `駅へ行く${id}。`, en: 'x', kana: 'えきへいく。', blank: [1, 2] as [number, number], kanaBlank: [2, 3] as [number, number] })
  const data: ParticleQuestionsMap = {
    e: { particle: 'へ', offered: true, sentences: [sentence(1), sentence(2)] },
    ni: { particle: 'に', offered: true, sentences: [sentence(3)] },
    koso: { particle: 'こそ', offered: false, sentences: [sentence(4)] },
  }

  it('gives one question for each sentence of a checked, offered Particle', () => {
    const options = { ...DEFAULT_OPTIONS, flags: { ...DEFAULT_OPTIONS.flags, [particleFlag('ni')]: false, [particleFlag('koso')]: true } }
    const specs = particleQuizSpecs(data, options)
    expect(specs.map((s) => s.id)).toEqual(['e::1', 'e::2'])
    expect(specs[0].particle).toEqual({ ...sentence(1), particle: 'へ' })
  })

  it('checks は, が, を, に, で, へ, と, も, から and まで by default', () => {
    expect(particleQuizSpecs(data, DEFAULT_OPTIONS).map((s) => s.id)).toEqual(['e::1', 'e::2', 'ni::3'])
  })
})
