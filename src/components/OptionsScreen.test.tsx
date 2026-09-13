import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import { DEFAULT_OPTIONS } from '@/lib/engine'
import { OptionsScreen } from './OptionsScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function makeEngine(): Engine {
  return {
    options: DEFAULT_OPTIONS,
    presets: {},
    poolSize: 100,
    startError: null,
    setFlag: () => {},
    setFlags: () => {},
    setQuestionFocus: () => {},
    setNumQuestions: () => {},
    setDisplayMode: () => {},
    resetToDefaults: () => {},
    applyPreset: () => {},
    saveAsNewPreset: () => {},
    updateSelectedPreset: () => {},
    removePreset: () => {},
    startQuiz: () => {},
  } as unknown as Engine
}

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
