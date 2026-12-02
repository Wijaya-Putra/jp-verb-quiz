import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { BUILTIN_PRESETS, DISPLAY_MODE_OPTIONS, FORM_OPTION_KEYS, GROUP_OPTION_KEYS, LEVEL_OPTION_KEYS, type QuizOptions } from '@/engine'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ModePicker } from './ModePicker'
import { LABELS } from './optionLabels'

const ADJECTIVE_KEYS = ['i-adjective', 'na-adjective', 'ii']
const VERB_KEYS = GROUP_OPTION_KEYS.filter((k) => !ADJECTIVE_KEYS.includes(k))

type Engine = ReturnType<typeof useQuizEngine>

const AND_LIST = new Intl.ListFormat('en', { type: 'conjunction' })

function presetSummary(options: QuizOptions) {
  return `${options.numQuestions} questions: ${AND_LIST.format(FORM_OPTION_KEYS.filter((k) => options.flags[k]).map((k) => LABELS[k]))}`
}

/** Where the learner pressed start, so that a start error shows under that step. */
type Step = 'mode' | 'preset' | 'custom'

const BUILTIN_NAMES = Object.keys(BUILTIN_PRESETS)

/** The start of /practice in two steps: choose a mode, then a Preset and Start. The Custom options sit behind Customise. */
export function OptionsScreen(engine: Engine) {
  const { presets, startError } = engine
  const [customOpen, setCustomOpen] = useState(false)
  const [selected, setSelected] = useState(BUILTIN_NAMES[0])
  const [errorStep, setErrorStep] = useState<Step>('preset')
  const isMobile = useMediaQuery('(max-width: 767px)')

  const savedNames = Object.keys(presets).sort()
  // After a Delete, the selected name no longer exists: fall back to the first built-in Preset.
  const currentName = BUILTIN_PRESETS[selected] || presets[selected] ? selected : BUILTIN_NAMES[0]

  function errorFor(step: Step) {
    if (!startError || errorStep !== step) return null
    return (
      <p role="alert" className="text-destructive text-sm">
        {startError}
      </p>
    )
  }

  const custom = (
    <CustomOptions
      engine={engine}
      error={errorFor('custom')}
      onGo={() => {
        setErrorStep('custom')
        engine.startQuiz()
      }}
    />
  )

  return (
    <main className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">Practice</h1>

      <section aria-label="Mode" className="space-y-3">
        <h2 className="text-lg font-semibold">1. Choose a mode</h2>
        <ModePicker
          meaning={engine.options.flags.meaning_quiz === true}
          onMeaning={(on) => engine.setFlag('meaning_quiz', on)}
          onScenes={engine.openScenes}
          dueCount={engine.reviews.due.length}
          nextDue={engine.reviews.next}
          onReview={() => {
            setErrorStep('mode')
            engine.startReview()
          }}
        />
        {errorFor('mode')}
      </section>

      <section aria-label="Preset" className="space-y-3">
        <h2 className="text-lg font-semibold">2. Choose a Preset</h2>
        <ul role="radiogroup" aria-label="Preset" className="space-y-2">
          {[...BUILTIN_NAMES, ...savedNames].map((name, i) => {
            const mine = !BUILTIN_PRESETS[name]
            return (
              <li key={name} className="has-[:checked]:border-foreground has-[:checked]:ring-foreground bg-background flex items-center gap-2 rounded-md border has-[:checked]:ring-1">
                <label className="flex flex-1 cursor-pointer items-start gap-3 px-3 py-2">
                  <input
                    type="radio"
                    name="preset"
                    value={name}
                    checked={name === currentName}
                    onChange={() => setSelected(name)}
                    aria-describedby={(mine ? `preset-mine-${i} ` : '') + `preset-summary-${i}`}
                    className="accent-primary mt-1.5 size-4"
                  />
                  <span>
                    <span className="font-medium">{name}</span>
                    {mine && (
                      <Badge id={`preset-mine-${i}`} aria-hidden variant="secondary" className="ml-2">
                        Mine
                      </Badge>
                    )}
                    <span id={`preset-summary-${i}`} aria-hidden className="text-muted-foreground block text-sm">
                      {presetSummary(BUILTIN_PRESETS[name] ?? presets[name])}
                    </span>
                  </span>
                </label>
                {mine && (
                  <Button variant="ghost" size="sm" className="mr-2" aria-label={`Delete ${name}`} onClick={() => engine.removePreset(name)}>
                    Delete
                  </Button>
                )}
              </li>
            )
          })}
        </ul>
        <Button
          size="lg"
          className="w-full sm:w-auto"
          onClick={() => {
            setErrorStep('preset')
            engine.startPreset(currentName)
          }}
        >
          Start
        </Button>
        {errorFor('preset')}
      </section>

      <Button variant="outline" aria-expanded={customOpen} aria-controls={isMobile ? undefined : 'custom-options'} onClick={() => setCustomOpen((open) => !open)}>
        <SlidersHorizontal />
        Customise
      </Button>

      {isMobile ? (
        <Sheet open={customOpen} onOpenChange={setCustomOpen}>
          <SheetContent side="bottom" className="max-h-[90svh] overflow-y-auto" aria-describedby={undefined}>
            <SheetHeader>
              <SheetTitle>Custom options</SheetTitle>
            </SheetHeader>
            <div className="px-4 pb-6">{custom}</div>
          </SheetContent>
        </Sheet>
      ) : (
        customOpen && (
          <section id="custom-options" aria-label="Custom options" className="rounded-lg border p-4 sm:p-6">
            {custom}
          </section>
        )
      )}
    </main>
  )
}

