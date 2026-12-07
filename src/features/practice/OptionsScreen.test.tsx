import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { DEFAULT_OPTIONS } from '@/engine'
import { OptionsScreen } from './OptionsScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(() => {
  cleanup()
})

function makeEngine(overrides: Partial<Engine> = {}): Engine {
  return {
    options: DEFAULT_OPTIONS,
    mode: 'conjugation',
    poolSize: 100,
    startError: null,
    setFlag: vi.fn(),
    setFlags: vi.fn(),
    setMode: vi.fn(),
    setQuestionFocus: vi.fn(),
    setNumQuestions: vi.fn(),
    setDisplayMode: vi.fn(),
    setAnswerStyle: vi.fn(),
    resetToDefaults: vi.fn(),
    startQuiz: vi.fn(),
    ...overrides,
  } as unknown as Engine
}

function renderScreen(overrides: Partial<Engine> = {}) {
  const engine = makeEngine(overrides)
  render(<OptionsScreen {...engine} />)
  return engine
}

function openSection(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
}

describe('OptionsScreen', () => {
  it('starts with the mode and the options, with no Preset step (issue #114)', () => {
    renderScreen()
    expect(screen.getByRole('group', { name: 'Mode' })).toBeInTheDocument()
    expect(screen.getByLabelText('Number of Questions')).toBeInTheDocument()
    for (const name of ['Forms', 'Word filters', 'Display']) expect(screen.getByRole('button', { name })).toBeInTheDocument()
    expect(screen.queryByRole('radiogroup', { name: 'Preset' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Customise' })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Preset name')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Save Preset' })).not.toBeInTheDocument()
  })

  it('shows the pool size, and Start starts the quiz (issue #114)', () => {
    const engine = renderScreen({ poolSize: 42 })
    expect(screen.getByText('Quiz Pool size: 42')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(engine.startQuiz).toHaveBeenCalledTimes(1)
  })

  it('shows the start error under the options (issues #73, #115)', () => {
    renderScreen({ startError: 'Not enough available questions for the current filters.' })
    expect(within(screen.getByRole('region', { name: 'Options' })).getByRole('alert')).toHaveTextContent('Not enough available questions')
    expect(within(screen.getByRole('region', { name: 'Mode' })).queryByRole('alert')).not.toBeInTheDocument()
  })

  it('has no Scenes or Review mode (issue #115)', () => {
    renderScreen()
    expect(screen.queryByRole('button', { name: 'Scenes' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Review/ })).not.toBeInTheDocument()
  })

  it('changing the number of questions calls setNumQuestions', () => {
    const engine = renderScreen()
    fireEvent.change(screen.getByLabelText('Number of Questions'), { target: { value: '25' } })
    expect(engine.setNumQuestions).toHaveBeenCalledWith('25')
  })

  it('picking a question focus calls setQuestionFocus', () => {
    const engine = renderScreen()
    fireEvent.click(screen.getByLabelText('Question Focus'))
    fireEvent.click(screen.getByRole('option', { name: 'Potential' }))
    expect(engine.setQuestionFocus).toHaveBeenCalledWith('potential')
  })

  it('Reset calls resetToDefaults', () => {
    const engine = renderScreen()
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(engine.resetToDefaults).toHaveBeenCalledTimes(1)
  })

  it("warns when neither Plain nor Polite is selected", () => {
    renderScreen({ options: { ...DEFAULT_OPTIONS, flags: { ...DEFAULT_OPTIONS.flags, plain: false, polite: false } } })
    expect(screen.getByText("You must select at least one of 'Plain' and 'Polite'.")).toBeInTheDocument()
  })

  it('a Form checkbox reflects its flag, and toggling it calls setFlag', () => {
    const engine = renderScreen()
    const negative = screen.getByRole('checkbox', { name: 'Negative' })
    expect(negative).toBeChecked()
    fireEvent.click(negative)
    expect(engine.setFlag).toHaveBeenCalledWith('negative', false)
  })

  it('"Select all adjectives" calls setFlags with every key of that group', () => {
    const engine = renderScreen()
    openSection('Word filters')
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all: Adjectives' }))
    expect(engine.setFlags).toHaveBeenCalledWith(['i-adjective', 'na-adjective', 'ii'], true)
  })

  it('has no Top 100 filter any more', () => {
    renderScreen()
    openSection('Word filters')
    expect(screen.queryByText(/Top 100/)).not.toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'JLPT N5 (est.)' })).toBeInTheDocument()
  })

  it('the display mode and the switches call their setters', () => {
    const engine = renderScreen()
    openSection('Display')
    fireEvent.click(screen.getByLabelText('Word display'))
    fireEvent.click(screen.getByRole('option', { name: 'Hiragana only' }))
    expect(engine.setDisplayMode).toHaveBeenCalledWith('kana')

    const trick = screen.getByRole('switch', { name: /Trick questions/ })
    expect(trick).toBeChecked()
    fireEvent.click(trick)
    expect(engine.setFlag).toHaveBeenCalledWith('trick', false)
  })
})

describe('OptionsScreen — Answer Style (issue #116)', () => {
  it('shows Typed and Choice at the top of the options, with the saved style pressed', () => {
    renderScreen({ options: { ...DEFAULT_OPTIONS, answerStyle: 'choice' } })
    const options = within(screen.getByRole('region', { name: 'Options' }))
    const group = within(options.getByRole('group', { name: 'Answer Style' }))
    expect(group.getByRole('button', { name: 'Typed' })).toHaveAttribute('aria-pressed', 'false')
    expect(group.getByRole('button', { name: 'Choice (4 choices)' })).toHaveAttribute('aria-pressed', 'true')
    expect(options.getByText('The site remembers your last choice.')).toBeInTheDocument()
    // At the top: before the number of questions.
    expect(options.getByRole('group', { name: 'Answer Style' }).compareDocumentPosition(options.getByLabelText('Number of Questions'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('a click on a style calls setAnswerStyle', () => {
    const engine = renderScreen()
    fireEvent.click(screen.getByRole('button', { name: 'Choice (4 choices)' }))
    expect(engine.setAnswerStyle).toHaveBeenCalledWith('choice')
    fireEvent.click(screen.getByRole('button', { name: 'Typed' }))
    expect(engine.setAnswerStyle).toHaveBeenLastCalledWith('typed')
  })

  it('turns Typed off in the Meaning Quiz, with the note "This mode is Choice only." (issue #118)', () => {
    renderScreen({ mode: 'meaning', options: { ...DEFAULT_OPTIONS, answerStyle: 'typed', flags: { ...DEFAULT_OPTIONS.flags, meaning_quiz: true } } })
    expect(screen.getByRole('button', { name: 'Typed' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Choice (4 choices)' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('This mode is Choice only.')).toBeInTheDocument()
    expect(screen.queryByText('The site remembers your last choice.')).not.toBeInTheDocument()
  })
})
