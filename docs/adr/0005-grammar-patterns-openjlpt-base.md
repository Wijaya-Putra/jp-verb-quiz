# Grammar Patterns: OpenJLPT as the base, no copied textbooks

The site has a library of Grammar Patterns for JLPT N5–N1. The base is the grammar dataset of OpenJLPT (526 patterns, CC BY-SA 4.0), pinned to one commit in `data/grammar/`. OpenJLPT gives the master list, the levels, the explanations and two or three written example sentences for each pattern. The site reviews and improves each pattern, and adds Tatoeba sentences (CC BY) so that each Grammar Pattern has at least three Example Sentences.

We chose this over writing every explanation ourselves. OpenJLPT gives a complete, openly licensed N5–N1 library at once; writing 526 patterns from nothing takes far longer and gives no better source. The cost: the Grammar Pattern content is shared under CC BY-SA 4.0 with credit to OpenJLPT, as the JMdict data already is, and one person maintains OpenJLPT, so the site's review of each level matters.

Textbooks and sites such as Minna no Nihongo, Genki, Bunpro and JLPT Sensei are not scraped or copied, because their text and sentences are copyrighted.

No official JLPT grammar list exists since 2010. A Grammar Pattern keeps the OpenJLPT level, and the site shows it as "(est.)".

Each Grammar Pattern is one MDX file in `content/grammar/`, like the Guide Form pages. All N5–N1 data is complete before the Grammar Pattern UI is built.

## Consequences

- Never edit the OpenJLPT snapshot by hand. To update it, change the pinned commit and review the diff. The site's changes live in the Grammar Pattern files.
- Never paste text from a textbook or a paid site into a Grammar Pattern, even for a short explanation.
- Every Example Sentence carries its source: a Tatoeba id, OpenJLPT, or written for this site. A written sentence is never presented as a corpus sentence.
- The README credits OpenJLPT and names the CC BY-SA 4.0 licence.
