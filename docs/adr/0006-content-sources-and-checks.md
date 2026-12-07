# Content sources and checks: real sentences first, original JLPT questions, blind-solve test

The site's owner cannot check Japanese grammar by hand, so content must be correct by its source or by automatic checks. Every sentence in a question comes from a trusted source when one exists: readings and meanings from JMdict, and sentences from Tatoeba, kept only when a native Japanese speaker wrote them and Tatoeba does not mark them as bad. "Marked as bad" means that a Tatoeba user gave the sentence a "not OK" review (-1 in `users_sentences.csv`); the build stops when the export lacks that file or the user-language data. AI writes content only when no source exists, mainly JLPT reading passages. An AI-written question ships only when 3 separate AI solvers, without the answer key, all pick the keyed answer, an AI judge finds the Japanese natural and at the right level, and every word is in JMdict with no unknown kuromoji tokens. A question that fails is dropped, not fixed by hand. The result is stored with the question, so the AI checks run only on new or changed content; fast checks without AI run in `npm run check`.

JLPT Drill questions are original. Past JLPT papers (Japan Foundation, JEES) and workbooks are copyrighted, so a question may copy the shape and the Distractor trick of a real item, but always uses a new sentence and a new target; reading passages are always new texts. The rules come from `docs/research/jlpt-question-rules.md`.

## Considered Options

- Copy past-paper items with one word changed: rejected; a near-copy is still a derivative of a copyrighted work, and the site is public.
- Let AI write all questions and have the owner review a sample: rejected; the owner cannot judge the Japanese.
- Use every Tatoeba sentence: rejected; learners also add sentences, and some contain errors.
