// Scenes: short scripted dialogues (issue #29, ADR 0002). The app checks only the target Word in the target Form.
import { calculateAllConjugations, calculateAllReadingConjugations, getVerbForms } from './conjugate'
import type { Rules, VerbFormSet, WordsMap } from './types'

/** One turn of a Scene: the learner replies to the prompt with the target Word in the target Form. */
export interface SceneTurn {
  /** The other speaker's line, in Japanese. */
  prompt: string
  /** The English translation of the prompt. */
  en: string
  /** The Word key in words.json. */
  word: string
  /** The Form name, as the conjugation engine names it (e.g. "polite past"). */
  form: string
  /** A reply that passes, shown after the turn. */
  model: string
}

export interface Scene {
  title: string
  level: string
  turns: SceneTurn[]
}

/** The Forms of each target Word of the Scenes. Only those Words are conjugated, so this is fast. */
export function sceneForms(scenes: Scene[], words: WordsMap, rules: Rules): Record<string, VerbFormSet> {
  const targets: WordsMap = {}
  for (const turn of scenes.flatMap((s) => s.turns)) if (words[turn.word]) targets[turn.word] = words[turn.word]
  const conjugations = calculateAllConjugations(targets, rules)
  const readings = calculateAllReadingConjugations(targets, rules)
  return Object.fromEntries(Object.keys(targets).map((key) => [key, getVerbForms(conjugations[key], readings[key])]))
}

/** The Accepted Answers of a turn: the target Word in the target Form, in kanji and in kana. */
export function turnAnswers(turn: SceneTurn, forms: Record<string, VerbFormSet>): string[] {
  const set = forms[turn.word]
  return [...(set?.kanji[turn.form] ?? []), ...(set?.hiragana[turn.form] ?? [])]
}

/**
 * True when the reply contains the target Word in the target Form. The rest of the reply is not judged.
 * A match fails when a longer Form of the same Word starts at the same place (食べて in 食べている).
 */
export function replyPasses(reply: string, turn: SceneTurn, forms: Record<string, VerbFormSet>): boolean {
  const set = forms[turn.word]
  if (!set) return false
  const otherForms = [set.kanji, set.hiragana].flatMap((byForm) => Object.entries(byForm).flatMap(([form, list]) => (form === turn.form ? [] : list)))
  return turnAnswers(turn, forms).some((answer) => {
    for (let at = reply.indexOf(answer); at !== -1; at = reply.indexOf(answer, at + 1)) {
      if (!otherForms.some((other) => other.length > answer.length && reply.startsWith(other, at))) return true
    }
    return false
  })
}
