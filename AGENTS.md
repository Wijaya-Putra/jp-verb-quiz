<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Verify a change with `npm run check` (type check, lint, tests). `npm run forms -- <Word>` prints every Form of a Word.

Git pushes do not deploy (`git.deploymentEnabled: false` in `vercel.json`, to save Vercel deployment quota). Do not turn auto-deploy back on. Deploy only when the user asks, with `vercel --prod` from a clean, up-to-date `main`: it uploads local files, not the GitHub commit.

## AI-written content

Write content with AI only when no source exists (ADR 0006), mainly JLPT reading passages. To ship an AI-written JLPT Drill question:

1. Add the question to its content file in `data/jlpt/<level>/` with `"source": "ai"` and no `aiCheck`. For 文脈規定, write a batch file and run `node scripts/word-in-context.mjs <batch.json>`: it adds the furigana and mixes the answer place (format at the top of the script; rules in `docs/research/jlpt-question-rules.md` 4.4). For 言い換え類義, do the same with `node scripts/paraphrase.mjs <batch.json>` (rules in 4.5). For a Reading short passage (内容理解（短文）), do the same with `node scripts/short-passage.mjs <batch.json>` (rules in 6.1, 6.2 and 6.8): a passage record holds the passage and its questions, and the AI check drops the whole passage when one of its questions fails. For a Reading mid passage (内容理解（中文）), run `node scripts/short-passage.mjs <batch.json> mid-passage` (rules in 6.3): the screen shows its questions one at a time beside the passage. Most dropped passages broke one of these rules: no potential verbs (書ける: JMdict does not have them; write 書くことができる), no names of people (田中, リン), and at N5–N3 no kanji number with a counter (三日, 一人, 五分 get furigana kanji by kanji, so さん+にち) and no 家 alone: write these in kana.
2. Run `npm run ai-check` (or `npm run ai-check -- <file>` for one file). It needs the `claude` command, signed in.
3. Read `scripts/ai-check-report.md`. The step drops a question that fails. Do not fix a dropped question by hand to make it pass: write a new one and run the step again.
4. Commit the content file with the stored `aiCheck` results and the report.

The step asks 3 separate AI solvers for the answer, without the answer key; all 3 must pick the keyed answer. The 3 solvers are 3 different models. A separate AI judge must find the Japanese natural, the level right and the explanation correct, and gives its reasons. kuromoji must know every word, and JMdict must have every word except particles, endings, symbols, numbers, suffixes and dependent words. The step stores the result and a hash of the question in `aiCheck`, so it checks only new or changed questions. `npm run check` fails for an AI-written question without a passed result for its current content. `scripts/ai-check-sample.json` is a sample batch with its stored results; it does not ship.
