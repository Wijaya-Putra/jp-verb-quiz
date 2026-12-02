# Grammar Patterns: original text, Tatoeba sentences, no copied textbooks

The site has a library of Grammar Patterns for JLPT N5–N1. The list of patterns comes from several public JLPT grammar lists, because a list of patterns is a fact. The explanation text is written for this site. Textbooks and sites such as Minna no Nihongo, Genki, Bunpro and JLPT Sensei are not scraped or copied, because their text and sentences are copyrighted. Example Sentences come from Tatoeba (CC BY), as the Word sentences do. When Tatoeba has fewer than three good matches, a sentence is written for the site and marked as such.

No official JLPT grammar list exists since 2010, and the public lists disagree. A Grammar Pattern gets the level that most lists give, and the site shows it as "(est.)".

Each Grammar Pattern is one MDX file in `content/grammar/`, like the Guide Form pages. All N5–N1 data is written before the Grammar Pattern UI is built.

## Consequences

- To add or fix a Grammar Pattern, edit its MDX file. A test checks that every Form named in the frontmatter exists in the engine.
- Never paste text from a textbook or a paid site into a Grammar Pattern, even for a short explanation.
- A sentence written for the site must carry its mark, so the page never presents it as a corpus sentence.
