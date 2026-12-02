# Grammar Pattern master list

`openjlpt-n5.json` … `openjlpt-n1.json` are the master list of Grammar Patterns: 526 patterns (N5 81, N4 98, N3 101, N2 123, N1 123).

- **Source:** the grammar dataset of [OpenJLPT](https://github.com/evanclan/OpenJLPT), `data/json/grammar/`, at commit `0d1d3410bec90bd4098a7c72de820543cb4f707c` (2026-10-02).
- **Licence:** [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The OpenJLPT contributors wrote the explanations and the example sentences. They are not copied from textbooks.
- **Levels:** no official JLPT grammar list exists. OpenJLPT follows the consensus of common JLPT preparation materials and puts each pattern at one level. The site shows the level as "(est.)".
- **Slugs:** the `id` of each entry is the slug of the Grammar Pattern page.

Never edit these files by hand. To update them, change the pinned commit, download the files again and review the diff. The site's own changes go in the Grammar Pattern files (see docs/adr/0005-grammar-patterns-openjlpt-base.md).
