import { useState } from 'react'
import { getSfxSettings, setSfxSettings, type SfxSettings } from '@/lib/sfx'

export function useSfxSettings() {
  const [settings, setSettingsState] = useState<SfxSettings>(getSfxSettings)

  function setSettings(partial: Partial<SfxSettings>) {
    setSettingsState(setSfxSettings(partial))
  }

  return { settings, setSettings }
}
