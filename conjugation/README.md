# Japanese Conjugation Drill

A quiz app for practicing Japanese verb/adjective conjugation. Pick which forms, verb groups, and
JLPT levels to drill, answer questions (romaji is auto-converted to hiragana as you type), and
missed questions come back later in the same session until you get them right.

Originally a fork of Don's Japanese Conjugation Drill (LanDon's extension); this is a React +
TypeScript + Vite + Tailwind + shadcn/ui rewrite of that project.

## Running it

```
npm install
npm run dev
```

Then open the printed local URL.

Other useful commands:

- `npm test` — run the unit test suite (Vitest)
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally

## Features

- Configurable question pool: conjugation forms, verb/adjective groups, JLPT level (N5–N1) /
  "Top 100 Common" filters, question focus
- Presets: save/update/delete your own filter combinations (stored in a cookie), plus a built-in
  7-day curriculum
- Retry-until-correct sessions, with an "End session" option to stop early and see a summary of
  what was completed vs. attempted-but-not-completed
- Three word-display modes: kanji only, hiragana only, or kanji(hiragana)
- Romaji-to-hiragana conversion while typing answers
- An "Explain" panel showing the root word, meaning, example sentence, and how the answer form was
  derived

## Project layout

- `src/lib/engine/` — pure, unit-tested conjugation/quiz logic (no React or DOM dependencies)
- `src/hooks/useQuizEngine.ts` — wires the engine to React state
- `src/components/` — the three screens (options, quiz, score) and shadcn/ui components
- `src/data/` — the word list (`words.json`) and conjugation rules (`rules.json`)
