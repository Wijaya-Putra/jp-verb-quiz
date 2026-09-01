import { describe, expect, it } from 'vitest'
import { BUILTIN_PRESETS } from './builtinPresets'
import { FORM_OPTION_KEYS, GROUP_OPTION_KEYS } from './options'

describe('BUILTIN_PRESETS', () => {
  it('ships exactly the 7-day curriculum, without a "Day N:" prefix in the names', () => {
    const names = Object.keys(BUILTIN_PRESETS)
    expect(names).toHaveLength(7)
    names.forEach((name) => expect(name).not.toMatch(/^Day \d+:/))
  })

  it('every preset satisfies "at least one of plain/polite" so it can actually start a quiz', () => {
    Object.values(BUILTIN_PRESETS).forEach((preset) => {
      expect(preset.flags.plain || preset.flags.polite).toBe(true)
    })
  })

  it('every preset enables at least one word group, so its question pool is non-empty', () => {
    Object.entries(BUILTIN_PRESETS).forEach(([name, preset]) => {
      const anyGroupEnabled = GROUP_OPTION_KEYS.some((key) => preset.flags[key])
      expect(anyGroupEnabled, `${name} enables no verb/adjective group`).toBe(true)
    })
  })

  it('every preset enables at least one conjugation form', () => {
    Object.entries(BUILTIN_PRESETS).forEach(([name, preset]) => {
      const anyFormEnabled = FORM_OPTION_KEYS.some((key) => preset.flags[key])
      expect(anyFormEnabled, `${name} enables no form`).toBe(true)
    })
  })

  it('every preset has a positive integer question count', () => {
    Object.values(BUILTIN_PRESETS).forEach((preset) => {
      expect(Number(preset.numQuestions)).toBeGreaterThan(0)
    })
  })
})
