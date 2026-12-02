import { useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { convertRomajiAtCursor, replyPasses, type SceneTurn } from '@/engine'
import { RedPenMark } from '@/features/practice/RedPenMark'
import type { useQuizEngine } from '@/features/practice/useQuizEngine'
import { SCENE_FORMS, SCENES } from './data'

type Engine = ReturnType<typeof useQuizEngine>

/** The Scenes mode of /practice: pick a Scene, then reply to each turn in Japanese (issue #29). */
export function ScenesScreen(engine: Engine) {
  const [picked, setPicked] = useState<number | null>(null)

  if (picked !== null) return <ScenePlayer key={picked} index={picked} onExit={() => setPicked(null)} />

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold sm:text-3xl">Scenes</h1>
        <Button variant="outline" onClick={engine.backToStart}>
          Back to Practice
        </Button>
      </div>
      <p className="text-muted-foreground text-sm">Reply to each line in Japanese. A reply passes when it uses the target Word in the target Form.</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {SCENES.map(({ slug, scene }, i) => (
          <li key={slug}>
            <Button variant="outline" className="h-auto w-full justify-between py-3" onClick={() => setPicked(i)}>
              {scene.title}
              <Badge variant="secondary">{scene.level}</Badge>
            </Button>
          </li>
        ))}
      </ul>
    </main>
  )
}

function ScenePlayer({ index, onExit }: { index: number; onExit: () => void }) {
  const { scene } = SCENES[index]
  const [turnIndex, setTurnIndex] = useState(0)
  const [replies, setReplies] = useState<Array<{ text: string; passed: boolean }>>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const turn = scene.turns[turnIndex]
  const answered = replies.length > turnIndex

  if (!turn) {
    return (
      <main className="mx-auto max-w-2xl space-y-4 p-4 sm:p-6">
        <h1 className="text-2xl font-semibold">{scene.title}</h1>
        <p role="status">
          Scene complete: {replies.filter((r) => r.passed).length} of {replies.length} replies passed.
        </p>
        <Button onClick={onExit}>Back to Scenes</Button>
      </main>
    )
  }

  function handleInput(e: React.FormEvent<HTMLInputElement>) {
    const el = e.currentTarget
    const pos = el.selectionStart ?? el.value.length
    const result = convertRomajiAtCursor(el.value, pos)
    if (result) {
      el.value = result.value
      el.setSelectionRange(result.cursorPos, result.cursorPos)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (answered) return next()
    // romaji assist turns a final "n" into ん only once the next letter arrives
    const value = (inputRef.current?.value.trim() ?? '').replace(/n$/, 'ん')
    if (value) setReplies((prev) => [...prev, { text: value, passed: replyPasses(value, turn, SCENE_FORMS) }])
  }

  function next() {
    if (inputRef.current) inputRef.current.value = ''
    setTurnIndex((i) => i + 1)
  }

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">{scene.title}</h1>
        <span className="text-muted-foreground text-sm tabular-nums">
          {turnIndex + 1} of {scene.turns.length}
        </span>
      </div>
      {/* A textbook dialogue: the speaker on the left. The data names no speakers, so A is the other person. */}
      <dl className="grid grid-cols-[3rem_1fr] gap-x-2 gap-y-3">
        {scene.turns.slice(0, turnIndex + 1).map((t, i) => (
          <DialogueTurn key={i} turn={t} reply={replies[i]} />
        ))}
      </dl>
      {!answered && (
        <p className="text-sm">
          Reply with <span className="jp-text font-semibold">{turn.word}</span> in the <strong>{turn.form}</strong> form.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input
          ref={inputRef}
          lang="ja"
          placeholder="返事"
          aria-label="Your reply"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          readOnly={answered}
          onInput={handleInput}
          className="jp-text text-blue-ink h-14 text-xl md:text-xl"
        />
        <div className="flex gap-3">
          <Button type="button" variant="outline" size="lg" onClick={onExit}>
            End Scene
          </Button>
          <Button type="submit" size="lg" className="flex-1">
            {answered ? 'Next' : 'Reply'}
          </Button>
        </div>
      </form>
    </main>
  )
}

function DialogueTurn({ turn, reply }: { turn: SceneTurn; reply?: { text: string; passed: boolean } }) {
  return (
    <>
      <dt className="font-semibold">A</dt>
      <dd>
        <p className="jp-text text-xl" lang="ja">
          {turn.prompt}
        </p>
        <p className="text-muted-foreground text-sm">{turn.en}</p>
      </dd>
      {reply && (
        <>
          <dt className="font-semibold">You</dt>
          <dd role="status" className="space-y-1">
            <p className="flex items-center gap-2">
              <span className="jp-text text-blue-ink text-xl" lang="ja">
                {reply.text}
              </span>
              <RedPenMark correct={reply.passed} className="size-8" />
            </p>
            <p className={'text-sm ' + (reply.passed ? 'text-muted-foreground' : 'text-destructive')}>
              Model reply:{' '}
              <span className="jp-text" lang="ja">
                {turn.model}
              </span>
            </p>
          </dd>
        </>
      )}
    </>
  )
}
