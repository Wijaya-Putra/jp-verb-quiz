# Japanese Verb Conjugation Drill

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
- Turn on Fill-in-the-Blank to type the word in the form that a real example sentence uses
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
- `scripts/check-words.mjs` — `npm run check-words` checks every Word against JMdict and writes `scripts/word-check-report.md`; `scripts/suru-meanings.json` holds the "to do X" meanings of the suru verbs

# Credits

The Example Sentences of the Fill-in-the-Blank mode (`src/data/sentences.json`) come from [Tatoeba](https://tatoeba.org/), under the Creative Commons Attribution 2.0 France licence ([CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/)). Each sentence keeps its Tatoeba ID (`id`), so it links back to `https://tatoeba.org/sentences/show/<id>`. `npm run build-sentences` (`scripts/build-sentences.mjs`) rebuilds them and writes `scripts/sentence-report.md`.

Verb Groups, readings and English meanings are checked against and taken from [JMdict](https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project), via [jmdict-simplified](https://github.com/scriptin/jmdict-simplified). JMdict is the property of the [Electronic Dictionary Research and Development Group (EDRDG)](https://www.edrdg.org/) and is used in conformance with the Group's [licence](https://www.edrdg.org/edrdg/licence.html), the Creative Commons Attribution-ShareAlike 4.0 licence (CC BY-SA 4.0). The suru-verb meanings in `scripts/suru-meanings.json` are adapted from JMdict glosses and are shared under the same licence.
