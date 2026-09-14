# LanDon's Japanese Verb Conjugation Drill

##### Landon's Extension to the widely popular Don's Japanese Conjugation Drill

# About

Forked from [LanDon's Extended version](https://github.com/LandonJPGinn/jp-verb-quiz), itself a fork of the original [Don's Japanese Conjugation Drill](https://github.com/wkdonc/wkdonc.github.io). LanDon's Extended version brings a bit more features to help you level up your practice sessions.
Verb conjugation can be a complicated thing. Drill yourself on conjugation forms to help you recall patterns for different verb types.

This is a React + TypeScript + Vite app (the original static HTML/jQuery site has been retired).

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

# How to use

- Set your initial filters (forms, verb/adjective groups, JLPT level) and hit Go
- The quiz will prompt you with a request to conjugate a word into a specific form
- Type out the conjugation you believe it is (romaji auto-converts to hiragana as you type)
- The quiz tells you if you're right or wrong, and a missed question comes back later until you get it right
- End a session early any time and see a summary of what you completed vs. what you attempted but didn't finish

# Why extend?

I had been using Don's conjugation practice for a while on my own and found it incredibly useful. However, I also really wished that there was more to the site.

- More verbs
- More conjugation options
- More helper verbs
- More adjectives

I noticed that the website was a github site, meaning there could be an active repository of code. However it had been over two years since anyone participated on maintaining the code.
So I forked it and figured I could continue that work and learn the code base a bit.

# Since then

- More verbs (thousands, spanning JLPT N5–N1)
- JLPT-level and "Top 100 Common Verbs" filtering
- Presets, including a built-in 7-day study curriculum
- Example sentences and an "Explain" panel
- A full rewrite to React + TypeScript, with a unit-tested conjugation engine

## Project layout

- `src/lib/engine/` — pure, unit-tested conjugation/quiz logic (no React or DOM dependencies)
- `src/hooks/useQuizEngine.ts` — wires the engine to React state
- `src/components/` — the three screens (options, quiz, score) and shadcn/ui components
- `src/data/` — the word list (`words.json`) and conjugation rules (`rules.json`)

# Who is Landon?

You can find a bit of my bio on my page but the short of it is I am a programmer with work history at Disney, Nickelodeon, and worked some time in Japan for a company that made cinematics for Nintendo called Anima.
I am a technology obsessive with my roots as an artist. I dabble in a whole lot of projects ranging from book authorship, music, photography, youtube, and games... to coffee, dogs, whisky, bouldering and more.
I am still studying Japanese and need a solid set of tools to help myself learn. So here we are.
