import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { calculateTransformations, calculateAllConjugations, DEFAULT_OPTIONS, fillInBlankTransformation, startSession, type QuestionSpec, type QuizOptions, type Rules, type WordsMap } from '@/engine'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { OptionsScreen } from './OptionsScreen'
import { QuizScreen } from './QuizScreen'
import { ScoreScreen } from './ScoreScreen'
import { useQuizEngine } from './useQuizEngine'

const screens = { quiz: QuizScreen, score: ScoreScreen, options: OptionsScreen }

/** The Practice page without the Next.js router. */
function Practice() {
  const engine = useQuizEngine('')
  const Screen = screens[engine.screen]
  return <Screen {...engine} />
}

/** Opens the Practice page on a saved quiz with these questions, in Choice style. */
function openQuiz(specs: QuestionSpec[], options: Partial<QuizOptions> = {}, flags: Record<string, boolean> = {}) {
  localStorage.setItem('conjugationDrillOptions', JSON.stringify({ ...DEFAULT_OPTIONS, answerStyle: 'choice', ...options, flags: { ...DEFAULT_OPTIONS.flags, ...flags } }))
  localStorage.setItem('conjugationDrillSession', JSON.stringify(startSession(specs)))
  render(<Practice />)
}

const choiceButtons = () => within(screen.getByRole('group', { name: 'Choices' })).getAllByRole('button')
// A choice button starts with its key number 1–4.
const choiceTexts = () => choiceButtons().map((b) => b.textContent!.slice(1))
const pick = (text: string) => fireEvent.click(choiceButtons()[choiceTexts().indexOf(text)])

const conjugations = calculateAllConjugations(wordsData as unknown as WordsMap, rulesData as unknown as Rules)
const transformation = (from: string, to: string, trick = false) =>
  calculateTransformations(conjugations).find((t) => t.from === from && t.to === to && t.tags.includes('trick') === trick)!
const formQuestion = (word: string, from: string, to: string): QuestionSpec => ({ entry: word, transformation: transformation(from, to), id: `${word}::${from}::${to}` })

beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe('Conjugation settings in Choice style (issue #117)', () => {
  it('Fill-in-the-Blank shows the real sentence with the blank and 4 Form choices; the right Form fills the blank', () => {
    const sentence = { jp: '昨日は何も食べなかった。', en: 'I ate nothing yesterday.', form: 'past negative', blank: '食べなかった' }
    openQuiz([{ entry: '食べる', transformation: fillInBlankTransformation('past negative'), id: '食べる::fill::past negative', sentence }], { displayMode: 'kanji' })

    expect(screen.getByTestId('example-sentence')).toHaveTextContent('昨日は何も')
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(choiceButtons()).toHaveLength(4)
    pick('食べなかった')
    expect(screen.getByRole('alert')).toHaveTextContent(/^Correct/)
    expect(screen.getByLabelText('blank')).toHaveTextContent('食べなかった')
  })

  it.each([
    ['kanji', '食べない', '食べなかった'],
    ['kana', 'たべない', 'たべなかった'],
    ['kanji-paren', '食(た)べない', '食(た)べなかった'],
  ] as const)('the choices follow "Show Words as" %s, like the given Word', (displayMode, given, answer) => {
    openQuiz([formQuestion('食べる', 'negative', 'past negative')], { displayMode })
    expect(screen.getByText(given, { ignore: 'button *' })).toBeInTheDocument()
    expect(choiceTexts()).toContain(answer)
    pick(answer)
    expect(screen.getByRole('alert')).toHaveTextContent(/^Correct/)
  })

  it('a trick question lets the asked Form match the given Form: the given Word is the Accepted Answer', () => {
    openQuiz([{ entry: '食べる', transformation: transformation('negative', 'negative', true), id: '食べる::negative::negative' }], { displayMode: 'kanji' })
    expect(screen.getByText('食べない', { ignore: 'button *' })).toBeInTheDocument()
    pick('食べない')
    expect(screen.getByRole('alert')).toHaveTextContent(/^Correct/)
    expect(screen.getByText(/This was a trick question/)).toBeInTheDocument()
  })

  it('"Automatically go to the next question on success" moves on after a right pick, and stays after a wrong pick', () => {
    openQuiz([formQuestion('食べる', 'negative', 'past negative'), formQuestion('飲む', 'dictionary', 'past')], { displayMode: 'kanji' }, { go_to_next_question: true })
    pick('食べなかった')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByText('飲む', { ignore: 'button *' })).toBeInTheDocument()
    expect(screen.getByText('1 of 2')).toBeInTheDocument()

    pick(choiceTexts().find((text) => text !== '飲んだ')!)
    expect(screen.getByRole('alert')).not.toHaveTextContent(/^Correct/)
  })

  it('the score screen lists the answers of a Choice session', () => {
    openQuiz([formQuestion('食べる', 'negative', 'past negative'), formQuestion('飲む', 'dictionary', 'past')], { displayMode: 'kanji' })
    pick('食べなかった')
    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    const wrong = choiceTexts().find((text) => text !== '飲んだ')!
    pick(wrong)
    fireEvent.click(screen.getByRole('button', { name: 'End session' }))

    const completed = screen.getByRole('heading', { name: /^Completed/ }).closest('section')!
    expect(completed).toHaveTextContent('食べなかった')
    const missed = screen.getByRole('heading', { name: /^Not completed/ }).closest('section')!
    expect(missed).toHaveTextContent(wrong)
    expect(missed).toHaveTextContent('飲んだ')
  })
})
