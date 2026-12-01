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
    reviews: { due: [], next: null },
    startReview: vi.fn(),
    openScenes: vi.fn(),
    ...overrides,
  } as unknown as Engine
}

function renderScreen(overrides: Partial<Engine> = {}) {
  const engine = makeEngine(overrides)
  render(<OptionsScreen {...engine} />)
  return engine
}

/** Opens the Custom options; on desktop they show inline as an accordion. */
function openCustom() {
  fireEvent.click(screen.getByRole('button', { name: 'Custom options' }))
}

function openSection(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

function pickPreset(name: string) {
  fireEvent.click(screen.getByLabelText('Preset'))
  fireEvent.click(screen.getByRole('option', { name }))
}

describe('OptionsScreen — Presets', () => {
  it('lists every built-in Preset in a dropdown, and Start starts the selected one', () => {
    const engine = renderScreen()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(engine.startPreset).toHaveBeenLastCalledWith(Object.keys(BUILTIN_PRESETS)[0])

    const last = Object.keys(BUILTIN_PRESETS).at(-1)!
    pickPreset(last)
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(engine.startPreset).toHaveBeenLastCalledWith(last)
  })

  it('lists a saved Preset under "My Presets", and only a saved Preset has Delete', () => {
    const engine = renderScreen({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    expect(screen.queryByRole('button', { name: /^Delete/ })).not.toBeInTheDocument()

    pickPreset('My Preset')
    fireEvent.click(screen.getByRole('button', { name: 'Delete My Preset' }))
    expect(engine.removePreset).toHaveBeenCalledWith('My Preset')
  })

  it('has no Edit button and no how-to section any more', () => {
    renderScreen({ presets: { 'My Preset': DEFAULT_OPTIONS } })
    expect(screen.queryByRole('button', { name: /^Edit/ })).not.toBeInTheDocument()
    expect(screen.queryByText(/How to use this drill/)).not.toBeInTheDocument()
  })

  it('shows the start error outside the Custom options, because a Preset can fail to start too', () => {
    renderScreen({ startError: 'Not enough available questions for the current filters.' })
    expect(screen.getByText('Not enough available questions for the current filters.')).toBeInTheDocument()
  })

  it('shows the mode on the same page as the Presets', () => {
    renderScreen()
    expect(screen.getByRole('group', { name: 'Mode' })).toBeInTheDocument()
  })
})

describe('OptionsScreen — Custom options', () => {
  it('Custom opens the options in the sections Forms, Word filters and Display', () => {
    renderScreen()
    expect(screen.queryByLabelText('Number of Questions')).not.toBeInTheDocument()
    openCustom()
    expect(screen.getByRole('button', { name: 'Custom options' })).toHaveAttribute('aria-expanded', 'true')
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
