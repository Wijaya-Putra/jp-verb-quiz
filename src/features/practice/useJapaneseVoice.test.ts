import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useJapaneseVoice } from './useJapaneseVoice'

function stubSpeech(voices: Partial<SpeechSynthesisVoice>[]) {
  const synth = Object.assign(new EventTarget(), { getVoices: vi.fn(() => voices), speak: vi.fn() })
  vi.stubGlobal('speechSynthesis', synth)
  return synth
}

afterEach(() => vi.unstubAllGlobals())

describe('useJapaneseVoice', () => {
  it('returns null when the browser has no Web Speech API', () => {
    vi.stubGlobal('speechSynthesis', undefined)
    expect(renderHook(() => useJapaneseVoice()).result.current).toBeNull()
  })

  it('returns null when the browser has no Japanese voice', () => {
    stubSpeech([{ lang: 'en-US' }])
    expect(renderHook(() => useJapaneseVoice()).result.current).toBeNull()
  })

  it('finds a Japanese voice that loads after the first render', () => {
    const voices: Partial<SpeechSynthesisVoice>[] = []
    const synth = stubSpeech(voices)
    const { result } = renderHook(() => useJapaneseVoice())
    expect(result.current).toBeNull()

    voices.push({ lang: 'ja-JP', name: 'Kyoko' })
    act(() => {
      synth.dispatchEvent(new Event('voiceschanged'))
    })
    expect(result.current?.name).toBe('Kyoko')
  })
})
