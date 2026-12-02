import { AnswerList } from '@/features/practice/AnswerList'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import type { LogEntry } from '@/engine'

type Engine = ReturnType<typeof useQuizEngine>
type Group = LogEntry[]

export function ScoreScreen(engine: Engine) {
  const { history, session } = engine
  if (!session) return null

  const completedNaturally = session.queue.length === 0
  const completedGroups = history.filter((g) => g[g.length - 1].correct)
  const incompleteGroups = history.filter((g) => !g[g.length - 1].correct)
  const attemptedCount = history.length
  const totalAttempts = session.log.length

  const title = getPerformanceTitle(attemptedCount, completedNaturally, totalAttempts, session.totalQuestions)

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold">{title}</h1>
      </div>

      {attemptedCount > 0 && (
        <div className="grid grid-cols-3 gap-3">
          <StatCard value={completedGroups.length} label="Correct" tone="text-emerald-600" />
          <StatCard value={incompleteGroups.length} label="Not completed" tone="text-destructive" />
          <StatCard value={totalAttempts} label="Total attempts" tone="text-foreground" />
        </div>
      )}

      {attemptedCount === 0 ? (
        <p className="text-muted-foreground text-center">No questions were attempted.</p>
      ) : (
        <div className="space-y-4">
          <GroupSection title="Completed" tone="text-emerald-600" groups={completedGroups} showAnswer={false} />
          <GroupSection title="Not completed" tone="text-destructive" groups={incompleteGroups} showAnswer />
        </div>
      )}

      <div className="text-center">
        <Button onClick={engine.backToStart}>Back to Start</Button>
      </div>
    </div>
  )
}

/** Titles the session by how it actually went: quit early, or how many retries it took relative to the question count. */
function getPerformanceTitle(attemptedCount: number, completedNaturally: boolean, totalAttempts: number, totalQuestions: number): string {
  if (attemptedCount === 0) return 'Session ended'
  if (!completedNaturally) return 'Session ended early'

  const retryRate = totalAttempts / totalQuestions
  if (retryRate <= 1) return 'Perfect run — no retries needed!'
  if (retryRate <= 1.2) return 'Excellent work!'
  if (retryRate <= 1.5) return 'Great work — session complete!'
  if (retryRate <= 2) return 'Good effort — keep practicing!'
  return 'Session complete — lots of retries, keep at it!'
}

function StatCard({ value, label, tone }: { value: number; label: string; tone: string }) {
  return (
    <Card>
      <CardContent className="space-y-1 text-center">
        <p className={'text-3xl font-semibold tabular-nums ' + tone}>{value}</p>
        <p className="text-muted-foreground text-xs">{label}</p>
      </CardContent>
    </Card>
  )
}

function GroupSection({ title, tone, groups, showAnswer }: { title: string; tone: string; groups: Group[]; showAnswer: boolean }) {
  if (groups.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <span className={tone}>{title}</span>
          <Badge variant="secondary">{groups.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {groups.map((attempts) => {
          const last = attempts[attempts.length - 1]
          return (
            <div key={last.id} className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
              <div className="min-w-0 space-y-0.5">
                <p className="jp-text truncate text-lg" dangerouslySetInnerHTML={{ __html: last.givenWordHtml }} />
                <p className="text-muted-foreground truncate text-xs">{last.question}</p>
              </div>
              <div className="jp-text shrink-0 text-right text-sm">
                {showAnswer ? (
                  <>
                    <span className="text-muted-foreground">you: </span>
                    {last.response}
                    <br />
                    <span className="text-muted-foreground">answer: </span>
                    <AnswerList answers={last.answer} />
                  </>
                ) : (
                  last.response
                )}
              </div>
              {attempts.length > 1 && (
                <Badge variant="secondary" className="shrink-0 text-xs">
                  {attempts.length}x
                </Badge>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
