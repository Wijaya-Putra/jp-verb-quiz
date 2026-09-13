import type { Rules } from './types'

/**
 * Describes the suffix rule that produces `toForm` from the word's plain
 * dictionary form, without ever revealing the conjugated word itself.
 *
 * Every conjugation rule in rules.json is applied to the dictionary form
 * (see conjugate.ts), so this is accurate regardless of which form the
 * question actually displays as "given". For regular groups (godan,
 * ichidan, suru, adjectives) the rule is a before/after suffix swap, safe to
 * show directly. For small closed-class irregular groups (kuru, aru, iru,
 * ii) rules.json stores a fixed literal `result` instead — that IS the
 * answer, so those are called out as irregular rather than ever displayed.
 */
export function getConversionHint(group: string, toForm: string, dictionaryFormRaw: string, rules: Rules): string {
  const groupRules = rules[group]?.[toForm]
  if (!groupRules) return "This form doesn't follow a simple suffix rule for this word type."

  const matches = groupRules.forms.filter((rule) => rule.before && rule.after && dictionaryFormRaw.endsWith(rule.before))
  if (matches.length === 0) {
    return "This is an irregular form — it doesn't follow a suffix rule, so it needs to be memorized rather than derived."
  }

  const rulesText = matches.map((rule) => `drop 「${rule.before}」 and add 「${rule.after}」`).join(', or ')
  return `From the plain dictionary form, ${rulesText}.`
}
