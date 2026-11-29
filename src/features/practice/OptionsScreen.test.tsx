import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { BUILTIN_PRESETS, DEFAULT_OPTIONS } from '@/engine'
import { OptionsScreen } from './OptionsScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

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
    removePreset: vi.fn(),
    startQuiz: vi.fn(),
    startPreset: vi.fn(),
    ...overrides,
  } as unknown as Engine
}

function renderScreen(overrides: Partial<Engine> = {}, onChangeMode = vi.fn()) {
  const engine = makeEngine(overrides)
  render(<OptionsScreen {...engine} onChangeMode={onChangeMode} />)
  return engine
}

/** Opens the Custom options; on desktop they show inline as an accordion. */
function openCustom() {
  fireEvent.click(screen.getByRole('button', { name: /^Custom/ }))
}

function openSection(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

describe('OptionsScreen — Presets', () => {
  it('shows every built-in Preset as a card that starts its quiz in one click', () => {
    const engine = renderScreen()
    for (const name of Object.keys(BUILTIN_PRESETS)) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button', { name: `Start ${name}` }))
      expect(engine.startPreset).toHaveBeenLastCalledWith(name)
    }
  })

  it('shows a saved Preset as a card too, and only a saved Preset has Delete', () => {
    const engine = renderScreen({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    expect(screen.getByRole('heading', { name: 'My Preset' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Delete Core Fundamentals' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete My Preset' }))
    expect(engine.removePreset).toHaveBeenCalledWith('My Preset')
  })

  it('Edit loads the Preset into the Custom options', () => {
    const engine = renderScreen({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    fireEvent.click(screen.getByRole('button', { name: 'Edit My Preset' }))
    expect(engine.applyPreset).toHaveBeenCalledWith('My Preset')
    expect(screen.getByLabelText('Preset name')).toHaveValue('My Preset')
  })

  it('Edit on a built-in Preset leaves the name empty, because a built-in Preset cannot be overwritten', () => {
    renderScreen()
    fireEvent.click(screen.getByRole('button', { name: 'Edit Core Fundamentals' }))
    expect(screen.getByLabelText('Preset name')).toHaveValue('')
  })

  it('shows the start error outside the Custom options, because a Preset can fail to start too', () => {
    renderScreen({ startError: 'Not enough available questions for the current filters.' })
    expect(screen.getByText('Not enough available questions for the current filters.')).toBeInTheDocument()
  })

  it('"Change mode" goes back to the mode choice', () => {
    const onChangeMode = vi.fn()
    renderScreen({}, onChangeMode)
    fireEvent.click(screen.getByRole('button', { name: 'Change mode' }))
    expect(onChangeMode).toHaveBeenCalledTimes(1)
  })
})

describe('OptionsScreen — Custom options', () => {
  it('Custom opens the options in the sections Forms, Word filters and Display', () => {
    renderScreen()
    expect(screen.queryByLabelText('Number of Questions')).not.toBeInTheDocument()
    openCustom()
    expect(screen.getByRole('button', { name: /^Custom/ })).toHaveAttribute('aria-expanded', 'true')
    for (const name of ['Forms', 'Word filters', 'Display']) expect(screen.getByRole('button', { name })).toBeInTheDocument()
  })

  it('opens in a drawer on a phone-size screen', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), addEventListener() {}, removeEventListener() {} }))
    renderScreen()
    openCustom()
    expect(within(screen.getByRole('dialog', { name: 'Custom options' })).getByLabelText('Number of Questions')).toBeInTheDocument()
  })

  it('shows the pool size, and Go starts the quiz', () => {
    const engine = renderScreen({ poolSize: 42 })
    openCustom()
    expect(screen.getByText('Quiz Pool size: 42')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(engine.startQuiz).toHaveBeenCalledTimes(1)
  })

  it('changing the number of questions calls setNumQuestions', () => {
    const engine = renderScreen()
    openCustom()
    fireEvent.change(screen.getByLabelText('Number of Questions'), { target: { value: '25' } })
    expect(engine.setNumQuestions).toHaveBeenCalledWith('25')
  })

  it('picking a question focus calls setQuestionFocus', () => {
    const engine = renderScreen()
    openCustom()
    fireEvent.click(screen.getByLabelText('Question Focus'))
    fireEvent.click(screen.getByRole('option', { name: 'Potential' }))
    expect(engine.setQuestionFocus).toHaveBeenCalledWith('potential')
  })

  it('Reset calls resetToDefaults', () => {
    const engine = renderScreen()
    openCustom()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(engine.resetToDefaults).toHaveBeenCalledTimes(1)
  })

  it("warns when neither Plain nor Polite is selected", () => {
    renderScreen({ options: { ...DEFAULT_OPTIONS, flags: { ...DEFAULT_OPTIONS.flags, plain: false, polite: false } } })
    openCustom()
    expect(screen.getByText("You must select at least one of 'Plain' and 'Polite'.")).toBeInTheDocument()
  })

  it('a Form checkbox reflects its flag, and toggling it calls setFlag', () => {
    const engine = renderScreen()
    openCustom()
    const negative = screen.getByRole('checkbox', { name: 'Negative' })
    expect(negative).toBeChecked()
    fireEvent.click(negative)
    expect(engine.setFlag).toHaveBeenCalledWith('negative', false)
  })

  it('"Select all adjectives" calls setFlags with every key of that group', () => {
    const engine = renderScreen()
    openCustom()
    openSection('Word filters')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all: Adjectives' }))
    expect(engine.setFlags).toHaveBeenCalledWith(['i-adjective', 'na-adjective', 'ii'], true)
  })

  it('has no Top 100 filter any more', () => {
    renderScreen()
    openCustom()
    openSection('Word filters')
    expect(screen.queryByText(/Top 100/)).not.toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'JLPT N5 (est.)' })).toBeInTheDocument()
  })

  it('the display mode and the switches call their setters', () => {
    const engine = renderScreen()
    openCustom()
    openSection('Display')
    fireEvent.click(screen.getByLabelText('Word display'))
    fireEvent.click(screen.getByRole('option', { name: 'Hiragana only' }))
    expect(engine.setDisplayMode).toHaveBeenCalledWith('kana')

    const trick = screen.getByRole('switch', { name: /Trick questions/ })
    expect(trick).toBeChecked()
    fireEvent.click(trick)
    expect(engine.setFlag).toHaveBeenCalledWith('trick', false)
  })

  it('saves the options as a Preset under the typed name', () => {
    const engine = renderScreen()
    openCustom()
    fireEvent.change(screen.getByLabelText('Preset name'), { target: { value: 'Weekend practice' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save Preset' }))
    expect(engine.saveAsNewPreset).toHaveBeenCalledWith('Weekend practice')
  })

  it('refuses a built-in Preset name, and says why', () => {
    const engine = renderScreen()
    openCustom()
    fireEvent.change(screen.getByLabelText('Preset name'), { target: { value: 'Core Fundamentals' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save Preset' }))
    expect(engine.saveAsNewPreset).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(/built-in/)
  })
})

describe('OptionsScreen — how-to', () => {
  it('explains each Form', () => {
    renderScreen()
    expect(screen.getByText('How to use this drill & what each form means')).toBeInTheDocument()
    expect(screen.getByText(/The ~て form, used to link actions/)).toBeInTheDocument()
  })
})
