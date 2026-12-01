import { keigoIrregular } from './keigo'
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
 *
 * A compound target like "desire past negative" stacks 3+ grammatical tags on
 * top of each other (たい, then negate it, then make it past). Unlike a single
 * tag, that combination isn't something learners have memorized as one atomic
 * ending — rules.json still stores it as one fully-composed before/after pair
 * (e.g. する -> したくなかった), so showing it verbatim would just hand over the
 * whole answer instead of the pattern. Those get a generic "combine these"
 * hint that names the tags without spelling out the composed result.
 */
export function getConversionHint(group: string, toForm: string, dictionaryFormRaw: string, rules: Rules): string {
  const groupRules = rules[group]?.[toForm]
  if (!groupRules) return "This form doesn't follow a simple suffix rule for this word type."

  if (keigoIrregular(dictionaryFormRaw, toForm)) {
    return 'This Word has its own keigo verb (like 食べる → 召し上がる) instead of the お〜 pattern, so it needs to be memorized.'
  }

  const matches = groupRules.forms.filter((rule) => rule.before && rule.after && dictionaryFormRaw.endsWith(rule.before))
  if (matches.length === 0) {
    return "This is an irregular form — it doesn't follow a suffix rule, so it needs to be memorized rather than derived."
  }

  const tags = toForm.split(' ')
  if (tags.length > 2) {
    return `This combines multiple forms — ${tags.join(', ')} — stacked on top of each other. Build them up one at a time rather than guessing the whole ending at once.`
  }

  const rulesText = matches
    .map((rule) => `drop 「${rule.before}」 and add 「${rule.after}」${rule.prefix ? `, then put 「${rule.prefix}」 in front` : ''}`)
    .join(', or ')
  return `From the plain dictionary form, ${rulesText}.`
}
