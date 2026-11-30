# ISR on Vercel for the Dictionary, still with no backend

Supersedes ADR 0001.

The Dictionary needs one page with real HTML, its own title and its own meta description for each Word, and there are about 33,700 Words. A static export must prerender all of them on every build. Most of them are rare JMdict Words that few people look up. So the site drops `output: 'export'` and uses Incremental Static Regeneration (ISR) on Vercel. The build prerenders the curated Words and the Common Words (about 7,900 pages). Vercel renders any other Word page on its first visit, from the committed JSON data (ADR 0003), and caches it until the next deploy.

A database (for example MongoDB) was rejected: the Word data is read-only and already in the repo, so a database adds a service, a secret and a slower first response, and gives nothing back.

## Consequences

- The site needs Vercel serverless functions (free on the Hobby plan, within its limits). Every other page is still static.
- Still no accounts, no database, no API keys and no LLM calls. All learner data (progress, Presets, Reviews) stays in the browser. A feature that needs any of these needs a new ADR first.
- A server-side module (such as `src/features/dictionary/data.ts`, ~12 MB of JSON) must never be imported by a client component.
