# Coverage of the JLPT example-test reports

Source folder: `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests`.

This file checks how much of the source folder the 10 reports in this directory read. It also lists files that no report read, and real content gaps.

Counting method:

- Counts come from the ledger table of each report. Where a ledger row covers a range of files (for example `N4Q1–Q4.mp3`), each file counts once.
- "Read fully" means every test page was read. It includes answer keys, answer sheets and the 34 N2 ad pages (read as text, no content).
- "Read partly" gives the reason: **non-test** (only covers, explanations, listening pages or analysis pages were not read) or **gap** (test content was not read or is missing in the source).
- "Listening / skipped" means listening audio, listening scripts, listening booklets and listening analyses. The task skipped their content. For N4 it also holds 3 answer sheets and an answer-only `.doc` (opened, no test content).
- Some reports count listening scripts as "read fully". This table moves them to "Listening / skipped".

## 1. Per-report table

| Report | Files in scope | Read fully | Read partly (why) | Listening / skipped | Other (opened only) | Unreadable |
|---|---|---|---|---|---|---|
| `n1-papers.md` | 305 | 96 | 6 — non-test 5: the 1995–2009 book (Chinese explanations not studied), `2010年12月真题解析.doc` (structure only), 3 files with a listening part skipped. Gap 1: `1999年…真题及答案.doc` (about 30% garbled). | 203 (144 audio, 59 scripts and listening docs) | 0 | 0 |
| `n1-workbooks.md` | 24 | 10 | 0 | 14 (10 mp3, 2 listening booklets, 2 scripts) | 0 | 0 |
| `n2-papers.md` | 173 | 108 (74 test, key and note files + 34 ad pages) | 5 — gap 5: `2010.12/…N2真题答案.doc` (answer table is images that did not extract); the 4 `2021.7/答案解析*.jpg` (reading answers not found). | 60 (41 mp3, 19 scripts) | 0 | 0 |
| `n2-workbooks.md` | 22 | 9 | 0 | 13 (9 mp3, 2 listening booklets, 2 scripts) | 0 | 0 |
| `n3-papers.md` | 73 | 28 | 21 — non-test 17: 16 answer files (key page read; Chinese 详解 pages not read), the 2021.7 paper (listening pages not viewed). Partly read analyses 4: `2020/N3 2020.12 答案+解析+听力原文.pdf` (some slices) and 3 `2021.7/答案解析*.jpg` (first slices). | 24 (21 mp3, 3 scripts) | 0 | 0 |
| `n3-pre2010-papers.md` | 99 | 64 | 0 | 35 (17 mp3, 18 scripts) | 0 | 0 |
| `n3-workbooks.md` | 25 | 11 | 0 | 14 (10 mp3, 2 listening booklets, 2 scripts) | 0 | 0 |
| `n4.md` | 80 | 25 | 5 — non-test 5: the 2012, 2013.7, 2013.12, 2014.7 and 2018 reprints (covers, listening, Chinese analysis or script pages not viewed; all test pages read). | 50 (46 listening files and scripts; 3 answer sheets; 1 answer-only `.doc`) | 0 | 0 |
| `n5.md` | 41 | 18 | 0 | 22 (16 mp3, 3 scripts, 3 listening booklets) | 1 (`N5 Vol.1\Answer\N5sheet.pdf`, a twin of a read file) | 0 |
| **Subtotal (level reports)** | **842** | **369** | **37** | **435** | **1** | **0** |
| `zip.md` | 729 (3 archives) | 34 (ad pages) | 0 | 252 audio | 443 (opened, type checked; all are byte-identical duplicates of files in `N1`–`N5`) | 0 |

Notes:

- The 9 level reports do not overlap. Together they cover 842 of the 845 files outside `Zip`. Section 2 lists the other 3.
- `n3-workbooks.md` counts its 15 PDFs as "read fully". This table moves its 2 listening booklets and 2 scripts to "Listening / skipped".
- `n5.md` reads 18 files fully, but several are MD5 twins. The 4 N5 question sets were each read in full at least once.
- `zip.md` did not re-read the archive files. Each archive file has the same CRC32 as a folder file that a level report read.

