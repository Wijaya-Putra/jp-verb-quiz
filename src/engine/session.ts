import type { QuestionSpec } from './types'

export interface LogEntry {
  id: string
  question: string
  givenWordHtml: string
  response: string
  answer: string[]
  correct: boolean
}

export interface SessionState {
  queue: QuestionSpec[]
  masteredCount: number
  totalQuestions: number
  log: LogEntry[]
}

export function startSession(specs: QuestionSpec[]): SessionState {
  return { queue: specs, masteredCount: 0, totalQuestions: specs.length, log: [] }
}

export function currentSpec(session: SessionState): QuestionSpec | undefined {
  return session.queue[0]
}

export function isSessionComplete(session: SessionState): boolean {
  return session.queue.length === 0
}

/**
 * Records one answer attempt. A wrong answer requeues the same spec to the
 * back of the queue so it comes back later in the session; a correct answer
 * simply advances (and counts toward mastered).
 */
export function recordAnswer(session: SessionState, spec: QuestionSpec, entry: LogEntry): SessionState {
  const log = [...session.log, entry]
  const rest = session.queue.slice(1)

  if (entry.correct) {
    return { ...session, queue: rest, masteredCount: session.masteredCount + 1, log }
  }

  return { ...session, queue: [...rest, spec], log }
}

/** Groups the full attempt log by question id, so retries collapse into one row with an attempt count. */
export function groupLogByQuestion(log: LogEntry[]): LogEntry[][] {
  const groups: LogEntry[][] = []
  const groupIndex: Record<string, number> = {}

  log.forEach((entry) => {
    if (groupIndex[entry.id] === undefined) {
      groupIndex[entry.id] = groups.length
      groups.push([])
    }
    groups[groupIndex[entry.id]].push(entry)
  })

  return groups
}
