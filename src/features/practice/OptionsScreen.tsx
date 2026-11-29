import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { BUILTIN_PRESETS, DISPLAY_MODE_OPTIONS, FORM_OPTION_KEYS, GROUP_OPTION_KEYS, LEVEL_OPTION_KEYS } from '@/engine'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'

const LABELS: Record<string, string> = {
  plain: 'Plain', polite: 'Polite', negative: 'Negative', past: 'Past', 'te-form': 'て form',
  progressive: 'Progressive', desire: 'Desire', volitional: 'Volitional', potential: 'Potential',
  conditional: 'Conditional (たら)', provisional: 'Provisional (ば)', imperative: 'Imperative',
  passive: 'Passive', causative: 'Causative',
  godan: 'Godan verbs', ichidan: 'Ichidan verbs', zuru: '〜ずる verbs', honorific: 'Honorific 〜ゃる/〜さる verbs', tou: '問う verb', iku: '行く verb', kuru: '来る verb', suru: 'する verbs',
  aru: 'ある verb', iru: 'いる verbs', 'i-adjective': 'い adjectives', 'na-adjective': 'な adjectives', ii: 'いい adjective', copula: 'Copula (だ)',
  common: 'Top 100 Common Verbs', n5: 'JLPT N5 (est.)', n4: 'JLPT N4 (est.)', n3: 'JLPT N3 (est.)', n2: 'JLPT N2 (est.)', n1: 'JLPT N1 (est.)',
  nolevel: 'No level (words from JMdict)',
}

const FORM_GLOSSARY: Record<string, string> = {
  plain: 'The casual dictionary-style form, used with friends and family.',
  polite: 'The ~ます style form, used in formal or polite speech.',
  negative: '"not doing/being" — plain ない or polite ません.',
  past: 'A completed action — plain た or polite ました.',
  'te-form': 'The ~て form, used to link actions, make requests, or build other forms.',
  progressive: 'An ongoing action — "~ている" ("is doing").',
  desire: '"want to" — the ~たい form.',
  volitional: '"let\'s / shall we" — ~よう or ~ましょう.',
  potential: '"can do" — the ability form.',
  conditional: '"if/when" — the ~たら form.',
  provisional: '"if" — the ~ば form.',
  imperative: 'A direct command form.',
  passive: '"is done to" — the passive voice.',
  causative: '"make/let someone do" — the causative form.',
}

// The first three days of the built-in curriculum: one click from page load to the first question.
const QUICK_START_PRESETS = Object.keys(BUILTIN_PRESETS).slice(0, 3)

type Engine = ReturnType<typeof useQuizEngine>

