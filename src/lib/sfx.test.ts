import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getSfxSettings, playCorrectSfx, playTypingSfx, playWrongSfx, setSfxSettings } from './sfx'

const createOscillator = vi.fn()
const createGain = vi.fn()

function makeOscillatorNode() {
  return { type: '', frequency: { value: 0 }, connect: vi.fn(), start: vi.fn(), stop: vi.fn() }
}

function makeGainNode() {
  return { gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() }, connect: vi.fn() }
}

// jsdom doesn't implement Web Audio at all, so sfx.ts's `getAudioContext()` degrades to a
// no-op there - fine for other test files, but this file needs a real fake to assert against.
class FakeAudioContext {
  currentTime = 0
  destination = {}
  createOscillator() {
    const node = makeOscillatorNode()
    createOscillator(node)
    return node
  }
  createGain() {
    const node = makeGainNode()
    createGain(node)
    return node
  }
}

vi.stubGlobal('AudioContext', FakeAudioContext)

describe('sfx', () => {
  beforeEach(() => {
    localStorage.clear()
    createOscillator.mockClear()
    createGain.mockClear()
    setSfxSettings({ volume: 0.5, correctEnabled: true, wrongEnabled: true, typingEnabled: true })
  })

  it('persists settings changes to localStorage and reflects them via getSfxSettings', () => {
    setSfxSettings({ volume: 0.2, typingEnabled: false })
    expect(getSfxSettings()).toMatchObject({ volume: 0.2, typingEnabled: false })
    expect(JSON.parse(localStorage.getItem('sfxSettings')!)).toMatchObject({ volume: 0.2, typingEnabled: false })
  })

  it('plays a tone for a correct answer when enabled', () => {
    playCorrectSfx()
    expect(createOscillator).toHaveBeenCalled()
  })

  it('plays a tone for a wrong answer when enabled', () => {
    playWrongSfx()
    expect(createOscillator).toHaveBeenCalled()
  })

  it('plays a tone while typing when enabled', () => {
    playTypingSfx()
    expect(createOscillator).toHaveBeenCalled()
  })

  it('stays silent for the correct-answer sound specifically when it is disabled', () => {
    setSfxSettings({ correctEnabled: false })
    playCorrectSfx()
    expect(createOscillator).not.toHaveBeenCalled()
  })

  it('stays silent for the wrong-answer sound specifically when it is disabled', () => {
    setSfxSettings({ wrongEnabled: false })
    playWrongSfx()
    expect(createOscillator).not.toHaveBeenCalled()
  })

  it('stays silent for the typing sound specifically when it is disabled', () => {
    setSfxSettings({ typingEnabled: false })
    playTypingSfx()
    expect(createOscillator).not.toHaveBeenCalled()
  })

  it('disabling one sound does not silence the others', () => {
    setSfxSettings({ typingEnabled: false })
    playCorrectSfx()
    expect(createOscillator).toHaveBeenCalled()
  })

  it('treats volume 0 as fully muted, overriding every individual sound toggle', () => {
    setSfxSettings({ volume: 0 })
    playCorrectSfx()
    playWrongSfx()
    playTypingSfx()
    expect(createOscillator).not.toHaveBeenCalled()
  })
})
