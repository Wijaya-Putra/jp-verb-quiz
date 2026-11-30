// Server only: words.json is large. A client component must never import this module.
import rulesData from '@/data/rules.json'
import curated from '@/data/words.json'
import { formTable, GROUP_LABELS, kanjiForm, type FormRow, type Rules, type Word, type WordsMap } from '@/engine'

const RULES = rulesData as unknown as Rules
const WORDS = curated as unknown as WordsMap

/** The Verb Groups that follow a suffix rule. The other groups are the exceptions. */
const REGULAR_GROUPS = ['godan', 'ichidan', 'suru', 'i-adjective', 'na-adjective']
const LEVEL_ORDER = ['N5', 'N4', 'N3', 'N2', 'N1']

/** Every Form that the engine supports, in the order of the rules, each once. */
export const GUIDE_FORMS: string[] = [...new Set(Object.values(RULES).flatMap((group) => Object.keys(group)))]

export const OVERVIEWS = [
  { slug: 'how-to-read', title: 'How to read this site' },
  { slug: 'verb-groups', title: 'Verb Groups' },
  { slug: 'adjectives', title: 'Adjectives' },
  { slug: 'form-map', title: 'Form map' },
]

export const formSlug = (form: string) => form.replaceAll(' ', '-')
export const formLabel = (form: string) => form.charAt(0).toUpperCase() + form.slice(1)
export const formFromSlug = (slug: string) => GUIDE_FORMS.find((form) => formSlug(form) === slug) ?? null

/** The simpler Form that a Form builds on: "polite X" builds on X, otherwise the Form without its last part. */
export function parentForm(form: string): string {
  if (form.startsWith('polite ') && GUIDE_FORMS.includes(form.slice(7))) return form.slice(7)
  const shorter = form.split(' ').slice(0, -1).join(' ')
  return GUIDE_FORMS.includes(shorter) ? shorter : 'dictionary'
}

/** The Forms that build directly on a Form. */
export const childForms = (form: string) => GUIDE_FORMS.filter((f) => parentForm(f) === form)

export interface GuideExample {
  key: string
  dictionary: string
  result: string
  reading: string
}

export interface GuideRow {
  rule: string
  example: GuideExample | null
}

export interface GuideGroup {
  group: string
  label: string
  rows: GuideRow[]
}

export interface FormGuide {
  form: string
  label: string
  parent: string
  children: string[]
  rules: GuideGroup[]
  exceptions: GuideGroup[]
}

const tables = new Map<string, FormRow[]>()
const tableOf = (key: string) => tables.get(key) ?? tables.set(key, formTable(WORDS[key], RULES)).get(key)!

/** The curated Words of a group, the lowest JLPT Level first. */
function wordsOf(group: string): Array<[string, Word]> {
  const rank = (word: Word) => (LEVEL_ORDER.indexOf(word.level ?? '') + 6) % 6
  return Object.entries(WORDS)
    .filter(([, word]) => word.group === group && !word.unverified)
    .sort(([, a], [, b]) => rank(a) - rank(b))
}

function exampleFor(group: string, form: string, before: string | undefined, target: string): GuideExample | null {
  for (const [key, word] of wordsOf(group)) {
    const dictionary = kanjiForm(word.dictionary)
    if (before && !dictionary.endsWith(before)) continue
    const row = tableOf(key).find((r) => r.form === form)
    if (!row) continue
    const i = Math.max(0, row.kanji.findIndex((k) => k.endsWith(target)))
    return { key, dictionary, result: row.kanji[i], reading: row.kana[i] }
  }
  return null
}

/** Everything the Guide page of one Form shows, or null when the engine has no such Form. */
export function formGuide(form: string): FormGuide | null {
  if (!GUIDE_FORMS.includes(form)) return null
  const groups: GuideGroup[] = Object.entries(RULES)
    .filter(([, group]) => group[form])
    .map(([group, rules]) => ({
      group,
      label: GROUP_LABELS[group] ?? group,
      rows: rules[form].forms.map((rule) => {
        const target = kanjiForm(rule.after ?? rule.result ?? '')
        const example = exampleFor(group, form, rule.before, target)
        const text = rule.result ? `${example?.dictionary ?? group} → ${target}` : `〜${kanjiForm(rule.before ?? '')} → 〜${target}`
        return { rule: text, example }
      }),
    }))
  return {
    form,
    label: formLabel(form),
    parent: parentForm(form),
    children: childForms(form),
    rules: groups.filter((g) => REGULAR_GROUPS.includes(g.group)),
    exceptions: groups.filter((g) => !REGULAR_GROUPS.includes(g.group)),
  }
}
