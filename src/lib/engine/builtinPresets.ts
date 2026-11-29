import { DEFAULT_OPTIONS, FORM_OPTION_KEYS, GROUP_OPTION_KEYS } from './options'
import type { PresetMap } from './presets'
import type { OptionFlags } from './types'

interface DayPlan {
  name: string
  numQuestions: string
  questionFocus: string
  forms: string[]
  groups: string[]
}

// A 7-day curriculum shipped with the app, shown in the preset list alongside
// any presets the user saves themselves. Read-only: not stored in the
// presets cookie, and not editable/deletable from the UI (see OptionsScreen).
const PLAN: DayPlan[] = [
  { name: 'Core Fundamentals', numQuestions: '30', questionFocus: 'none', forms: ['plain', 'polite', 'negative', 'past'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru', 'iku', 'aru', 'iru'] },
  { name: 'Connectors & States', numQuestions: '40', questionFocus: 'none', forms: ['plain', 'te-form', 'progressive', 'desire'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru', 'iku'] },
  { name: 'Adjective Mastery', numQuestions: '30', questionFocus: 'none', forms: ['plain', 'polite', 'negative', 'past'], groups: ['i-adjective', 'na-adjective', 'ii'] },
  { name: 'Ability & Intention', numQuestions: '40', questionFocus: 'none', forms: ['plain', 'volitional', 'potential'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru'] },
  { name: 'Conditionals', numQuestions: '40', questionFocus: 'none', forms: ['plain', 'conditional', 'provisional'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru', 'aru', 'iru', 'i-adjective', 'na-adjective', 'ii'] },
  { name: 'Advanced Forms', numQuestions: '30', questionFocus: 'none', forms: ['plain', 'imperative', 'passive', 'causative'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru'] },
  { name: 'Comprehensive Simulation', numQuestions: '50', questionFocus: 'tetakei', forms: ['plain', 'te-form', 'potential', 'passive', 'causative', 'conditional'], groups: ['godan', 'honorific', 'tou', 'ichidan', 'zuru', 'suru', 'kuru', 'iku', 'aru', 'iru', 'i-adjective', 'na-adjective', 'ii'] },
]

function buildFlags(day: DayPlan): OptionFlags {
  const flags: OptionFlags = { ...DEFAULT_OPTIONS.flags }
  FORM_OPTION_KEYS.forEach((key) => {
    flags[key] = day.forms.includes(key)
  })
  GROUP_OPTION_KEYS.forEach((key) => {
    flags[key] = day.groups.includes(key)
  })
  return flags
}

export const BUILTIN_PRESETS: PresetMap = Object.fromEntries(
  PLAN.map((day) => [
    day.name,
    {
      flags: buildFlags(day),
      questionFocus: day.questionFocus,
      numQuestions: day.numQuestions,
      displayMode: DEFAULT_OPTIONS.displayMode,
    },
  ]),
)
