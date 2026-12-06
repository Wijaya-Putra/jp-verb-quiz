<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Verify a change with `npm run check` (type check, lint, tests). `npm run forms -- <Word>` prints every Form of a Word.

Git pushes do not deploy (`git.deploymentEnabled: false` in `vercel.json`, to save Vercel deployment quota). Do not turn auto-deploy back on. Deploy only when the user asks, with `vercel --prod` from a clean, up-to-date `main`: it uploads local files, not the GitHub commit.
