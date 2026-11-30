# Next.js with static export and no server

Superseded by ADR 0004 (ISR on Vercel).

The site uses Next.js (App Router) with `output: 'export'` and deploys to Vercel as static files. The Guide and the Dictionary need real HTML for each page so that search engines can index them, and Next.js prerenders those pages at build time. The site has no server, no API routes and no LLM calls: this keeps hosting free, needs no API keys and leaves nothing to abuse.

## Consequences

- Any feature that needs a server (an LLM call, accounts, a shared database) needs a new ADR first.
- All learner data (progress, Presets, Reviews) stays in the browser.