## 2. Cross-check: files missing from all ledgers

Method: a script listed every file under `Example Tests` (recursively, without `Zip`): **845 files**. For each file, it searched the 9 level-report ledgers for the file name or its last 2 path parts. The script reported 34 misses. Manual review of the 34:

- 31 are covered by ledger rows that use a range or an ellipsis (`N2Q1.mp3 … N2Q5.mp3`, `N4Q1–Q4.mp3`, `2007N4-1.png … 2007N4-8.png`, `2000年…4级真题+答案+听力原文.pdf`, and similar).
- `N4\N4-2017年7月\2017.pdf` is covered by `n4.md` row 46. That row has a path typo: it says `N4-2017年7月7.pdf`. The row describes this file (OB1 merged booklets, 45 pages). `zip.md` confirms that this is the only folder file not in the archives.

**3 files are missing from all level-report ledgers:**

| File | In `zip.md`? | Why it was missed | Content |
|---|---|---|---|
| `N3\1991\1991年日语能力考试3级.doc` | Yes, "opened (type checked)" only | `n3-pre2010-papers.md` marked the folder `1991` as out of scope. `n3-papers.md` covers 2010 and later. | Old 3級 paper, 1991 (≈ N4 level). Not read by any report. |
| `N3\1991\1991.mp3` | Yes, audio skipped | Same reason. | Listening audio. Out of scope anyway. |
| `N3\关于N3考试的相关注意事项.jpg` | Yes, "opened (type checked)" only | It sits in the `N3` root, outside every report's folder list. | Chinese notes on N3 exam rules and scoring (per `zip.md`). Not read. |

Action: one later read of the 1991 3級 `.doc` and the N3 notes image closes the coverage. The 1991 paper adds old 3級 evidence only. It cannot change the current-layout rules.

## 3. Real content gaps

These are test pages that no report read, or test content that the source itself lacks. Non-test pages (covers, Chinese explanations, listening) are not listed.

### 3.1 Missing or damaged in the source

