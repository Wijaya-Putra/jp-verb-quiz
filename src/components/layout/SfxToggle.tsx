import { Volume2, VolumeX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { useSfxSettings } from '@/hooks/useSfxSettings'
import type { SfxSettings } from '@/lib/sfx'

export function SfxToggle() {
  const { settings, setSettings } = useSfxSettings()
  const muted = settings.volume === 0
  const label = muted ? 'Sound effects are muted' : 'Sound effect settings'

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon-sm" aria-label={label} title={label}>
          {muted ? <VolumeX /> : <Volume2 />}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="sfx-volume" className="font-normal">
            Volume
          </Label>
          <input
            id="sfx-volume"
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={settings.volume}
            onChange={(e) => setSettings({ volume: Number(e.target.value) })}
            className="accent-primary w-32"
          />
        </div>
        <SfxRow id="correctEnabled" label="Correct answer sound" settings={settings} setSettings={setSettings} />
        <SfxRow id="wrongEnabled" label="Wrong answer sound" settings={settings} setSettings={setSettings} />
        <SfxRow id="typingEnabled" label="Typing sound" settings={settings} setSettings={setSettings} />
      </PopoverContent>
    </Popover>
  )
}

function SfxRow({
  id,
  label,
  settings,
  setSettings,
}: {
  id: 'correctEnabled' | 'wrongEnabled' | 'typingEnabled'
  label: string
  settings: SfxSettings
  setSettings: (partial: Partial<SfxSettings>) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
      <Switch id={id} checked={settings[id]} onCheckedChange={(checked) => setSettings({ [id]: checked })} />
    </div>
  )
}
