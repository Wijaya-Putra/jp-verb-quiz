import type { QuizOptions } from './types'

export const PRESETS_COOKIE_NAME = 'conjugationDrillPresets'

export type PresetMap = Record<string, QuizOptions>

// ponytail: cookies cap out around 4KB total, so this comfortably holds a
// handful of presets but not an unbounded list. Move to localStorage (or a
// backend) if that ever becomes a real constraint.
export function setCookie(name: string, value: string, days: number): void {
  const date = new Date()
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/; SameSite=Lax`
}

export function getCookie(name: string): string | null {
  const nameEQ = name + '='
  const parts = document.cookie.split(';')

  for (const part of parts) {
    const trimmed = part.trim()
    if (trimmed.indexOf(nameEQ) === 0) {
      return decodeURIComponent(trimmed.substring(nameEQ.length))
    }
  }

  return null
}

export function getPresets(): PresetMap {
  const text = getCookie(PRESETS_COOKIE_NAME)
  return text ? JSON.parse(text) : {}
}

export function savePresets(presets: PresetMap): void {
  setCookie(PRESETS_COOKIE_NAME, JSON.stringify(presets), 365)
}

export function saveNewPreset(name: string, options: QuizOptions): PresetMap {
  const presets = getPresets()
  presets[name] = options
  savePresets(presets)
  return presets
}

export function updatePreset(name: string, options: QuizOptions): PresetMap {
  return saveNewPreset(name, options)
}

export function deletePreset(name: string): PresetMap {
  const presets = getPresets()
  delete presets[name]
  savePresets(presets)
  return presets
}
