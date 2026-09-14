import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { useQuizEngine } from '@/hooks/useQuizEngine'
import type { QuestionData } from '@/lib/engine'
import { QuizScreen } from './QuizScreen'

type Engine = ReturnType<typeof useQuizEngine>

afterEach(cleanup)

function makeQuestionData(overrides: Partial<QuestionData> = {}): QuestionData {
  return {
    spec: { id: 'なる::dictionary::negative', entry: 'なる', transformation: { from: 'dictionary', to: 'negative', phrase: 'negative', type: 'negative', from_tags: [], to_tags: ['negative'], tags: [] } },
    questionPhrase: 'make the following negative',
    questionHighlight: 'negative',
    givenWordHtml: '成(な)る',
    answerKanji: ['成らない'],
    answerKana: ['ならない'],
    answerPlain: ['成らない'],
    answerReadingHtml: ['成(な)らない'],
    isTrick: false,
    levelLabels: ['N5'],
    explanation: {
      dictionaryHtml: '成(な)る',
      meaning: 'to become',
      sentenceJp: '',
      sentenceEn: '',
      notes: '',
      groupLabel: 'godan verb',
      givenTags: [],
      answerTags: ['negative'],
      transformPhrase: 'negative',
      conversionHint: 'From the plain dictionary form, drop 「る」 and add 「らない」.',
    },
    ...overrides,
  }
}

function makeEngine(overrides: Partial<Engine> = {}): Engine {
  return {
    session: { queue: [], masteredCount: 3, totalQuestions: 10, log: [] },
    questionData: makeQuestionData(),
    feedback: null,
    showHint: false,
    submitAnswer: vi.fn(),
    proceed: vi.fn(),
    endSession: vi.fn(),
    toggleHint: vi.fn(),
    ...overrides,
  } as unknown as Engine
}

describe('QuizScreen — before answering', () => {
  it('shows the word meaning up front, before the player answers, with no "meaning:" label', () => {
    render(<QuizScreen {...makeEngine()} />)
    expect(screen.getByText('to become')).toBeInTheDocument()
    expect(screen.queryByText(/meaning:/i)).not.toBeInTheDocument()
  })

  it('bolds only the transformation-specific part of the question phrase', () => {
    const { container } = render(<QuizScreen {...makeEngine()} />)
    const strong = container.querySelector('strong')
    expect(strong).not.toBeNull()
    expect(strong).toHaveTextContent('negative')
    // the surrounding words stay outside the <strong>, i.e. aren't bolded too
    expect(strong?.parentElement).toHaveTextContent('make the following negative')
  })

  it('shows a Hint button, and no comparison or explanation yet', () => {
    render(<QuizScreen {...makeEngine()} />)
    expect(screen.getByRole('button', { name: 'Hint' })).toBeInTheDocument()
    expect(screen.queryByText('Your answer:')).not.toBeInTheDocument()
    expect(screen.queryByText('Root Word')).not.toBeInTheDocument()
  })

  it('reveals a hint card on click that explains the group + conversion pattern but never the answer, meaning, or root word', () => {
    render(<QuizScreen {...makeEngine({ showHint: true })} />)
    expect(screen.getByText('godan verb')).toBeInTheDocument()
    expect(screen.getByText('From the plain dictionary form, drop 「る」 and add 「らない」.')).toBeInTheDocument()

    // never the conjugated answer itself
    expect(screen.queryByText('成(な)らない')).not.toBeInTheDocument()
    expect(screen.queryByText('成らない')).not.toBeInTheDocument()
    // meaning is already shown in the question banner (still true with the hint open) -
    // the hint card itself just shouldn't repeat it a second time
    expect(screen.getAllByText('to become')).toHaveLength(1)
    // the root/dictionary word display isn't part of the hint either - only the given word (banner) and this stay
    expect(screen.getAllByText('成(な)る')).toHaveLength(1)
  })

  it('calls toggleHint when the Hint button is clicked', () => {
    const engine = makeEngine()
    render(<QuizScreen {...engine} />)
    fireEvent.click(screen.getByRole('button', { name: 'Hint' }))
    expect(engine.toggleHint).toHaveBeenCalledTimes(1)
  })
})

