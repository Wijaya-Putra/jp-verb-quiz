import { beforeEach, describe, expect, it } from 'vitest'
import { DEFAULT_OPTIONS } from './options'
import { deletePreset, getPresets, saveNewPreset, updatePreset } from './presets'

function clearCookies() {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  })
}

describe('presets (cookie storage)', () => {
  beforeEach(() => {
    clearCookies()
  })

  it('starts empty when no cookie is set', () => {
    expect(getPresets()).toEqual({})
  })

  it('round-trips a saved preset through the cookie', () => {
    saveNewPreset('My Preset', DEFAULT_OPTIONS)
    expect(getPresets()).toEqual({ 'My Preset': DEFAULT_OPTIONS })
  })

  it('updates an existing preset in place', () => {
    saveNewPreset('My Preset', DEFAULT_OPTIONS)
    const changed = { ...DEFAULT_OPTIONS, numQuestions: '20' }
    updatePreset('My Preset', changed)
    expect(getPresets()['My Preset'].numQuestions).toBe('20')
  })

  it('deletes a preset', () => {
    saveNewPreset('My Preset', DEFAULT_OPTIONS)
    deletePreset('My Preset')
    expect(getPresets()).toEqual({})
  })

  it('keeps multiple presets independently', () => {
    saveNewPreset('A', DEFAULT_OPTIONS)
    saveNewPreset('B', { ...DEFAULT_OPTIONS, numQuestions: '5' })
    const presets = getPresets()
    expect(Object.keys(presets).sort()).toEqual(['A', 'B'])
    expect(presets.B.numQuestions).toBe('5')
  })
})