| Level | Source file | Gap |
|---|---|---|
| N5 | `N5\N5-2012年12月-真题+解析+听力原文-高清打印版..pdf` | The source lacks printed page 第6页: 文法 もんだい3 choices for items 24–26 and all of 読解 もんだい4. Only the answer key and the analysis topics exist for もんだい4. Page 第14页 (vocabulary analysis) is also missing. |
| N5 | `N5\N5-2010-2011年-…pdf` | The source lacks 第10页 (listening pictures) and 第18页 (part of the grammar analysis). Non-test or listening; the items are the same as OB1, which was read in full. |
| N4 | `N4\N4-1991-2009年\…1991～1999年试题集4级.pdf` | Damaged scan pages: PDF p. 272 (1997 読解・文法 問題Ⅵ) is cut after the first line; PDF p. 285 (1998 文字・語彙 問題Ⅲ) is cut after item (5). The keys give the counts of the lost items (Ⅵ: 3; Ⅲ: 10, items 6–7 lost). |
| N4 | `…\2008\2008年日语四级JLPT4级真题试卷.doc` | The pictures of 問題Ⅵ are web links, not in the file. |
| N4 | `…\2001\2001年…4级真题+答案+听力原文.pdf` | The text layer repeats 問題Ⅳ inside 問題Ⅴ (extraction defect). |
| N2 | `N2\2010.12\2010年12月 N2真题答案.doc` | The answer table is embedded images that did not extract. The paper text alone confirms the 75-item layout. |
| N2 | `N2\2021.7\答案解析1–4.jpg` | Reading answers were not found in the 4 images. Items 1–52 are covered. |
| N2 | `N2\2020\2020年12月N2真题+答案.pdf` | Recalled paper. The source marks 問題9 and 問題14 as 暫缺 (missing). |
| N2 | `N2\2008年\2008答案.png` | Some answer cells (21–26, 問題III) are blank. |
| N2 | `N2\2003年\…2級真题及答案.pdf` | Page 5 is blank. |
| N2 | `JLPT Workbook\N2 Vol.1\` | No vocabulary booklet. 問題1–6 (book pages 1–10) are not in the folder. Only the answer key and the sheet give the Vol.1 vocabulary counts. |
| N1 | `N1\1999年\1999年日语能力考试1级真题及答案.doc` | Legacy WPS file. About 30% of the text is garbled. |
| N1 | `N1\1995年`–`1998年` `.doc` files | Only 文字・語彙 and its key. The 1995–2009 book holds the full papers (21 old reading passages found by OCR). |
| N1 | `N1\2020.12`, `N1\2018\2018.12` | Recalled papers by one school. Header wording is weak. 2018.7 問題12/13 split is inferred from the standard layout. |
| N1 | — | No July 2020 paper. The test did not take place. |
| N3 | `N3\2019.12\2019年12月N3真题 (2).pdf` | Recalled. Only 7 of 13 文法 問題1 items. No 情報検索 text (counts from the key only). |
| N3 | `N3\2020\2020年12月日本語能力試験N3真题.pdf` | Recalled, partial: only 文字・語彙 1–31 and 文法 1–18. The other 2020 file is complete. |
| N3 (old 3級) | `N3\1996` 文字・語彙 | The transcript has 13 of 15 表記 items. |
| N3 (old 3級) | `N3\2004` 読解・文法 | 問題Ⅵ lacks one paragraph. A separate `.jpg` in the folder supplies it. |
| N3 (old 3級) | `N3\2005`, `N3\2006` 読解・文法 | 問題Ⅵ questions are missing in the transcript. |
| N3 (old 3級) | `N3\2006` 文字・語彙 | Some 表記 choices are lost (identical strings). |
| N3 (old 3級) | `N3\1995` 文字・語彙 | The 問題Ⅱ header is missing in the transcript. |
| N3 (old 3級) | `N3\2003` | No 読解・文法 answer key in the folder. |

### 3.2 Not read by any report

| File | Gap |
|---|---|
| `N3\1991\1991年日语能力考试3级.doc` | Old 3級 paper. Not read (see section 2). |
| `N3\关于N3考试的相关注意事项.jpg` | N3 exam notes. Not read (see section 2). |
| `N1\1995-2009.12日本语能力测试真题详解N1.pdf` | All 640 pages went through OCR. Contents, headers and keys were checked. The full 1995–1998 読解・文法 papers in the book were not studied item by item. |
| N3 `N3-20xx-xx` answer files (16) | Only the key page was read. The Chinese 详解 pages are explanations, not test pages. Listed here because they are the main Chinese explanation model for N3 and stay unread. |

No test page of a post-2010 paper or of an official sample book is unread, except the N2 Vol.1 vocabulary booklet (not in the folder) and the N5 2012.12 page 第6页 (not in the source).

## 4. Files closed after the merge

The cross-check found 3 files in no level ledger. The main session read the 2 non-audio files in full.

| File | Kind | Status | Content |
|---|---|---|---|
| `N3\1991\1991年日语能力考试3级.doc` | old 3級 paper (≈N4) with answer key and listening script | read fully (text extracted from the .doc binary) | 文字・語彙 55 items: 漢字読み 20 (6 stems), 表記 15 (4 stems), 文脈 10, 言い換え (whole sentence) 10. 読解・文法 49 items: particles 15, verb forms 10, dialogue forms 5, 2 dialogue clozes 10 (giving/receiving, keigo direction, ～ておく, ～そう), 6 one-question short texts (memo board, notice, dialogues), 1 letter with 3 questions. Same structure and Distractor patterns as `n3-pre2010-papers.md` (1992–2009); no new pattern. |
| `N3\1991\1991.mp3` | listening audio | skipped (listening) | — |
| `N3\关于N3考试的相关注意事项.jpg` | Chinese exam-day notes for N3 | read fully (image) | N3 times: 言語知識（文字・語彙） 30 min, 言語知識（文法）・読解 70 min, 聴解 40 min (total 140). Lists the 5 vocabulary types, 3 grammar types and 4 reading types (短文, 中文, 長文 labelled 主张理解, 情報検索). Confirms the N3 times in the rules file. |

After this section, every file outside `Zip` is in a ledger.
