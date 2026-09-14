const STORAGE_KEY = 'sfxSettings'

export interface SfxSettings {
  volume: number // 0-1
  correctEnabled: boolean
  wrongEnabled: boolean
  typingEnabled: boolean
}

const DEFAULT_SETTINGS: SfxSettings = {
  volume: 0.5,
  correctEnabled: true,
  wrongEnabled: true,
  typingEnabled: true,
}

function loadSettings(): SfxSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

let settings = loadSettings()

export function getSfxSettings(): SfxSettings {
  return settings
}

export function setSfxSettings(partial: Partial<SfxSettings>): SfxSettings {
  settings = { ...settings, ...partial }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  return settings
}

// Module-level (not React state) so play*Sfx() below always reads the latest
// settings directly, without every caller needing to subscribe to a store/context.

let audioContext: AudioContext | undefined

// Not every environment has Web Audio (older browsers, jsdom in tests) - degrade
// to silently doing nothing rather than throwing.
function getAudioContext(): AudioContext | undefined {
  if (typeof AudioContext === 'undefined') return undefined
  audioContext ??= new AudioContext()
  return audioContext
}

/** Plays one short sine-wave tone. Volume 0 is a deliberate no-op, not a silent tone. */
function playTone(frequency: number, durationMs: number, volumeScale: number, delayMs = 0) {
  if (settings.volume <= 0) return
  const ctx = getAudioContext()
  if (!ctx) return

  const startAt = ctx.currentTime + delayMs / 1000
  const endAt = startAt + durationMs / 1000

  const oscillator = ctx.createOscillator()
  oscillator.type = 'sine'
  oscillator.frequency.value = frequency

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(settings.volume * volumeScale, startAt)
  gain.gain.linearRampToValueAtTime(0, endAt)

  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(startAt)
  oscillator.stop(endAt)
}

/** A gentle quick two-note "up" chime. */
export function playCorrectSfx() {
  if (!settings.correctEnabled) return
  playTone(880, 90, 0.25)
  playTone(1175, 130, 0.25, 90)
}

/** A short, low, single-note tone - clearly distinct from correct, but not harsh. */
export function playWrongSfx() {
  if (!settings.wrongEnabled) return
  playTone(220, 160, 0.2)
}

/** A very brief, quiet tick - meant to be barely noticeable per keystroke. */
export function playTypingSfx() {
  if (!settings.typingEnabled) return
  playTone(600, 15, 0.06)
}
