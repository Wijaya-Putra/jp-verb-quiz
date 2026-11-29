import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { DEFAULT_OPTIONS } from '@/engine'
import { OptionsScreen } from './OptionsScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function makeEngine(overrides: Partial<Engine> = {}): Engine {
  return {
    options: DEFAULT_OPTIONS,
    presets: {},
    poolSize: 100,
    startError: null,
    setFlag: vi.fn(),
    setFlags: vi.fn(),
    setQuestionFocus: vi.fn(),
    setNumQuestions: vi.fn(),
    setDisplayMode: vi.fn(),
    resetToDefaults: vi.fn(),
    applyPreset: vi.fn(),
    saveAsNewPreset: vi.fn(),
    updateSelectedPreset: vi.fn(),
    removePreset: vi.fn(),
    startQuiz: vi.fn(),
    startPreset: vi.fn(),
    ...overrides,
  } as unknown as Engine
}

describe('OptionsScreen — quick start', () => {
  it('shows the first three built-in presets as buttons that each start their quiz in one click', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)
    expect(screen.getByRole('heading', { name: 'Quick start' })).toBeInTheDocument()

    for (const name of ['Core Fundamentals', 'Connectors & States', 'Adjective Mastery']) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(name) }))
      expect(engine.startPreset).toHaveBeenLastCalledWith(name)
    }
    expect(engine.startPreset).toHaveBeenCalledTimes(3)
  })
})

describe('OptionsScreen — home page how-to (item 10)', () => {
  it('includes a collapsible section explaining how to use the drill and what each conjugation form means', () => {
    render(<OptionsScreen {...makeEngine()} />)

    expect(screen.getByText('How to use this drill & what each form means')).toBeInTheDocument()
    expect(screen.getByText(/set how many questions you want, then hit/)).toBeInTheDocument()

    // A glossary entry exists per selectable form, e.g. て-form and causative.
    expect(screen.getByText(/The ~て form, used to link actions/)).toBeInTheDocument()
    expect(screen.getByText(/the causative form/)).toBeInTheDocument()
  })
})

describe('OptionsScreen — section headings are screen-reader navigable', () => {
  it('exposes "Preset" and "Forms" as real headings, not just styled text', () => {
    render(<OptionsScreen {...makeEngine()} />)
    expect(screen.getByRole('heading', { name: 'Preset' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Forms' })).toBeInTheDocument()
  })
})

describe('OptionsScreen — quiz setup controls', () => {
  it('shows the current question pool size', () => {
    render(<OptionsScreen {...makeEngine({ poolSize: 42 })} />)
    expect(screen.getByText('Question pool size: 42')).toBeInTheDocument()
  })

  it('changing the number-of-questions input calls setNumQuestions with the new value', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)
    fireEvent.change(screen.getByLabelText('Number of Questions'), { target: { value: '25' } })
    expect(engine.setNumQuestions).toHaveBeenCalledWith('25')
  })

  it('picking a question focus calls setQuestionFocus with the selected value', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByLabelText('Question Focus'))
    fireEvent.click(screen.getByRole('option', { name: 'Potential' }))

    expect(engine.setQuestionFocus).toHaveBeenCalledWith('potential')
  })

  it('clicking Go calls startQuiz', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(engine.startQuiz).toHaveBeenCalledTimes(1)
  })

  it('clicking Reset calls resetToDefaults', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(engine.resetToDefaults).toHaveBeenCalledTimes(1)
  })

  it('shows the startError message when present, and nothing when absent', () => {
    const { rerender } = render(<OptionsScreen {...makeEngine({ startError: null })} />)
    expect(screen.queryByText(/Not enough available questions/)).not.toBeInTheDocument()

    rerender(<OptionsScreen {...makeEngine({ startError: 'Not enough available questions for the current filters.' })} />)
    expect(screen.getByText('Not enough available questions for the current filters.')).toBeInTheDocument()
  })

  it("warns when neither Plain nor Polite is selected, and stays quiet when at least one is", () => {
    const noPlainNoPolite = { ...DEFAULT_OPTIONS, flags: { ...DEFAULT_OPTIONS.flags, plain: false, polite: false } }
    render(<OptionsScreen {...makeEngine({ options: noPlainNoPolite })} />)
    expect(screen.getByText("You must select at least one of 'Plain' and 'Polite'.")).toBeInTheDocument()

    cleanup()

    render(<OptionsScreen {...makeEngine({ options: DEFAULT_OPTIONS })} />) // plain: true by default
    expect(screen.queryByText(/must select at least one/)).not.toBeInTheDocument()
  })
})

