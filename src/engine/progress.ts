// Learner progress, kept in the browser (issue #5). Word keys are permanent IDs, so progress
// stays valid across data fixes. No login, no server.

/** Correct and wrong counts for one Word × Form. */
export interface ReviewRecord {
  correct: number
  wrong: number
}

/** One finished quiz in the Session History. */
export interface SessionRecord {
  /** ISO date-time when the quiz ended. */
  date: string
  /** Questions answered correctly (each question counts once, however many retries it took). */
  correct: number
  totalQuestions: number
  /** Answers given, retries included. */
  attempts: number
}

export interface Progress {
  /** Keyed by reviewKey(word, form). */
  reviews: Record<string, ReviewRecord>
  sessions: SessionRecord[]
}

export interface WeakPair {
  entry: string
  form: string
  correct: number
  wrong: number
  accuracy: number
}

export const EMPTY_PROGRESS: Progress = { reviews: {}, sessions: [] }

/** Marks a JSON file as a Progress Backup of this app, so a foreign JSON file is rejected. */
const BACKUP_APP = 'jp-verb-quiz-progress'
const BACKUP_VERSION = 1
const SEPARATOR = '::'
export const WEAK_PAIR_MIN_ATTEMPTS = 3

export function reviewKey(entry: string, form: string): string {
  return entry + SEPARATOR + form
}

function splitKey(key: string): [string, string] {
  const at = key.lastIndexOf(SEPARATOR)
  return [key.slice(0, at), key.slice(at + SEPARATOR.length)]
}

export function recordReview(progress: Progress, entry: string, form: string, correct: boolean): Progress {
  const key = reviewKey(entry, form)
  const old = progress.reviews[key] ?? { correct: 0, wrong: 0 }
  const next = correct ? { ...old, correct: old.correct + 1 } : { ...old, wrong: old.wrong + 1 }
  return { ...progress, reviews: { ...progress.reviews, [key]: next } }
}

export function recordSession(progress: Progress, session: SessionRecord): Progress {
  return { ...progress, sessions: [...progress.sessions, session] }
}

const accuracyOf = ({ correct, wrong }: ReviewRecord) => correct / (correct + wrong)

/** Accuracy per Form over all Words, most attempted Form first. */
export function formAccuracy(progress: Progress): Array<{ form: string; correct: number; wrong: number; accuracy: number }> {
  const byForm: Record<string, ReviewRecord> = {}
  for (const [key, record] of Object.entries(progress.reviews)) {
    const form = splitKey(key)[1]
    const total = (byForm[form] ??= { correct: 0, wrong: 0 })
    total.correct += record.correct
    total.wrong += record.wrong
  }
  return Object.entries(byForm)
    .map(([form, r]) => ({ form, ...r, accuracy: accuracyOf(r) }))
    .sort((a, b) => b.correct + b.wrong - (a.correct + a.wrong))
}

/** The weakest Word × Form pairs with at least WEAK_PAIR_MIN_ATTEMPTS attempts: lowest accuracy first, then most attempts. */
export function weakPairs(progress: Progress, isKnown: (entry: string) => boolean = () => true, limit = 20): WeakPair[] {
  return Object.entries(progress.reviews)
    .filter(([, r]) => r.correct + r.wrong >= WEAK_PAIR_MIN_ATTEMPTS && r.wrong > 0)
    .map(([key, r]) => {
      const [entry, form] = splitKey(key)
      return { entry, form, ...r, accuracy: accuracyOf(r) }
    })
    .filter((pair) => isKnown(pair.entry))
    .sort((a, b) => a.accuracy - b.accuracy || b.correct + b.wrong - (a.correct + a.wrong))
    .slice(0, limit)
}

export function toBackup(progress: Progress, now = new Date()): string {
  return JSON.stringify({ app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now.toISOString(), ...progress }, null, 2)
}

const isCount = (n: unknown) => Number.isInteger(n) && (n as number) >= 0
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Reads a Progress Backup. Throws an Error with a reason for a broken or foreign file; never returns partial data. */
export function parseBackup(text: string): Progress {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('The file is not valid JSON.')
  }
  if (!isObject(data) || data.app !== BACKUP_APP) throw new Error('The file is not a progress backup of this app.')
  if (data.version !== BACKUP_VERSION) throw new Error(`Unsupported backup version: ${String(data.version)}.`)
  if (!isObject(data.reviews) || !Array.isArray(data.sessions)) throw new Error('The backup has no review records or session history.')

  const reviews: Record<string, ReviewRecord> = {}
  for (const [key, r] of Object.entries(data.reviews)) {
    if (!key.includes(SEPARATOR) || !isObject(r) || !isCount(r.correct) || !isCount(r.wrong)) throw new Error(`Bad review record: ${key}.`)
    reviews[key] = { correct: r.correct as number, wrong: r.wrong as number }
  }

  const sessions: SessionRecord[] = data.sessions.map((s, i) => {
    if (!isObject(s) || typeof s.date !== 'string' || Number.isNaN(Date.parse(s.date)) || !isCount(s.correct) || !isCount(s.totalQuestions) || !isCount(s.attempts)) {
      throw new Error(`Bad session record at position ${i + 1}.`)
    }
    return { date: s.date, correct: s.correct as number, totalQuestions: s.totalQuestions as number, attempts: s.attempts as number }
  })

  return { reviews, sessions }
}

const PROGRESS_STORAGE_KEY = 'conjugationDrillProgress'

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY)
    return raw ? parseBackup(raw) : EMPTY_PROGRESS
  } catch {
    return EMPTY_PROGRESS
  }
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(PROGRESS_STORAGE_KEY, toBackup(progress))
}
