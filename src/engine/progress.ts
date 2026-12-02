// Learner progress, kept in the browser (issue #5). Word keys are permanent IDs, so progress
// stays valid across data fixes. No login, no server.

/** One Review: the counts and the spaced-repetition schedule of one Word × Form. */
export interface ReviewRecord {
  correct: number
  wrong: number
  /** The current delay in days; 0 after a wrong answer. */
  interval: number
  /** ISO date-time when the Review is due. */
  due: string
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
// Version 2 adds the Review schedule. No migration: a version 1 backup is rejected (issue #27).
const BACKUP_VERSION = 2
const SEPARATOR = '::'
export const WEAK_PAIR_MIN_ATTEMPTS = 3

export function reviewKey(entry: string, form: string): string {
  return entry + SEPARATOR + form
}

function splitKey(key: string): [string, string] {
  const at = key.lastIndexOf(SEPARATOR)
  return [key.slice(0, at), key.slice(at + SEPARATOR.length)]
}

const DAY_MS = 24 * 60 * 60 * 1000

/** Counts the answer and moves the schedule: a correct answer doubles the delay (the first one: 1 day); a wrong answer makes the Review due now. */
export function recordReview(progress: Progress, entry: string, form: string, correct: boolean, now = new Date()): Progress {
  const key = reviewKey(entry, form)
  const old = progress.reviews[key]
  const counts = { correct: (old?.correct ?? 0) + (correct ? 1 : 0), wrong: (old?.wrong ?? 0) + (correct ? 0 : 1) }
  // A correct answer before the due date (e.g. the same pair again in a Conjugation quiz) keeps the schedule.
  const early = correct && old && now.getTime() < Date.parse(old.due)
  const interval = early ? old.interval : correct ? (old?.interval ? old.interval * 2 : 1) : 0
  const due = early ? old.due : new Date(now.getTime() + interval * DAY_MS).toISOString()
  return { ...progress, reviews: { ...progress.reviews, [key]: { ...counts, interval, due } } }
}

/** The due Reviews (most overdue first), and the due date of the next Review that is not due yet. */
export function reviewSchedule(
  progress: Progress,
  now = new Date(),
  isKnown: (entry: string) => boolean = () => true,
): { due: Array<{ entry: string; form: string }>; next: string | null } {
  const all = Object.entries(progress.reviews)
    .map(([key, r]) => ({ key, time: Date.parse(r.due), due: r.due }))
    .filter(({ key }) => isKnown(splitKey(key)[0]))
    .sort((a, b) => a.time - b.time)
  const isDue = (r: { time: number }) => r.time <= now.getTime()
  return {
    due: all.filter(isDue).map(({ key }) => {
      const [entry, form] = splitKey(key)
      return { entry, form }
    }),
    next: all.find((r) => !isDue(r))?.due ?? null,
  }
}

export function recordSession(progress: Progress, session: SessionRecord): Progress {
  return { ...progress, sessions: [...progress.sessions, session] }
}

type Counts = { correct: number; wrong: number }
const accuracyOf = ({ correct, wrong }: Counts) => correct / (correct + wrong)

/** Accuracy per Form over all Words, most attempted Form first. */
/** The distinct local calendar days (YYYY-MM-DD) with a finished quiz, the earliest first. */
export function practiceDays(progress: Progress): string[] {
  const day = (iso: string) => {
    const d = new Date(iso)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }
  return [...new Set(progress.sessions.map((s) => day(s.date)))].sort()
}

export function formAccuracy(progress: Progress): Array<{ form: string; correct: number; wrong: number; accuracy: number }> {
  const byForm: Record<string, Counts> = {}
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
      return { entry, form, correct: r.correct, wrong: r.wrong, accuracy: accuracyOf(r) }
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
    if (!key.includes(SEPARATOR) || !isObject(r) || !isCount(r.correct) || !isCount(r.wrong) || !isCount(r.interval) || typeof r.due !== 'string' || Number.isNaN(Date.parse(r.due))) {
      throw new Error(`Bad review record: ${key}.`)
    }
    reviews[key] = { correct: r.correct as number, wrong: r.wrong as number, interval: r.interval as number, due: r.due }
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
