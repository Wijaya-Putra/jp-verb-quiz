import Link from 'next/link'
import { useRef, useState, type ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { formAccuracy, practiceDays, toBackup, WEAK_PAIR_MIN_ATTEMPTS, type Progress } from '@/engine'

type Engine = ReturnType<typeof useQuizEngine>

/** The stamp card of the current month: one stamp for each day with a finished quiz. */
function StampCard({ progress }: { progress: Progress }) {
  const days = practiceDays(progress)
  const now = new Date()
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-`
  const stamped = new Set(days.filter((d) => d.startsWith(month)).map((d) => Number(d.slice(8))))
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  return (
    <section aria-labelledby="stamp-card" className="bg-background space-y-3 rounded-md border p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="stamp-card" className="font-semibold">
          Practice days
        </h2>
        <p className="text-muted-foreground text-sm">{now.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</p>
      </div>
      <p>
        You practised on {days.length} {days.length === 1 ? 'day' : 'days'}.
      </p>
      {/* The sentence above gives the count, so the grid is only for the eye. */}
      <ol aria-hidden="true" className="mx-auto grid max-w-sm grid-cols-7 gap-1">
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
          <li key={day} className="relative flex aspect-square items-start border p-0.5 text-xs text-muted-foreground">
            {day}
            {stamped.has(day) && (
              <svg role="img" aria-label="Stamp" viewBox="0 0 40 40" className="text-destructive absolute inset-1 -rotate-12">
                <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <text x="20" y="27" textAnchor="middle" fontSize="20" fill="currentColor" lang="ja">
                  済
                </text>
              </svg>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

const percent = (accuracy: number) => `${Math.round(accuracy * 100)}%`

export function ProgressScreen(engine: Engine) {
  const { progress, weakPairs, startError } = engine
  const fileInput = useRef<HTMLInputElement>(null)
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const forms = formAccuracy(progress)
  const sessions = [...progress.sessions].reverse()

  function exportProgress() {
    const url = URL.createObjectURL(new Blob([toBackup(progress)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `jp-verb-quiz-progress-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importFile(file: File | undefined) {
    if (!file) return
    const error = engine.importProgress(await file.text())
    setImportMessage(error ? { ok: false, text: `Import failed: ${error} Your progress did not change.` } : { ok: true, text: 'Progress imported.' })
    if (fileInput.current) fileInput.current.value = ''
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <h1 className="text-center text-2xl font-semibold">Your progress</h1>
      <StampCard progress={progress} />

      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={engine.startWeakDrill} disabled={weakPairs.length === 0}>
          Drill my weak words
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/practice">Back to Start</Link>
        </Button>
      </div>
      {startError && <p className="text-destructive text-center text-sm">{startError}</p>}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            Weak words <Badge variant="secondary">{weakPairs.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {weakPairs.length === 0 ? (
            <p className="text-muted-foreground text-sm">None yet. A Word and Form pair shows here after {WEAK_PAIR_MIN_ATTEMPTS} or more attempts with at least one wrong answer.</p>
          ) : (
            <Table head={['Word', 'Form', 'Correct', 'Wrong', 'Accuracy']}>
              {weakPairs.map((pair) => (
                <tr key={pair.entry + pair.form}>
                  <td className="jp-text">{pair.dictionary}</td>
                  <td>{pair.form}</td>
                  <td className="tabular-nums">{pair.correct}</td>
                  <td className="tabular-nums">{pair.wrong}</td>
                  <td className="tabular-nums">{percent(pair.accuracy)}</td>
                </tr>
              ))}
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Accuracy per Form</CardTitle>
        </CardHeader>
        <CardContent>
          {forms.length === 0 ? (
            <p className="text-muted-foreground text-sm">No answers yet.</p>
          ) : (
            <Table head={['Form', 'Correct', 'Wrong', 'Accuracy']}>
              {forms.map((row) => (
                <tr key={row.form}>
                  <td>{row.form}</td>
                  <td className="tabular-nums">{row.correct}</td>
                  <td className="tabular-nums">{row.wrong}</td>
                  <td className="tabular-nums">{percent(row.accuracy)}</td>
                </tr>
              ))}
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Session history</CardTitle>
        </CardHeader>
        <CardContent>
          {sessions.length === 0 ? (
            <p className="text-muted-foreground text-sm">No finished quizzes yet.</p>
          ) : (
            <Table head={['Date', 'Score', 'Attempts']}>
              {sessions.map((s) => (
                <tr key={s.date}>
                  <td>{new Date(s.date).toLocaleString()}</td>
                  <td className="tabular-nums">
                    {s.correct} / {s.totalQuestions}
                  </td>
                  <td className="tabular-nums">{s.attempts}</td>
                </tr>
              ))}
            </Table>
          )}
        </CardContent>
      </Card>
      <section aria-labelledby="backup" className="space-y-3">
        <h2 id="backup" className="font-semibold">
          Backup
        </h2>
        <p className="text-muted-foreground text-sm">Progress is saved in this browser only. Export it to keep a backup or to move it to another browser.</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={exportProgress}>
            Export progress
          </Button>
          <Button variant="outline" onClick={() => fileInput.current?.click()}>
            Import progress
          </Button>
          <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" aria-label="Progress backup file" onChange={(e) => importFile(e.target.files?.[0])} />
        </div>
        {importMessage && <p className={'text-sm ' + (importMessage.ok ? 'text-blue-ink' : 'text-destructive')}>{importMessage.text}</p>}
      </section>
    </main>
  )
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <table className="w-full text-left text-sm [&_td]:py-1.5 [&_td]:pr-3 [&_th]:pr-3 [&_th]:pb-2">
      <thead className="text-muted-foreground text-xs">
        <tr>
          {head.map((h) => (
            <th key={h} className="font-normal">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y">{children}</tbody>
    </table>
  )
}
