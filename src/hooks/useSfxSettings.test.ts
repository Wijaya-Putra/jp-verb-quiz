import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { setSfxSettings } from '@/lib/sfx'
import { useSfxSettings } from './useSfxSettings'

describe('useSfxSettings', () => {
  beforeEach(() => {
    localStorage.clear()
    // localStorage.clear() alone doesn't reset sfx.ts's in-memory settings cache -
    // it's module-level, not React state, so it survives across tests in this file.
    setSfxSettings({ volume: 0.5, correctEnabled: true, wrongEnabled: true, typingEnabled: true })
  })

  it('starts from the default settings', () => {
    const { result } = renderHook(() => useSfxSettings())
    expect(result.current.settings).toEqual({ volume: 0.5, correctEnabled: true, wrongEnabled: true, typingEnabled: true })
  })

  it('updating settings re-renders with the new values and persists them for next time', () => {
    const { result } = renderHook(() => useSfxSettings())

    act(() => result.current.setSettings({ volume: 0.8, wrongEnabled: false }))

    expect(result.current.settings.volume).toBe(0.8)
    expect(result.current.settings.wrongEnabled).toBe(false)
    expect(result.current.settings.correctEnabled).toBe(true) // untouched fields stay as-is
    expect(JSON.parse(localStorage.getItem('sfxSettings')!)).toMatchObject({ volume: 0.8, wrongEnabled: false })
  })
})