describe('OptionsScreen — presets', () => {
  it('selecting a built-in preset calls applyPreset with its name', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    // Any built-in preset option works for this assertion; grab the first one listed.
    const option = screen.getAllByRole('option')[0]
    fireEvent.click(option)

    expect(engine.applyPreset).toHaveBeenCalledWith(option.textContent)
  })

  it('lists custom presets under "My presets", separate from the built-ins', () => {
    render(<OptionsScreen {...makeEngine({ presets: { 'My Custom Preset': DEFAULT_OPTIONS } })} />)
    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    expect(screen.getByText('My presets')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'My Custom Preset' })).toBeInTheDocument()
  })

  it('Save New prompts for a name and saves it when given one', () => {
    const engine = makeEngine()
    vi.spyOn(window, 'prompt').mockReturnValue('Weekend practice')
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByRole('button', { name: 'Save New' }))
    expect(engine.saveAsNewPreset).toHaveBeenCalledWith('Weekend practice')

    vi.restoreAllMocks()
  })

  it('Save New does nothing when the prompt is cancelled (returns null)', () => {
    const engine = makeEngine()
    vi.spyOn(window, 'prompt').mockReturnValue(null)
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByRole('button', { name: 'Save New' }))
    expect(engine.saveAsNewPreset).not.toHaveBeenCalled()

    vi.restoreAllMocks()
  })

  it('Save New refuses to overwrite a built-in preset name and warns instead of saving', () => {
    const engine = makeEngine()
    vi.spyOn(window, 'prompt').mockReturnValue('Core Fundamentals') // a real BUILTIN_PRESETS name
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByRole('button', { name: 'Save New' }))

    expect(alertSpy).toHaveBeenCalledWith(expect.stringContaining("can't be overwritten"))
    expect(engine.saveAsNewPreset).not.toHaveBeenCalled()

    vi.restoreAllMocks()
  })

  it('Update and Delete are disabled until a non-built-in preset is selected', () => {
    render(<OptionsScreen {...makeEngine({ presets: { 'My Preset': DEFAULT_OPTIONS } })} />)
    expect(screen.getByRole('button', { name: 'Update' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled()

    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    fireEvent.click(screen.getByRole('option', { name: 'My Preset' }))

    expect(screen.getByRole('button', { name: 'Update' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled()
  })

  it('Update and Delete stay disabled for a built-in preset (only custom presets are editable)', () => {
    render(<OptionsScreen {...makeEngine()} />)
    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    fireEvent.click(screen.getAllByRole('option')[0]) // a built-in

    expect(screen.getByRole('button', { name: 'Update' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled()
  })

  it('clicking Update calls updateSelectedPreset with the selected custom preset name', () => {
    const engine = makeEngine({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    render(<OptionsScreen {...engine} />)
    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    fireEvent.click(screen.getByRole('option', { name: 'My Preset' }))

    fireEvent.click(screen.getByRole('button', { name: 'Update' }))
    expect(engine.updateSelectedPreset).toHaveBeenCalledWith('My Preset')
  })

  it('clicking Delete calls removePreset and clears the current selection', () => {
    const engine = makeEngine({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    render(<OptionsScreen {...engine} />)
    fireEvent.click(screen.getByRole('combobox', { name: /select preset/i }))
    fireEvent.click(screen.getByRole('option', { name: 'My Preset' }))

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(engine.removePreset).toHaveBeenCalledWith('My Preset')
    // selection cleared -> Update/Delete disabled again
    expect(screen.getByRole('button', { name: 'Update' })).toBeDisabled()
  })
})

describe('OptionsScreen — option groups (forms / verbs / adjectives / JLPT)', () => {
  it('an individual checkbox reflects the current flag and toggling it calls setFlag', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    const negativeCheckbox = screen.getByRole('checkbox', { name: 'Negative' })
    expect(negativeCheckbox).toBeChecked() // DEFAULT_OPTIONS enables 'negative'

    fireEvent.click(negativeCheckbox)
    expect(engine.setFlag).toHaveBeenCalledWith('negative', false)
  })

  // CardTitle (Forms/Verbs/Adjectives/JLPT section titles) renders a plain styled <div>, not a
  // real heading element - see the suggested fix in the review. Scope by its text instead of role.
  function cardContaining(titleText: string) {
    return screen.getByText(titleText).closest('[data-slot="card"]') as HTMLElement
  }

  it('"Select all" is unchecked when not every key in the group is enabled', () => {
    render(<OptionsScreen {...makeEngine()} />) // Forms group is a mix of true/false by default
    expect(within(cardContaining('Forms')).getByRole('checkbox', { name: 'Select all' })).not.toBeChecked()
  })

  it('"Select all" is checked once every key in that group is enabled', () => {
    const allFormsOn = {
      ...DEFAULT_OPTIONS,
      flags: {
        ...DEFAULT_OPTIONS.flags,
        plain: true, polite: true, negative: true, past: true, 'te-form': true, progressive: true,
        desire: true, volitional: true, potential: true, conditional: true, provisional: true,
        imperative: true, passive: true, causative: true,
      },
    }
    render(<OptionsScreen {...makeEngine({ options: allFormsOn })} />)
    expect(within(cardContaining('Forms')).getByRole('checkbox', { name: 'Select all' })).toBeChecked()
  })

  it('clicking "Select all" calls setFlags with every key in that group and the new value', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    fireEvent.click(within(cardContaining('Adjectives')).getByRole('checkbox', { name: 'Select all' }))

    expect(engine.setFlags).toHaveBeenCalledWith(['i-adjective', 'na-adjective', 'ii'], true)
  })
})

describe('OptionsScreen — display mode and misc switches', () => {
  it('picking a display mode calls setDisplayMode with the selected value', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    fireEvent.click(screen.getByLabelText('Word display'))
    fireEvent.click(screen.getByRole('option', { name: 'Hiragana only' }))

    expect(engine.setDisplayMode).toHaveBeenCalledWith('kana')
  })

  it('the trick-question switch reflects its flag and toggling it calls setFlag', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    const trickSwitch = screen.getByRole('switch', { name: /Trick questions/ })
    expect(trickSwitch).toBeChecked() // DEFAULT_OPTIONS enables trick

    fireEvent.click(trickSwitch)
    expect(engine.setFlag).toHaveBeenCalledWith('trick', false)
  })

  it('the go-to-next-question switch reflects its flag and toggling it calls setFlag', () => {
    const engine = makeEngine()
    render(<OptionsScreen {...engine} />)

    const switchEl = screen.getByRole('switch', { name: /Automatically go to the next question/ })
    expect(switchEl).not.toBeChecked() // DEFAULT_OPTIONS has this off

    fireEvent.click(switchEl)
    expect(engine.setFlag).toHaveBeenCalledWith('go_to_next_question', true)
  })
})
