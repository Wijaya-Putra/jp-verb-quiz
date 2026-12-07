# N3 folder, year folders 1992–2009: old-format papers

Scope: every file under `01. Studies\Japanese\JLPT\Example Tests\N3\` in the year folders `1992` to `2009`. The folder `1991` is out of scope.

Purpose: find which old items still match a post-2010 question type. Our app uses the post-2010 format. This file gives pattern evidence, distractor patterns and format differences. It does not copy items. All examples are invented or paraphrased.

Method:

- Text PDFs: text extraction with pdf.js and the Adobe-Japan1 CMaps. (`pdftotext` gave empty Japanese text because the CID fonts have no Unicode map.)
- Scanned answer keys and `.jpg` files: viewed as images.
- The 2002 PDF answer pages (pages 32–33) are Flate bitmaps. I converted them to PNG and viewed them.
- `.txt` files: decoded from GB18030.
- `.doc`: UTF-16 text runs extracted.
- Listening (聴解) audio and scripts: opened, recorded as listening, content skipped.

Important caution: the papers are Chinese-made retyped versions (watermarks onlyjp.cn, 一碌蔗, jlpt.info), not scans of the official booklets. They contain typos, a few lost items and a few lost choices. The answer keys for 1992–2005 are scans of the official 「3級 正解と配点」 sheets. Where a transcript and a key disagree on a count, this file uses the key.

---

## 1. File ledger

Paths are relative to `N3\`. "Text" means a text layer or plain text. "Scan" means an image.

Totals: 99 files. 64 read fully. 35 listening files (17 mp3, 18 scripts) opened and skipped by instruction. 0 read partly. 0 unreadable.

| Path | Kind | Text/scan | Status |
|---|---|---|---|
| 1992/1992.mp3 | listening | audio | listening, skipped |
| 1992/1992年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 1992/1992年真题及答案/1992年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully (7 pp.) |
| 1992/1992年真题及答案/1992年日语能力考试3级真题-读解文法.pdf | paper | text | read fully (10 pp.) |
| 1992/1992年真题及答案/1992能力考3级答案.pdf | answer key (all 3 papers) | scan | read fully |
| 1993/1993.mp3 | listening | audio | listening, skipped |
| 1993/1993年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 1993/1993年真题及答案/1993年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 1993/1993年真题及答案/1993年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1993/1993年真题及答案/1993能力考3级答案.pdf | answer key (all 3 papers) | scan | read fully |
| 1994/1994 3级听力原文.pdf | script | text | listening, skipped |
| 1994/1994.mp3 | listening | audio | listening, skipped |
| 1994/1994年真题及答案/0030-11-13 115623.jpg | answer key (聴解) | scan | read fully |
| 1994/1994年真题及答案/1994年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 1994/1994年真题及答案/1994年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1994/1994年真题及答案/1994能力考3级答案.pdf | answer key (文字・語彙, with 配点) | scan | read fully |
| 1994/1994年真题及答案/文法读解.jpg | answer key (読解・文法, with 配点) | scan | read fully |
| 1995/1995.mp3 | listening | audio | listening, skipped |
| 1995/19953级听力原文.pdf | script | text | listening, skipped |
| 1995/1995年真题及答案/1995年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully (問題Ⅱ header missing in transcript) |
| 1995/1995年真题及答案/1995年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1995/1995年真题及答案/1995能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 1995/1995年真题及答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 1996/1996.mp3 | listening | audio | listening, skipped |
| 1996/1996听力原文.pdf | script | text | listening, skipped |
| 1996/1996年真题及答案/1996年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully (表記 transcript has 13 of 15 items) |
| 1996/1996年真题及答案/1996年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1996/1996年真题及答案/1996能力考3级.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 1996/1996年真题及答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 1997/1997.mp3 | listening | audio | listening, skipped |
| 1997/1997年日语能力考试3级真题-听力.pdf | **paper (mislabeled)** | text | read fully. The name says 听力, but the file is the 1997 読解・文法 paper. |
| 1997/1997年真题及答案/1997年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 1997/1997年真题及答案/1997年日语能力考试3级真题-读解文法.pdf | **script (mislabeled)** | text | The name says 读解文法, but the file is the 1997 聴解 script. Listening, skipped. |
| 1997/1997年真题及答案/1997能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 1997/1997年真题及答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 1998/1998.mp3 | listening | audio | listening, skipped |
| 1998/1998年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 1998/1998真题加答案/1998年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 1998/1998真题加答案/1998年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1998/1998真题加答案/1998能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 1998/1998真题加答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 1999/1999.mp3 | listening | audio | listening, skipped |
| 1999/1999年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 1999/1999年真题加答案/1999年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 1999/1999年真题加答案/1999年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 1999/1999年真题加答案/1999能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 1999/1999年真题加答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 2000/2000.mp3 | listening | audio | listening, skipped |
| 2000/2000年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2000/2000年真题加答案/2000年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 2000/2000年真题加答案/2000年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 2000/2000年真题加答案/2000能力考3级答案.pdf | answer key (文字・語彙 + 聴解 Ⅰ) | scan | read fully |
| 2000/2000年真题加答案/分析.doc | other: Chinese teacher's rationale for every 読解・文法 answer | text (legacy .doc) | read fully |
| 2000/2000年真题加答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 2001/2001.mp3 | listening | audio | listening, skipped |
| 2001/2001年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2001/2001年真题加答案/2001年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 2001/2001年真题加答案/2001年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 2001/2001年真题加答案/2001能力考3级答案.pdf | answer key (文字・語彙 + 聴解 Ⅰ) | scan | read fully |
| 2001/2001年真题加答案/读解文法.jpg | answer key (聴解 Ⅱ + 読解・文法) | scan | read fully |
| 2002/2002年.txt | paper (文字・語彙 + 読解・文法; the vocabulary part appears twice) | text (GB18030) | read fully |
| 2002/2002年听力.txt | script | text | listening, skipped |
| 2002/2002年日语三级真题及答案.pdf | paper (all 3 papers) + key | text (pp. 1–31) + bitmap (pp. 32–33) | read fully; 聴解 section (pp. ~10–20) skipped |
| 2002/答案.jpg | answer key (all 3 papers, with 配点) | scan | read fully |
| 2003/2003.mp3 | listening | audio | listening, skipped |
| 2003/2003年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2003/2003真题加答案/2003年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 2003/2003真题加答案/2003年日语能力考试3级真题-读解文法.pdf | paper | text | read fully |
| 2003/2003真题加答案/2003能力考3级答案.pdf | answer key (文字・語彙 + 聴解 Ⅰ; no 読解・文法 key in the folder) | scan | read fully |
| 2004/2004.mp3 | listening | audio | listening, skipped |
| 2004/2004年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2004/2004年真题加答案/2004年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 2004/2004年真题加答案/2004年日语能力考试3级真题-读解文法.pdf | paper | text | read fully (問題Ⅵ passage lacks one paragraph) |
| 2004/2004年真题加答案/2004能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 2004/2004年真题加答案/最后一篇阅读卷子有漏倒数第二段.jpg | other: the missing paragraph of 問題Ⅵ | scan | read fully |
| 2004/2004年真题加答案/读解文法.jpg | answer key (読解・文法) | scan | read fully |
| 2005/2005.mp3 | listening | audio | listening, skipped |
| 2005/2005年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2005/2005年真题加答案/2005年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully |
| 2005/2005年真题加答案/2005年日语能力考试3级真题-读解文法.pdf | paper | text | read fully (transcript ends after the 問題Ⅵ passage; its questions are missing) |
| 2005/2005年真题加答案/2005能力考3级答案.pdf | answer key (文字・語彙 + 聴解) | scan | read fully |
| 2005/2005年真题加答案/读解文法.jpg | answer key (読解・文法, A–D letters, 問題6 empty) | scan | read fully |
| 2006/2006年.mp3 | listening | audio | listening, skipped |
| 2006/2006年日语能力考试3级真题-听力.pdf | script | text | listening, skipped |
| 2006/2006年真题加答案/2006年日语能力考试3级真题-文字词汇.pdf | paper | text | read fully (some 表記 choices lost: identical strings) |
| 2006/2006年真题加答案/2006年日语能力考试3级真题-读解文法.pdf | paper | text | read fully (問題Ⅵ questions missing) |
| 2006/2006年真题加答案/听力答案.jpg | answer key (聴解) | scan | read fully |
| 2006/2006年真题加答案/答案.jpg | answer key (文字・語彙 + 読解・文法) | scan | read fully |
| 2007/2007-3.mp3 | listening | audio | listening, skipped |
| 2007/2007年真题加答案/2007年日语能力考试3级真题.pdf | paper (all 3 papers + blank answer sheets) | text (22 pp.) | read fully; 聴解 section skipped |
| 2007/2007年真题加答案/2007能力考3级答案.pdf | answer key (all 3 papers) | scan (2 pp.) | read fully |
| 2007/听力原文以及答案.pdf | script | text | listening, skipped |
| 2008/2008-3.mp3 | listening | audio | listening, skipped |
| 2008/2008年日语三级听力原文.pdf | script | text | listening, skipped |
| 2008/2008年真题加答案/2008n3真题.pdf | paper (all 3 papers) | text (21 pp.) | read fully; 聴解 section skipped |
| 2008/2008年真题加答案/真题答案3.pdf | answer key (all 3 papers) | text | read fully |
| 2009/2009-12-3级听力.mp3 | listening | audio | listening, skipped |
| 2009/2009年听力原文.pdf | script | text | listening, skipped |
| 2009/真题及答案/2009年N3真题及答案.pdf | paper + key + Chinese item analysis + 聴解 script | text (36 pp.) | read fully; 聴解 parts skipped |

---

## 2. Which old level these papers are

These papers are the **old 3級**. Old 3級 is close to today's **N4**, not N3.

Evidence from the files:

1. Every paper title says 3級: 「1992年日语能力考试3级真题」 … 「2009年日语能力测试3级真题」, and the 2007 booklet cover says 「2007 3級」.
2. The official keys (1992–2005 scans) have the heading 「3級 正解」 or 「3級 正解と配点」.
3. The format matches old 3級: 文字・語彙 100点 35分; 聴解 100点 35分 (25分 from 2005); 読解・文法 200点 70分. Total 400 points.
4. The content is N4-level: kanji such as 魚, 料理, 世界, 旅行; grammar such as ～ために, ～はず, ～てしまう, ～そうだ (hearsay), passive and causative forms, お～になる / お～する.
5. The 2009 file name says "N3", but its first line says 「2009 年日语能力测试 3 级真题」. The uploader added the "N3" label. The 2009 paper has the same old 3級 structure as 2008.
6. The 2008 file name `2008n3真题.pdf` has the same uploader label. Its header says 「2008 年日本語能力試験 3 級」.

Consequence: use these papers as extra pattern evidence for **N4**. Do not use them as N3 evidence.

---

## 3. Per-paper structure and item counts

### 3.1 文字・語彙 paper (100点, 35分)

Each type has 4 choices numbered 1–4 and exactly one correct choice, in every year.

| Year | 問題Ⅰ 漢字読み | 問題Ⅱ 表記 | 問題Ⅲ 文脈 | 問題Ⅳ 言い換え | 問題Ⅴ 用法 | Total |
|---|---|---|---|---|---|---|
| 1992 | 20 (4 stems) | 15 (4 stems) | 10 | 10 | — | 55 |
| 1993 | 20 (6) | 15 (5) | 10 | 10 | — | 55 |
| 1994 | 20 (6) | 15 (5) | 10 | 10 | — | 55 |
| 1995 | 20 (7) | 15 (5) | 10 | 10 | — | 55 |
| 1996 | 20 (6) | 15 (6) | 10 | 10 | — | 55 |
| 1997 | 20 (8) | 15 (6) | 10 | 10 | — | 55 |
| 1998 | 20 (7) | 15 (5) | 10 | 10 | — | 55 |
| 1999 | 20 (7) | 15 (5) | 10 | 10 | — | 55 |
| 2000 | 20 (6) | 15 (5) | 10 | 5 | 5 | 55 |
| 2001 | 20 (6) | 15 (6) | 10 | 5 | 5 | 55 |
| 2002 | 20 (6) | 15 (5) | 10 | 5 | 5 | 55 |
| 2003 | 20 (6) | 15 (5) | 10 | 5 | 5 | 55 |
| 2004 | 20 (9) | 15 (6) | 10 | 5 | 5 | 55 |
| 2005 | 20 (8) | 15 (7) | 10 | 5 | 5 | 55 |
| 2006 | 20 (9) | 15 (5) | 10 | 5 | 5 | 55 |
| 2007 | 20 (9) | 15 (6) | 10 | 5 | 5 | 55 |
| 2008 | 20 (10) | 15 (7) | 10 | 5 | 5 | 55 |
| 2009 | 20 (10) | 15 (7) | 10 | 5 | 5 | 55 |

"Stems" = the number of 問 sentences. In 問題Ⅰ and Ⅱ, one sentence carries 2–6 underlined words, and each underlined word is one item.

Scoring (official keys): 問題Ⅰ・Ⅱ 1点 each; 問題Ⅲ–Ⅴ 2点 each; raw 75 → ×100/75.

Change in 2000: 問題Ⅳ dropped from 10 to 5 items, and 問題Ⅴ 用法 (5 items) was added.

### 3.2 読解・文法 paper (200点, 70分)

| Year | Ⅰ 助詞 | Ⅱ 活用形 | Ⅲ 機能語・敬語 | Ⅳ | Ⅴ | Ⅵ | Total |
|---|---|---|---|---|---|---|---|
| 1992 | 15 | 15 | 11 | reading: 4 texts, 7 Q (3 of them blanks in a letter) | — | — | 48 |
| 1993 | 14 | 14 | 9 | dialogue blank, 4 | 4 short texts × 1 Q | passage cloze (ア)–(エ), 4 | 49 |
| 1994 | 15 | 15 | 8 | dialogue blank, 4 | 4 short texts × 1 Q | passage cloze, 4 | 50 |
| 1995 | 15 | 15 | 8 | dialogue blank, 4 | 4 short texts × 1 Q | passage cloze, 4 | 50 |
| 1996 | 15 | 15 | 8 | dialogue blank, 4 | 4 short texts × 1 Q | passage cloze, 4 | 50 |
| 1997 | 15 | 15 | 8 | dialogue blank, 5 | diary cloze (ア)–(エ), 4 | 1 passage, 3 Q | 50 |
| 1998 | 15 | 15 | 8 | dialogue blank, 5 | dialogue cloze, 4 | 1 passage, 3 Q | 50 |
| 1999 | 15 | 15 | 8 | dialogue blank, 5 | dialogue cloze, 4 | 1 passage, 3 Q | 50 |
| 2000 | 15 | 15 | 8 | dialogue blank, 5 | dialogue cloze (ア)–(ウ), 3 | 1 passage, 4 Q | 50 |
| 2001 | 15 | 15 | 8 | dialogue blank, 5 (one with 2 blanks) | dialogue cloze, 4 | 1 passage, 3 Q | 50 |
| 2002 | 15 | 15 | 8 | dialogue blank, 5 | dialogue cloze, 4 | 1 passage, 3 Q | 50 |
| 2003 | 15 | 15 | 8 | dialogue blank, 5 | dialogue with ①②③ blanks + 1 content Q = 4 | 1 passage, 3 Q | 50 |
| 2004 | 15 | 15 | 8 | 5 | dialogue, 2 blanks + 2 content Q = 4 | letter, 3 Q | 50 |
| 2005 | 15 | 15 | 8 | 5 | dialogue, 4 blanks = 4 | 1 passage, Q missing in transcript | 50 (key: 47 shown) |
| 2006 | 15 | 15 | 8 | 5 | dialogue, 3 blanks + 1 Q = 4 | 1 essay, 3 Q (key) | 50 |
| 2007 | 15 | 15 | 8 | 5 | dialogue, 3 blanks + 1 picture Q = 4 | 1 passage, 3 Q | 50 |
| 2008 | 15 | 15 | 8 | 5 | dialogue, 3 blanks + 1 Q = 4 | **notice with rules (info search), 3 Q** | 50 |
| 2009 | 15 | 15 | 8 | 5 | dialogue, 2 blanks + 2 Q = 4 | e-mail, 3 Q (one Q is a blank in the text) | 50 |

Scoring (official keys 1994–2005): 問題Ⅰ–Ⅲ 2点; 問題Ⅳ 3点; 問題Ⅴ・Ⅵ 4点. Raw 119 or 120 → ×200.

Numbering: until about 2002, each 問題 restarts at (1). From 2003/2004, items run 1–55 (文字・語彙) and 1–50 (読解・文法), as in the official keys.

### 3.3 聴解 (not analysed)

From the keys only: 問題Ⅰ (picture items) 10–14, 問題Ⅱ (no pictures) 9–17. 1992–1994 have 3 listening sections. 100点; 35分, then 25分 from 2005.

---

## 4. Mapping: old item type → closest current type

| Old 3級 item type | Closest current type | Match quality | Notes |
|---|---|---|---|
| 文字・語彙 問題Ⅰ 漢字読み | N4 もんだい1 漢字読み | Strong | Old: 20 items in 4–10 sentences, several underlines per sentence. N4: 9 items, 1 underline per sentence. The choice shapes are the same. |
| 問題Ⅱ 表記 (kana → kanji) | N4 もんだい2 表記 | Strong, with one exception | Old distractors often use **non-existent kanji shapes**. The transcribers wrote them as ＊ or described them in Chinese (for example 「風中正字」). Do not copy this; keep the current rule "real kanji only". |
| 問題Ⅲ 文脈 (fill the blank) | N4 もんだい3 文脈規定 | Strong | Stems are mostly in kana. Includes greetings and set phrases (おだいじに, おかげさまで, けっこうです), counters (二けん / 二さつ / 二ほん / 二かい) and katakana loanword sets. 2009 item 37 has a suffix blank (日本＿ → せい), so 語形成-like items also occur at this level. |
| 問題Ⅳ 言い換え (whole sentence underlined, 4 paraphrase sentences) | N4 もんだい4 言い換え類義 | Very strong | The old format is the same as the current N4 full-sentence format. 18 years of examples. |
| 問題Ⅴ 用法 (2000–2009) | N4 もんだい5 用法 | Strong | Old targets also include greeting phrases (かしこまりました, おかげさまで, かまいません), keigo verbs (いたす, さしあげる, いただく), a conjunction (すると) and one particle-only item (ゆっくり と/に/を/で). Current N4 targets are mostly content words. |
| 読解・文法 問題Ⅰ 助詞 | N4 もんだい1 文法形式の判断 (particle items) | Strong | 14–15 items per year; the largest pool of particle evidence. |
| 問題Ⅱ 活用形 (choose the right form of one word) | N4 もんだい1 文法形式の判断 | Strong | Usually 4 forms of the same verb or adjective. |
| 問題Ⅲ 機能語・敬語 (はず, つもり, ところ, こと, の, ため, お～になる …) | N4 もんだい1 文法形式の判断 | Strong | — |
| 問題Ⅳ 会話 blank (A「…」B「＿」) | N4 もんだい1 文法形式の判断 (dialogue stems) | Medium | Many items test the right response (それはいけませんね, おかげさまで). Current tests put many of these into 聴解 発話表現/即時応答. For a text-only app, keep them as dialogue-stem grammar items. |
| 問題Ⅴ dialogue / diary cloze (ア)–(エ) (1997–2002); 問題Ⅵ passage cloze (1993–1996) | N4 もんだい3 文章の文法 | Medium–strong | Same idea: blanks that need the context outside the sentence (conjunctions, それ/あれ reference, giving/receiving, keigo). Old blanks are often whole clauses, not only words. |
| 問題Ⅴ dialogue with ①②③ blanks + content question (2003–2009) | N4 もんだい3 文章の文法 + 内容理解 mixed | Medium | No current type mixes cloze and comprehension in one set. Split them when we reuse the pattern. |
| 1992 問題Ⅳ / 1993–1996 問題Ⅴ: short texts × 1 Q (~80–200 chars) | N4 もんだい4 内容理解（短文） | Strong | Memo, letter, school notice, diary. |
| 問題Ⅵ: one passage × 3–4 Q (1997–2009) | N4 もんだい5 内容理解（中文） | Strong | ~400–600 chars; diary, letter, e-mail, essay. The last question often asks about the whole text. |
| 2008 問題Ⅵ: notice with rules for 3 meeting rooms, 3 Q | N4 もんだい6 情報検索 | Medium | The only pre-2010 information-retrieval item in this set. The questions combine conditions (date, number of people, way to book). |
| 2007 問題Ⅴ Q47: picture choices (where to put clocks) | no current text equivalent | — | Picture choices in a reading paper. Skip for the app. |
| 文の組み立て (★) | **no old equivalent** | — | 0 of 18 years. |

---

## 5. Distractor patterns observed

Counts marked "approx." come from a script heuristic over all 18 文字・語彙 transcripts or from my own reading. They are not exact.

### 5.1 漢字読み (277 items checked by script)

1. **Phonetic variants of one word** (all 4 choices start with the same sound, ignoring dakuten): approx. 96 (35%). The features are the same as in the rules file: long vowel (きょう/きょ), dakuten (てん/でん), small っ (しゅっぱつ/しゅぱつ), yōon (りょ/りよ). Invented example: 電話 → でんわ / てんわ / でんは / てんは.
2. **Four different real words** (same category, or same okurigana): approx. 106 (38%). Invented examples: 雪 → あめ / ゆき / くも / かぜ. 書いて → かいて / ひいて / おいて / きいて. 安い → やすい / たかい / ひろい / おおい.
3. **Mixed sets**: approx. 75 (27%). Usually 2 phonetic variants plus 2 other words.
4. **On/kun 2×2 grid** for two-kanji words with one kun and one on reading. Seen for 品物, 建物, 台所, 夕飯, 出口 and others (approx. 10 items). Invented example: 手紙 → てがみ / しゅがみ / てし / しゅし.
5. **Same-type word, not a reading of the kanji**: 親切 → しんせつ / ていねい / ねっしん / ゆうめい (all na-adjectives). 気分 → きぶん / きもち. Seen ≥ 4 times.
6. **Another real reading of the same kanji**: 方 → ほう / かた (2009, あの方 = かた). This breaks the rules-file assumption "distractors are never a correct reading of the same word in another context".
7. **Non-word kana strings** are normal distractors (for example a stem with いそいで has はやいで as a choice).

### 5.2 表記 (approx. 270 items)

1. **Look-alike kanji with a shared component**: the most common pattern. Invented example: 持って → 持って / 待って / 特って / 侍って (this exact set appears in 3 papers). Others seen: 駅/駐/駆/駒, 貸/貨/資/質, 買/貫/員.
2. **2×2 grid of two kanji**: 映画 / 映図 / 影画 / 影図 type. Seen in most years.
3. **Same-category kanji**: seasons (春夏秋冬, ≥ 6 papers), family (兄弟姉妹, ≥ 5), colors (白赤青黄, ≥ 4), 市町村都.
4. **Okurigana errors in a 2×2 grid** (not in the current rules file): 考えた / 考がえた / 孝えた / 孝がえた; 集まって / 集つまって; 帰って / 帰えって. Seen 1998, 2001, 2003, 2007.
5. **Non-existent kanji shapes**: used often from 1993 to 2006. The transcribers marked them with ＊ (2002) or wrote a description (2000). **Do not use this in our app.**

### 5.3 文脈 (180 items)

- Same part of speech, same form; only one fits the collocation (rule confirmed).
- **お～ noun set**: おみまい / おいわい / おまつり / おみやげ / おれい. Seen in 1993, 1995, 1997, 2003, 2007 (5 papers).
- Adverb sets: そろそろ / だんだん / ときどき / とうとう / やっと / なかなか. Seen in ≥ 8 papers.
- Greeting reply in a dialogue stem: ざんねんですね / おめでとうございます / しんぱいですね. Seen in ≥ 6 papers.
- Katakana loanword sets (4 loanwords). Seen in ≥ 10 papers.
- Counters (けん / さつ / ほん / かい / だい). Seen 1992, 1993, 2001.

### 5.4 言い換え (130 items)

All items: 4 full sentences; usually only one word differs between them.

- **Place definition**: 「ここは X です」 → 「ここは ～する ところです」 (airport, port, museum, parking lot). Seen 1992, 1993, 1994, 1998, 1999.
- **Greeting → situation or quote**: "I said おだいじに" → "the person is sick"; "I apologized" → 「ごめんなさい」と言いました. Seen 1993, 1994, 2005, 2007, 2008.
- **Actor or direction swap**: "a call came from a friend" → who called whom; ～のかわりに → who went. Seen 1995, 1997, 2002, 2009. The two wrong sentences often reverse the roles.
- **Quantity / frequency words**: たまに, いがい, いじょう, ほとんど, ひとつも…ない. Seen 1993, 1996, 1997, 1999, 2000.
- **Opposite as one distractor**: すいている ↔ こんでいる; かんたん ↔ むずかしい. Seen in most years.

### 5.5 用法 (50 items, 2000–2009)

- Target word put where a near-synonym belongs (rule confirmed): せんたく used for teeth or a room (needs みがく / そうじ).
- **Wrong word class**: a na-adjective used as a する-verb (invented shape: しずかする). Seen 2002 (2 items).
- **Greeting in the wrong situation**: かしこまりました as an answer to a question about facts; おかげさまで after an apology. Seen 2001, 2004, 2006.
- Keigo direction: さしあげる to a wife, to a bird, to flowers (2006); いただく from a child (2003).

### 5.6 Grammar (読解・文法 問題Ⅰ–Ⅳ)

- 助詞: 4 particles. Recurring targets across papers:
  - まで / までに / までは / までも family: 7 papers (1993, 1994, 1996, 1999, 2002, 2007, 2009).
  - embedded question ～か (どうか): ≥ 8 papers.
  - 音・におい・味 が します: ≥ 7 papers.
  - ほど in a negative comparison (X は Y ほど ～ない): ≥ 6 papers.
  - ばかり / しか / だけ / でも sets: ≥ 10 papers.
- 活用形: 4 forms of one word: plain / masu-stem / te / ta / volitional. Invented example: 雨が（ ）らしい → ふる / ふり / ふって / ふろう. Na-adjective set: しずか / しずかな / しずかで / しずかだ. Seen in every year.
- Voice set: passive / causative / causative-passive / a non-form. Invented example: わらわれた / わらわせた / わらわされた / わらわられた. Seen ≥ 8 papers. One distractor is often a malformed form.
- Giving and receiving: くれた / もらった / あげた / やった. Seen in ≥ 12 papers (問題Ⅲ or Ⅳ).
- Keigo: お～になる / お～する / いたす / いらっしゃる; one correct direction. Seen in every year from 1994.
- Dialogue answer sets with はい/いいえ × form (2×2 grid): invented shape: はい、いいです / はい、いけません / いいえ、いいです / いいえ、いけません. Seen 1996, 1998, 1999.

### 5.7 Reading

- Words from the text in a wrong relation (rule confirmed).
- **Giving/receiving swap**: "a friend gave me the dog" → distractors "a friend received", "I gave the friend". 2000.
- **Order or time swap**: before / after / not on a rainy day. 1996, 2003.
- **True detail that does not answer the question** (rule confirmed): 2001, 2009.
- Information-retrieval item (2008): each wrong choice breaks one condition (wrong booking date or wrong room size). This matches rule 3.6 of the rules file.

---

## 6. Points in the rules file that this evidence confirms or changes

Rules file: `docs/research/jlpt-question-rules.md`.

Confirmed:

1. §7 "Levels were 1級–4級; N3 did not exist." Confirmed. These N3-folder papers are old 3級 (≈ N4).
2. §7 "文字・語彙 was a separate paper." Confirmed for 3級: three papers, 文字・語彙 (100点, 35分), 聴解 (100点), 読解・文法 (200点, 70分).
3. §7 "No ★ 文の組み立て, no 統合理解, no 主張理解." Confirmed. 0 of 18 years.
4. "Every item has exactly 4 choices numbered 1–4, one correct." Confirmed for every item in 18 years.
5. §1.5 "N4–N5: the whole sentence is underlined; 4 full sentences that differ in one word." Strongly confirmed (130 old items).
6. §1.1 distractor rules 1 (2×2 phonetic grid), 2 (same okurigana) and 3 (same category). Confirmed, with approximate shares in §5.1.
7. §1.2 rules 1–3 and 5 (look-alike kanji, 2×2 grid, same-category kanji). Confirmed.
8. §1.6 rule 4 (N4 "wrong situation"). Confirmed.
9. §2.1 rule 1 (particle sets at N4) and rule 3 (2×2 grid on verb endings). Confirmed.

Changed or added:

1. §7 "No 情報検索 before 2010": **change**. 2008 3級 問題Ⅵ is an information-retrieval item: a notice with rules for 3 meeting rooms and 3 condition-based questions.
2. §7 "2級 items up to about 65": for 3級 the counts are exact. 文字・語彙 55 items (20 / 15 / 10 / 10, or 20 / 15 / 10 / 5 / 5 from 2000). 読解・文法 48–50 items. The groups are not "groups of 5".
3. §1.1 "Distractors must not be a correct reading of the same word in another context (inferred)": **weaken**. 2009 uses 方 → ほう / かた. For our generator, keep the rule as a safety rule, but note that the real test breaks it.
4. §1.2 "Distractor kanji must be real kanji": the old test did **not** follow this. It often used invented kanji shapes. Keep the rule for our app (invented shapes cannot be typed or shown reliably), and mark it as our choice, not a test fact.
5. §1.2: **add** an okurigana-error pattern (考えた / 考がえた) as a 2×2 feature.
6. §1.4: **add** お～ noun sets and greeting-reply items for N4 文脈規定. **Add** suffix items: the old 3級 had one (日本＿ → せい, 2009), so affix items are not only N2/N3.
7. §1.6: **add** greeting phrases and keigo verbs as valid N4 用法 targets (old evidence; check against post-2010 N4 papers before use).
8. §1.1 "same mora length ±1": mostly true, but word-set items break it (for example a 2-mora answer with a 5-mora distractor). Treat it as a guideline.
9. §6 counts: pre-2010 3級 had much larger 漢字読み (20) and 表記 (15) sections than N4 (9 and 6). Do not use the old counts for a "real test" mode.

---

## 7. Format differences (old 3級 vs current N4)

- Section labels use Roman numerals 問題Ⅰ–Ⅵ; current N4 uses もんだい1–6.
- 漢字読み and 表記 group several underlined words in one sentence (問1 … 問10). Current: one underline per sentence.
- Header wording changed in 2009: 「ひらがなで どう 書きますか」 replaced 「どう よみますか」.
- Grammar-paper stems use spaces between phrases (分かち書き); vocabulary stems in 問題Ⅲ–Ⅴ are mostly kana.
- 文法 and 読解 were in one paper with the 文法 part first and larger (38 grammar items + 5 dialogue items vs. 7–10 reading questions).
- Cloze in old papers often blanks whole clauses (「すこし 高くても かまいませんか」 as a choice). Current 文章の文法 blanks are usually shorter.
- Raw points were weighted per 問題 and scaled (75 → 100, 119/120 → 200). Current tests use scaled scores per section.
