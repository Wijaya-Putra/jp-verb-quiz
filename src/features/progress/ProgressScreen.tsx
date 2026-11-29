import Link from 'next/link'
import { useRef, useState, type ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { formAccuracy, toBackup, WEAK_PAIR_MIN_ATTEMPTS } from '@/engine'

type Engine = ReturnType<typeof useQuizEngine>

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
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <h1 className="text-center text-2xl font-semibold">Your progress</h1>
      <p className="text-muted-foreground text-center text-sm">Progress is saved in this browser only. Export it to keep a backup or to move it to another browser.</p>

      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={engine.startWeakDrill} disabled={weakPairs.length === 0}>
          Drill my weak words
        </Button>
        <Button variant="outline" onClick={exportProgress}>
          Export progress
        </Button>
        <Button variant="outline" onClick={() => fileInput.current?.click()}>
          Import progress
        </Button>
        <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" aria-label="Progress backup file" onChange={(e) => importFile(e.target.files?.[0])} />
        <Button variant="secondary" asChild>
          <Link href="/practice">Back to Start</Link>
        </Button>
      </div>
      {startError && <p className="text-destructive text-center text-sm">{startError}</p>}
      {importMessage && <p className={'text-center text-sm ' + (importMessage.ok ? 'text-emerald-600' : 'text-destructive')}>{importMessage.text}</p>}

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
    </div>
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