describe('QuizScreen — after answering', () => {
  it('on a correct answer, shows what the question was and compares your answer against the correct one', () => {
    const engine = makeEngine({ feedback: { correct: true, response: '成らない' } })
    const { container } = render(<QuizScreen {...engine} />)

    // question stays visible (the bolded highlight splits it across elements, so check the full text)
    expect(container.textContent).toContain('make the following negative')
    expect(screen.getByText('Your answer:')).toBeInTheDocument()
    expect(screen.getByText('成らない')).toBeInTheDocument()
    expect(screen.getByText('Correct answer:')).toBeInTheDocument()
    // reading-annotated per item 5; appears in both the comparison card and the explanation below it
    expect(screen.getAllByText('成(な)らない').length).toBeGreaterThan(0)
  })

  it('on an incorrect answer, shows what you typed next to the correct one for comparison', () => {
    const engine = makeEngine({ feedback: { correct: false, response: 'ならなかった' } })
    render(<QuizScreen {...engine} />)

    expect(screen.getByText('Your answer:')).toBeInTheDocument()
    expect(screen.getByText('ならなかった')).toBeInTheDocument()
    expect(screen.getByText('Correct answer:')).toBeInTheDocument()
    expect(screen.getAllByText('成(な)らない').length).toBeGreaterThan(0)
  })

  it('shows the explanation by default, for both correct and incorrect answers, with no separate Explain step', () => {
    render(<QuizScreen {...makeEngine({ feedback: { correct: true, response: '成らない' } })} />)
    expect(screen.getByText('Root Word')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Explain' })).not.toBeInTheDocument()

    cleanup()

    render(<QuizScreen {...makeEngine({ feedback: { correct: false, response: 'wrong' } })} />)
    expect(screen.getByText('Root Word')).toBeInTheDocument()
  })

  it('does not repeat the meaning inside the explanation - it only appears once, in the question banner', () => {
    render(<QuizScreen {...makeEngine({ feedback: { correct: true, response: '成らない' } })} />)
    expect(screen.getByText('Root Word')).toBeInTheDocument() // explanation is showing
    expect(screen.getAllByText('to become')).toHaveLength(1)
    expect(screen.queryByText(/meaning:/i)).not.toBeInTheDocument()
  })

  it('shows multiple accepted answers as separate chips, not one run-on "X or Y" line', () => {
    const engine = makeEngine({
      feedback: { correct: true, response: '成らない' },
      questionData: makeQuestionData({ answerReadingHtml: ['成(な)らない', 'なりません'] }),
    })
    const { container } = render(<QuizScreen {...engine} />)

    expect(screen.getAllByText('成(な)らない').length).toBeGreaterThan(0)
    expect(screen.getAllByText('なりません').length).toBeGreaterThan(0)
    expect(screen.queryByText('成(な)らない or なりません')).not.toBeInTheDocument()
    // one chip per answer in the comparison card and again in the explanation
    expect(container.querySelectorAll('[data-slot="badge"]').length).toBeGreaterThanOrEqual(4)
  })

  it('hides the Hint button/card once feedback is showing', () => {
    render(<QuizScreen {...makeEngine({ feedback: { correct: true, response: '成らない' }, showHint: true })} />)
    expect(screen.queryByRole('button', { name: 'Hint' })).not.toBeInTheDocument()
  })

  it('pressing Tab advances straight to the next question (accessibility shortcut)', () => {
    const engine = makeEngine({ feedback: { correct: true, response: '成らない' } })
    render(<QuizScreen {...engine} />)

    fireEvent.keyDown(window, { key: 'Tab' })
    expect(engine.proceed).toHaveBeenCalledTimes(1)
  })

  it('pressing Enter also advances to the next question, without requiring a mouse click', () => {
    const engine = makeEngine({ feedback: { correct: false, response: 'wrong' } })
    render(<QuizScreen {...engine} />)

    fireEvent.keyDown(window, { key: 'Enter' })
    expect(engine.proceed).toHaveBeenCalledTimes(1)
  })

  it('does not intercept Tab or Enter before an answer has been submitted (Enter still submits the form natively)', () => {
    const engine = makeEngine()
    render(<QuizScreen {...engine} />)

    fireEvent.keyDown(window, { key: 'Tab' })
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(engine.proceed).not.toHaveBeenCalled()
  })

  it('still advances exactly once when Enter is pressed while the "next question" button already has focus', () => {
    // Real browsers also fire a native click when Enter activates a focused button;
    // e.preventDefault() in the handler is what suppresses that, so a keyboard user
    // tabbing to the button and pressing Enter doesn't skip two questions at once.
    // jsdom doesn't model that native default action, so this only guards against
    // our own handler double-firing (e.g. a subscribed-twice listener).
    const engine = makeEngine({ feedback: { correct: true, response: '成らない' } })
    render(<QuizScreen {...engine} />)

    screen.getByRole('button', { name: 'OK, next question' }).focus()
    fireEvent.keyDown(window, { key: 'Enter' })
    expect(engine.proceed).toHaveBeenCalledTimes(1)
  })
})

describe('QuizScreen — accessibility', () => {
  it('gives the answer input an accessible name beyond just its placeholder', () => {
    render(<QuizScreen {...makeEngine()} />)
    expect(screen.getByRole('textbox', { name: 'Your answer' })).toBeInTheDocument()
  })
})