export function OptionsScreen(engine: Engine) {
  const { options, presets, poolSize, sentencesLoading, wordsLoading, startError } = engine
  const [selectedPreset, setSelectedPreset] = useState('')

  const builtinNames = Object.keys(BUILTIN_PRESETS)
  const presetNames = Object.keys(presets).sort()
  const isBuiltinSelected = builtinNames.includes(selectedPreset)

  function handleSaveNew() {
    const name = window.prompt('Name this preset:')
    if (!name) return
    if (builtinNames.includes(name)) {
      window.alert(`"${name}" is a built-in preset name and can't be overwritten. Please choose a different name.`)
      return
    }
    engine.saveAsNewPreset(name)
    setSelectedPreset(name)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold">Japanese Conjugation Drill</h1>
        <p className="text-muted-foreground text-sm">Select what you want to include or focus on and hit go.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick start</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {QUICK_START_PRESETS.map((name) => (
            <Button key={name} size="lg" className="h-auto flex-col py-3" onClick={() => engine.startPreset(name)}>
              <span>{name}</span>
              <span className="text-xs font-normal opacity-80">{BUILTIN_PRESETS[name].numQuestions} questions</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Preset</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-2">
          <Select
            value={selectedPreset}
            onValueChange={(value) => {
              setSelectedPreset(value)
              engine.applyPreset(value)
            }}
          >
            <SelectTrigger className="w-full flex-1" aria-label="Select preset">
              <SelectValue placeholder="-- Select preset --" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Built-in</SelectLabel>
                {builtinNames.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectGroup>
              {presetNames.length > 0 && (
                <SelectGroup>
                  <SelectLabel>My presets</SelectLabel>
                  {presetNames.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              )}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleSaveNew}>
            Save New
          </Button>
          <Button variant="outline" disabled={!selectedPreset || isBuiltinSelected} onClick={() => engine.updateSelectedPreset(selectedPreset)}>
            Update
          </Button>
          <Button
            variant="outline"
            disabled={!selectedPreset || isBuiltinSelected}
            onClick={() => {
              engine.removePreset(selectedPreset)
              setSelectedPreset('')
            }}
          >
            Delete
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex flex-wrap items-end gap-6">
          <div className="space-y-1.5">
            <Label htmlFor="numQuestions">Number of Questions</Label>
            <Input
              id="numQuestions"
              type="number"
              min={1}
              className="w-32"
              value={options.numQuestions}
              onChange={(e) => engine.setNumQuestions(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="questionFocus">Question Focus</Label>
            <Select value={options.questionFocus} onValueChange={engine.setQuestionFocus}>
              <SelectTrigger id="questionFocus" className="w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {FORM_OPTION_KEYS.filter((k) => k !== 'plain' && k !== 'polite').map((k) => (
                  <SelectItem key={k} value={k}>
                    {LABELS[k]}
                  </SelectItem>
                ))}
                <SelectItem value="tetakei">Godan て / た form</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Button size="lg" onClick={engine.startQuiz}>
              Go
            </Button>
          </div>
          <Button variant="secondary" onClick={engine.resetToDefaults}>
            Reset
          </Button>
          <Button variant="outline" asChild>
            <Link href="/progress">Progress</Link>
          </Button>
          <Badge variant="secondary" className="ml-auto text-sm">
            {wordsLoading ? 'Loading Words…' : sentencesLoading ? 'Loading example sentences…' : `${options.flags.fill_in_blank ? 'Fill-in-the-Blank Questions' : 'Question pool size'}: ${poolSize}`}
          </Badge>
        </CardContent>
      </Card>

      {startError && <p className="text-destructive text-center text-sm">{startError}</p>}
      {!options.flags.plain && !options.flags.polite && (
        <p className="text-destructive text-center text-sm">You must select at least one of 'Plain' and 'Polite'.</p>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <OptionGroup title="Forms" keys={FORM_OPTION_KEYS} options={options} onToggle={engine.setFlag} onToggleAll={engine.setFlags} />
        <div className="space-y-6">
          <OptionGroup
            title="Verbs"
            keys={GROUP_OPTION_KEYS.filter((k) => !['i-adjective', 'na-adjective', 'ii'].includes(k))}
            options={options}
            onToggle={engine.setFlag}
            onToggleAll={engine.setFlags}
          />
          <OptionGroup title="Adjectives" keys={['i-adjective', 'na-adjective', 'ii']} options={options} onToggle={engine.setFlag} onToggleAll={engine.setFlags} />
        </div>
        <OptionGroup title="JLPT (estimated) / Filters" keys={LEVEL_OPTION_KEYS} options={options} onToggle={engine.setFlag} onToggleAll={engine.setFlags} />
      </div>

      <Separator />

      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor="displayMode" className="font-normal">
              Word display
            </Label>
            <Select value={options.displayMode} onValueChange={engine.setDisplayMode}>
              <SelectTrigger id="displayMode" className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DISPLAY_MODE_OPTIONS.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <SwitchRow id="trick" label="Trick questions (answer may match the given form)" options={options} onToggle={engine.setFlag} />
          <SwitchRow id="uncommon" label="Include uncommon words (JMdict gives them no common-priority tag)" options={options} onToggle={engine.setFlag} />
          <SwitchRow id="go_to_next_question" label="Automatically go to the next question on success" options={options} onToggle={engine.setFlag} />
          <SwitchRow
            id="fill_in_blank"
            label="Fill-in-the-Blank: type the word in the form that a real example sentence uses (only words and forms with a sentence)"
            options={options}
            onToggle={engine.setFlag}
          />
        </CardContent>
      </Card>

      <div className="space-y-3 rounded-lg border p-4 text-sm">
        <h2 className="font-medium">How to use this drill &amp; what each form means</h2>
        <p className="text-muted-foreground">
          Pick which conjugation forms, verb groups, and estimated JLPT levels to include below (no official JLPT word list exists), set how many questions you want, then hit <strong>Go</strong>.
          Each question shows a word in one form and asks you to convert it to another — type your answer in kanji or hiragana (typing romaji
          auto-converts to kana as you go). You can request a hint before answering, and every answer shows an explanation once submitted.
        </p>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
          {FORM_OPTION_KEYS.map((key) => (
            <div key={key}>
              <dt className="inline font-medium">{LABELS[key]}: </dt>
              <dd className="text-muted-foreground inline">{FORM_GLOSSARY[key]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function OptionGroup({
  title,
  keys,
  options,
  onToggle,
  onToggleAll,
}: {
  title: string
  keys: readonly string[]
  options: Engine['options']
  onToggle: (key: string, value: boolean) => void
  onToggleAll: (keys: readonly string[], value: boolean) => void
}) {
  const allChecked = keys.every((key) => options.flags[key] ?? false)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2">
          <Checkbox id={`${title}-select-all`} checked={allChecked} onCheckedChange={(checked) => onToggleAll(keys, checked === true)} />
          <Label htmlFor={`${title}-select-all`} className="text-muted-foreground text-xs font-normal">
            Select all
          </Label>
        </div>
        {keys.map((key) => (
          <div key={key} className="flex items-center gap-2">
            <Checkbox id={key} checked={options.flags[key] ?? false} onCheckedChange={(checked) => onToggle(key, checked === true)} />
            <Label htmlFor={key} className="font-normal">
              {LABELS[key] ?? key}
            </Label>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function SwitchRow({ id, label, options, onToggle }: { id: string; label: string; options: Engine['options']; onToggle: (key: string, value: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
      <Switch id={id} checked={options.flags[id] ?? false} onCheckedChange={(checked) => onToggle(id, checked)} />
    </div>
  )
}
