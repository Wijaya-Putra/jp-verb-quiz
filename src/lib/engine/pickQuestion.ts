import { getVerbForms } from './conjugate'
import type { QuestionSpec, QuizOptions, Transformation, WordConjugations, WordsMap } from './types'
import { transformationPassesFilters, validQuestion, wordPassesFilters } from './validQuestion'

export interface PickQuestionDeps {
  words: WordsMap
  conjugations: Record<string, WordConjugations>
  readingConjugations?: Record<string, WordConjugations>
  transformations: Transformation[]
  questionPool: string[]
  options: QuizOptions
  rng?: () => number
  /** Chance a picked trick-question transformation is actually kept (see original app: keeps ~1-in-30). */
  trickKeepChance?: number
  maxAttempts?: number
}

function randomElement<T>(arr: T[], rng: () => number): T | undefined {
  if (arr.length === 0) return undefined
  return arr[Math.floor(rng() * arr.length)]
}

/**
 * Picks a random (word, transformation) pair that satisfies the current
 * filters. Returns undefined if no valid pair is found within maxAttempts —
 * callers should treat that as "this filter combination has no questions".
 *
 * The word/level and transformation/tag filters are applied up front (they
 * don't depend on each other), so the random draw only has to search within
 * the already-narrowed candidates — with ~2800 words × ~500 transformations
 * but often under 1% of pairs valid for a narrow filter (e.g. a single JLPT
 * level), drawing from the full cross product made maxAttempts unreliable.
 */
export function pickQuestionSpec(deps: PickQuestionDeps): QuestionSpec | undefined {
  const { words, conjugations, readingConjugations, transformations, questionPool, options, rng = Math.random, trickKeepChance = 0.033, maxAttempts = 800 } = deps

  const filteredPool = questionPool.filter((entry) => wordPassesFilters(words[entry], options))
  const filteredTransformations = transformations.filter((t) => transformationPassesFilters(t, options))

  let wordSelection = filteredPool.slice()

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let entry = randomElement(wordSelection, rng)
    if (entry === undefined) {
      wordSelection = filteredPool.slice()
      entry = randomElement(wordSelection, rng)
    }
    if (entry === undefined) return undefined // pool itself is empty

    const transformation = randomElement(filteredTransformations, rng)
    if (transformation === undefined) return undefined

    const forms = getVerbForms(conjugations[entry], readingConjugations?.[entry])
    let valid = validQuestion(words[entry], forms, conjugations[entry], transformation, options)

    if (!valid) {
      const index = wordSelection.indexOf(entry)
      wordSelection.splice(index, 1)
    }

    // Trick questions are intentionally rare: only ~1-in-30 selected trick
    // transformations are actually kept, matching the live app's tuning.
    if (transformation.tags.includes('trick') && rng() > trickKeepChance) {
      valid = false
    }

    if (valid) {
      return {
        entry,
        transformation,
        id: entry + '::' + transformation.from + '::' + transformation.to,
      }
    }
  }

  return undefined
}
