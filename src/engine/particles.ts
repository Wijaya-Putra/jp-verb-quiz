import type { QuestionSpec, QuizOptions, Transformation } from './types'

/** One sentence of a Particle Question, as scripts/build-grammar-sentences.mjs writes it to data/particle-questions.json. */
export interface ParticleSentence {
  id: number
  ja: string
  en: string
  /** The hiragana reading of ja. */
  kana: string
  /** Where the Particle is in ja, as [start, end]. */
  blank: [number, number]
  /** Where the Particle is in kana, as [start, end]. */
  kanaBlank: [number, number]
}

/** Particle slug → its sentences. A Particle that is not offered has too few sentences for the Particles mode. */
export type ParticleQuestionsMap = Record<string, { particle: string; offered: boolean; sentences: ParticleSentence[] }>

export const PARTICLE = 'particle'
const PARTICLE_TRANSFORMATION: Transformation = { from: PARTICLE, to: PARTICLE, phrase: PARTICLE, type: PARTICLE, from_tags: [], to_tags: [], tags: [] }

/** The Particles that the Particles mode checks by default. */
export const DEFAULT_PARTICLES = ['wa', 'ga', 'o', 'ni', 'de', 'e', 'to', 'mo', 'kara', 'made']

/** The option flag of a Particle checkbox. */
export const particleFlag = (slug: string) => `particle:${slug}`

// The romaji input writes the spoken sound: "wa" gives わ, "o" gives お, "e" gives え.
const SPOKEN: Record<string, string> = { は: 'わ', を: 'お', へ: 'え' }

/** True when a typed answer is the Particle, or the spoken spelling of は, を or へ. */
export const particleAnswerAccepted = (response: string, particle: string) => response === particle || response === SPOKEN[particle]

/** One Particle Question for each sentence of each checked, offered Particle. */
export function particleQuizSpecs(data: ParticleQuestionsMap, options: QuizOptions): QuestionSpec[] {
  return Object.entries(data)
    .filter(([slug, set]) => set.offered && options.flags[particleFlag(slug)])
    .flatMap(([slug, { particle, sentences }]) =>
      sentences.map((s) => ({ id: `${slug}::${s.id}`, entry: slug, transformation: PARTICLE_TRANSFORMATION, particle: { ...s, particle } })),
    )
}