function CustomOptions({ engine, error, onGo }: { engine: Engine; error: React.ReactNode; onGo: () => void }) {
  const { options, poolSize, sentencesLoading, wordsLoading } = engine
  const [presetName, setPresetName] = useState('')
  const [saveError, setSaveError] = useState('')

  function save(e: React.FormEvent) {
    e.preventDefault()
    const name = presetName.trim()
    if (!name) return
    if (BUILTIN_PRESETS[name]) {
      setSaveError(`"${name}" is a built-in Preset name. Choose a different name.`)
      return
    }
    setSaveError('')
    engine.saveAsNewPreset(name)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="numQuestions">Number of Questions</Label>
          <Input id="numQuestions" type="number" inputMode="numeric" min={1} className="w-28" value={options.numQuestions} onChange={(e) => engine.setNumQuestions(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="questionFocus">Question Focus</Label>
          <Select value={options.questionFocus} onValueChange={engine.setQuestionFocus}>
            <SelectTrigger id="questionFocus" className="w-52">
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
        <div className="flex gap-2">
          <Button size="lg" onClick={onGo}>
            Go
          </Button>
          <Button size="lg" variant="secondary" onClick={engine.resetToDefaults}>
            Reset
          </Button>
        </div>
      </div>
      {error}
      <Badge variant="secondary" className="text-sm" aria-live="polite">
        {wordsLoading ? 'Loading Words…' : sentencesLoading ? 'Loading example sentences…' : `${options.flags.meaning_quiz ? 'Words' : options.flags.fill_in_blank ? 'Fill-in-the-Blank Questions' : 'Quiz Pool size'}: ${poolSize}`}
      </Badge>

      {!options.flags.plain && !options.flags.polite && <p className="text-destructive text-sm">You must select at least one of 'Plain' and 'Polite'.</p>}

      <Accordion type="multiple" defaultValue={['forms']}>
        <AccordionItem value="forms">
          <AccordionTrigger>Forms</AccordionTrigger>
          <AccordionContent>
            <OptionGroup title="Forms" keys={FORM_OPTION_KEYS} engine={engine} />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="filters">
          <AccordionTrigger>Word filters</AccordionTrigger>
          <AccordionContent className="grid gap-6 sm:grid-cols-3">
            <OptionGroup title="Verbs" keys={VERB_KEYS} engine={engine} />
            <OptionGroup title="Adjectives" keys={ADJECTIVE_KEYS} engine={engine} />
            <div className="space-y-4">
              <OptionGroup title="JLPT (estimated)" keys={LEVEL_OPTION_KEYS} engine={engine} />
              <SwitchRow id="uncommon" label="Include uncommon Words (JMdict gives them no common-priority tag)" engine={engine} />
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="display">
          <AccordionTrigger>Display</AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="displayMode" className="font-normal">
                Word display
              </Label>
              <Select value={options.displayMode} onValueChange={engine.setDisplayMode}>
                <SelectTrigger id="displayMode" className="w-44">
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
            <SwitchRow id="trick" label="Trick questions (answer may match the given form)" engine={engine} />
            <SwitchRow id="go_to_next_question" label="Automatically go to the next question on success" engine={engine} />
            <SwitchRow
              id="fill_in_blank"
              label="Fill-in-the-Blank: type the word in the form that a real example sentence uses (only words and forms with a sentence)"
              engine={engine}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <form onSubmit={save} className="flex flex-wrap items-end gap-2">
        <div className="min-w-40 flex-1 space-y-1.5">
          <Label htmlFor="presetName">Preset name</Label>
          <Input
            id="presetName"
            value={presetName}
            aria-invalid={!!saveError}
            aria-describedby={saveError ? 'preset-error' : undefined}
            onChange={(e) => {
              setPresetName(e.target.value)
              setSaveError('')
            }}
          />
        </div>
        <Button type="submit" variant="outline">
          Save Preset
        </Button>
        {saveError && (
          <p id="preset-error" role="alert" className="text-destructive w-full text-sm">
            {saveError}
          </p>
        )}
      </form>
    </div>
  )
}

function OptionGroup({ title, keys, engine }: { title: string; keys: readonly string[]; engine: Engine }) {
  const { options } = engine
  const allChecked = keys.every((key) => options.flags[key] ?? false)
  const allId = `${title}-select-all`.replace(/\W+/g, '-')

  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 font-medium">{title}</legend>
      <div className="flex items-center gap-2">
        <Checkbox id={allId} aria-label={`Select all: ${title}`} checked={allChecked} onCheckedChange={(checked) => engine.setFlags(keys, checked === true)} />
        <Label htmlFor={allId} className="text-muted-foreground text-xs font-normal">
          Select all
        </Label>
      </div>
      <div className="grid gap-2 sm:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))]">
        {keys.map((key) => (
          <div key={key} className="flex items-center gap-2">
            <Checkbox id={key} checked={options.flags[key] ?? false} onCheckedChange={(checked) => engine.setFlag(key, checked === true)} />
            <Label htmlFor={key} className="font-normal">
              {LABELS[key] ?? key}
            </Label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

function SwitchRow({ id, label, engine }: { id: string; label: string; engine: Engine }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
      <Switch id={id} checked={engine.options.flags[id] ?? false} onCheckedChange={(checked) => engine.setFlag(id, checked)} />
    </div>
  )
}
