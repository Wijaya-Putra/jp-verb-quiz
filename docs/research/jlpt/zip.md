# JLPT example tests: the Zip folder

Scope: the 3 `.zip` files in `01. Studies\Japanese\JLPT\Example Tests\Zip`, and loose files directly in `Example Tests`.

## Summary

- The `Example Tests` folder has no loose files. It holds only the subfolders `JLPT Workbook`, `N1`–`N5` and `Zip`.
- The 3 archives are one Google Drive download, split into 3 parts. The parts are `-001` (2.08 GB), `-002` (2.10 GB) and `-003` (0.87 GB). The ledger calls them z1, z2 and z3.
- Together the archives hold 729 files and 2 empty folders. All files are under the root folder `JLPT N1-N5, Past papers/`.
- **Every file is a byte-for-byte duplicate of a file in the `N1`–`N5` folders.** The author compared each archive entry with the folder file at the same path. All 729 CRC32 values match (Cyclic Redundancy Check, a 32-bit checksum). The `N1`–`N5` folders are an extraction of these archives.
- One small difference: the archive name `N5/N5- audio for listening section/试题集(2010-2011)  N5.mp3` has 2 spaces before `N5`. The folder copy has 1 space. The bytes are the same.
- The folders hold 1 file that is not in the archives: `N4/N4-2017年7月/2017.pdf`. That file is in the N4 agent's scope.
- The archives contain no new paper. Sections 2–4 therefore report only what the brief comparison showed. The N1–N5 agents read the same bytes in full.

### File counts by kind

| Kind | Count | Status |
|---|---|---|
| PDF | 247 (4,767 pages) | All opened with MuPDF. Every page was parsed for a text layer. 93 have a real text layer, 142 are scans, 12 are mostly scans with a thin text layer. |
| Word `.doc` (legacy) | 107 | Opened; type checked. |
| Word `.docx` | 11 | Opened; type checked. |
| JPEG / PNG images | 57 / 9 | Opened; type checked. |
| Text `.txt` | 11 | Opened. 9 are in a Chinese code page (GBK), 1 is UTF-8, 2 have a code page that `file` does not detect. All are listening scripts. |
| Excel `.xlsx` | 1 | Opened. This is a score calculator (`N1能力考试计算方法.xlsx`). |
| HTML `.htm` | 34 | Read fully. All 34 are the same file (one MD5 hash). The file is an ad page from a Chinese download site. It redirects the browser after 10 s and loads an iframe from that site. It has no test content. Do not open these files in a browser. |
| Audio `.mp3` / `.m4a` | 218 / 34 | Skipped (audio). |
| **Total** | **729** | 0 unreadable. All are duplicates. |

Status in short: 729 duplicates, 252 audio files skipped, 34 ad pages read fully, 443 documents and images opened. No file in the archives was unreadable.

"Opened" means the author opened each extracted copy with a program. For a PDF, MuPDF counted the pages and parsed each page for a text layer. For other files, the `file` tool checked the format. The author did not read the full content of these files again, because the content is the same as the `N1`–`N5` folder copies. The brief task rule says: for duplicate papers, compare briefly instead of reading in full.

### What the archives contain (by level)

- **N1:** old 1級 papers for 1992–2009 (`.doc` papers and listening docs) and 1 scanned book for 1995–2009 (640 pages). It also holds 2010.7 to 2021.7 papers, analysis PDFs, answer JPEGs and listening scripts.
- **N2:** old 2級 papers for 1991–2009 (`.doc`/`.pdf` and answer images). It holds the scan series `N2-2011-07` to `N2-2019-12` (paper and answers). It also holds 2010.07, 2010.12, 2020.12 and 2021.7.
- **N3:** old 3級 papers for 1991–2009 (split into 文字語彙 / 読解文法 / 听力 PDFs). It holds 2010.7 and 2010.12. It holds the scan series `N3-2011-07` to `N3-2019-07`, and 2019.12, 2020.12 and 2021.7.
- **N4:** old 4級 papers for 1991–2009. It holds the 2010–2014 scans, 2017.7 (V/G/R/L split) and 2018.
- **N5:** the 2010–2011, 2012.12, 2013.7 and 2018 scans, and 2017.7 (V/G/R/L split).
- Notes in Chinese: `N2考试注意事项.jpg`, `N2考试得分算法.jpg` and `关于N3考试的相关注意事项.jpg` (exam rules and score method).

## 2. New papers

None. Every paper in the archives is also in `N1`–`N5` with the same bytes. For item counts per 問題, use the N1–N5 agents' files.

## 3. Brief comparison: question styles not in `jlpt-question-rules.md`

The author rendered 2 sample pages from the archive copies to confirm that they are readable. The pages were page 3 of the N1 2021.7 file and page 3 of the N2 2021.7 file. The pages show these styles:

1. **2×2 grid in N1–N2 言い換え類義, not only in N4–N5.** One N1 item underlines a verb about a delay of a schedule. The 4 choices cross 2 features: time or amount × more or less. Invented example: 予定がずれ込む → 早くなる / 遅くなる / 多くなる / 少なくなる. The rules file gives the 2×2 grid for 言い換え only at N4–N5.
2. **Shared frame in 言い換え類義.** All 4 choices use one grammar frame and change one noun. Invented example: 無口な人 → 話す量が少ない / 知識が少ない / 意見が少ない / 話題が少ない. The distractors pass a check on grammar and on the shape of the answer. They fail only on meaning.
3. **語形成 at N2 also tests prefixes 別・現 and suffix 状.** The 2021.7 N2 items put the blank before a noun (別会場, 現社長) or after a loanword (ボール状). The 3 distractors are single kanji that also form real words with other nouns (for example 直, 今, 近 before 社長). This matches rule 1.3 and adds more examples of prefixes.

## 4. Corrections and additions to `jlpt-question-rules.md`

1. **"Could not read" list: N2 2021.7 renders correctly.** The rules file says the pages of `N2\2021.7\2021年7月N2真题.pdf` render blank. MuPDF renders all 33 pages with readable text (a watermark is on the pages). The text layer is thin, so use page images, not text extraction.
2. **"Could not read" list: N1 2021.7 renders correctly.** `N1\2021.7\2021年7月N1真题(1).pdf` and the `_Password_Removed` copy are 34 pages each. MuPDF renders them clearly. Use page images.
3. **The N1 2021.7 file has a wrong page header.** Each page header says "2021年7月N2真题". The item layout is N1: 問題2 文脈規定 ends at item 13, and 問題3 言い換え starts at item 14, with no 語形成. Agents must identify the level from the layout, not from the header.
4. **Pre-2010 sources exist for N3 (3級) and N4 (4級).** The rules file says that pre-2010 papers exist and treats 3級 as missing ("N3 did not exist"). That is correct for the level name. But the `N3` folder holds old **3級** papers for 1991–2009, and the `N4` folder holds old **4級** papers. The old 3級 is roughly the new N4, and the old 4級 is roughly the new N5. The new N3 has no pre-2010 equivalent. Do not use these old papers as models for the post-2010 item counts.
5. **Safety note for later agents.** The 34 `.htm` files in the old N2 listening folders are ads that redirect to an outside site. Do not open them in a browser, and do not follow the links.
6. **The Zip folder adds no source.** Later research does not need to open the archives again. The `N1`–`N5` folders hold the same 729 files.

## 1. File ledger

Columns: archive (1 = `-001`, 2 = `-002`, 3 = `-003`) | inner path (after `JLPT N1-N5, Past papers/`) | kind | text or scan | status. Every "duplicate of" path is relative to `Example Tests\`. The CRC32 check confirmed each duplicate. The 2 empty folders `N3/2010.12/本年份真题似乎有点问题做题可以先略过/` (z1) and `N2/2001年/2001-2级听力/` (z1) are not listed as rows.

| Zip | Inner path | Kind | Text or scan | Status |
|---|---|---|---|---|
| 2 | N1/1992年/1992年N1 听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1992年/1992年N1 听力音频.mp3` |
| 2 | N1/1992年/1992年听力题目.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1992年/1992年听力题目.doc` |
| 2 | N1/1992年/1992年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/1992年/1992年日语一级听力原文及答案.txt` |
| 2 | N1/1992年/1992年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1992年/1992年日语能力考试1级真题及答案.doc` |
| 2 | N1/1993年/1993年N1 听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1993年/1993年N1 听力音频.mp3` |
| 2 | N1/1993年/1993年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1993年/1993年听力.doc` |
| 2 | N1/1993年/1993年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/1993年/1993年日语一级听力原文及答案.txt` |
| 2 | N1/1993年/1993年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1993年/1993年日语能力考试1级真题及答案.doc` |
| 2 | N1/1994年/1994-1级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1994年/1994-1级听力.mp3` |
| 2 | N1/1994年/1994年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1994年/1994年听力.doc` |
| 2 | N1/1994年/1994年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/1994年/1994年日语一级听力原文及答案.txt` |
| 2 | N1/1994年/1994日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1994年/1994日语能力考试1级真题及答案.doc` |
| 1 | N1/1995-2009.12日本语能力测试真题详解N1.pdf | PDF, 640 p. | scan | opened (all pages parsed); duplicate of `N1/1995-2009.12日本语能力测试真题详解N1.pdf` |
| 2 | N1/1995年/1995年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1995年/1995年1级真题.mp3` |
| 2 | N1/1995年/1995年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1995年/1995年听力.doc` |
| 1 | N1/1995年/1995年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/1995年/1995年日语一级听力原文及答案.txt` |
| 2 | N1/1995年/1995日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1995年/1995日语能力考试1级真题及答案.doc` |
| 2 | N1/1996年/1996年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1996年/1996年1级真题.mp3` |
| 2 | N1/1996年/1996年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1996年/1996年听力.doc` |
| 1 | N1/1996年/1996年日语一级听力原文及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/1996年/1996年日语一级听力原文及答案.docx` |
| 2 | N1/1996年/1996日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1996年/1996日语能力考试1级真题及答案.doc` |
| 3 | N1/1997年/1997年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1997年/1997年1级真题.mp3` |
| 2 | N1/1997年/1997年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1997年/1997年听力.doc` |
| 2 | N1/1997年/1997年日语一级听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1997年/1997年日语一级听力原文.doc` |
| 2 | N1/1997年/1997日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1997年/1997日语能力考试1级真题及答案.doc` |
| 2 | N1/1998年/1998年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1998年/1998年1级真题.mp3` |
| 2 | N1/1998年/1998年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1998年/1998年听力.doc` |
| 1 | N1/1998年/1998年日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1998年/1998年日语一级听力原文及答案.doc` |
| 2 | N1/1998年/1998日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1998年/1998日语能力考试1级真题及答案.doc` |
| 2 | N1/1999年/1999年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/1999年/1999年1级真题.mp3` |
| 2 | N1/1999年/1999年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1999年/1999年听力.doc` |
| 2 | N1/1999年/1999年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/1999年/1999年日语一级听力原文及答案.txt` |
| 2 | N1/1999年/1999年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/1999年/1999年日语能力考试1级真题及答案.doc` |
| 2 | N1/2000年/2000年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2000年/2000年1级真题.mp3` |
| 2 | N1/2000年/2000年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2000年/2000年听力.doc` |
| 2 | N1/2000年/2000年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/2000年/2000年日语一级听力原文及答案.txt` |
| 2 | N1/2000年/2000年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2000年/2000年日语能力考试1级真题及答案.doc` |
| 3 | N1/2001年/2001年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2001年/2001年1级真题.mp3` |
| 3 | N1/2001年/2001年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2001年/2001年听力.doc` |
| 3 | N1/2001年/2001年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/2001年/2001年日语一级听力原文及答案.txt` |
| 3 | N1/2001年/2001年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2001年/2001年日语能力考试1级真题及答案.doc` |
| 3 | N1/2002年/2002年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2002年/2002年1级真题.mp3` |
| 2 | N1/2002年/2002年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2002年/2002年听力.doc` |
| 2 | N1/2002年/2002年日语一级听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2002年/2002年日语一级听力原文.doc` |
| 2 | N1/2002年/2002年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2002年/2002年日语能力考试1级真题及答案.doc` |
| 3 | N1/2003年/2003年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2003年/2003年1级真题.mp3` |
| 2 | N1/2003年/2003年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2003年/2003年听力.doc` |
| 1 | N1/2003年/2003年日语一级听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2003年/2003年日语一级听力原文.doc` |
| 2 | N1/2003年/2003年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2003年/2003年日语能力考试1级真题及答案.doc` |
| 2 | N1/2004年/2004年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2004年/2004年1级真题.mp3` |
| 2 | N1/2004年/2004年听力题目.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2004年/2004年听力题目.doc` |
| 2 | N1/2004年/2004年日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/2004年/2004年日语一级听力原文及答案.txt` |
| 2 | N1/2004年/2004年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2004年/2004年日语能力考试1级真题及答案.doc` |
| 2 | N1/2005年/2005年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2005年/2005年1级真题.mp3` |
| 2 | N1/2005年/2005年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2005年/2005年听力.doc` |
| 1 | N1/2005年/2005年日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2005年/2005年日语一级听力原文及答案.doc` |
| 2 | N1/2005年/2005年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2005年/2005年日语能力考试1级真题及答案.doc` |
| 2 | N1/2006年/2006年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2006年/2006年1级真题.mp3` |
| 2 | N1/2006年/2006年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2006年/2006年听力.doc` |
| 2 | N1/2006年/2006年日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2006年/2006年日语一级听力原文及答案.doc` |
| 2 | N1/2006年/2006年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2006年/2006年日语能力考试1级真题及答案.doc` |
| 2 | N1/2007年/2007年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2007年/2007年1级真题.mp3` |
| 2 | N1/2007年/2007年听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2007年/2007年听力.doc` |
| 2 | N1/2007年/2007年日语一级听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2007年/2007年日语一级听力原文.doc` |
| 2 | N1/2007年/2007年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2007年/2007年日语能力考试1级真题及答案.doc` |
| 2 | N1/2008年/2008年1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2008年/2008年1级真题.mp3` |
| 2 | N1/2008年/2008年日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2008年/2008年日语一级听力原文及答案.doc` |
| 2 | N1/2008年/2008年日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2008年/2008年日语能力考试1级真题及答案.doc` |
| 3 | N1/2009年/2009年12月/2009年12月1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2009年/2009年12月/2009年12月1级真题.mp3` |
| 2 | N1/2009年/2009年12月/2009年12月日语一级听力原文及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2009年/2009年12月/2009年12月日语一级听力原文及答案.docx` |
| 2 | N1/2009年/2009年12月/2009年12月日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2009年/2009年12月/2009年12月日语能力考试1级真题及答案.doc` |
| 3 | N1/2009年/2009年7月/2009年7月1级真题.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2009年/2009年7月/2009年7月1级真题.mp3` |
| 2 | N1/2009年/2009年7月/2009年7月日日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2009年/2009年7月/2009年7月日日语能力考试1级真题及答案.doc` |
| 1 | N1/2009年/2009年7月/2009年7月日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2009年/2009年7月/2009年7月日语一级听力原文及答案.doc` |
| 2 | N1/2010年/2010年12月/2010.12.N1.docx | Word .docx | text | opened (type checked); duplicate of `N1/2010年/2010年12月/2010.12.N1.docx` |
| 3 | N1/2010年/2010年12月/2010年12月N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2010年/2010年12月/2010年12月N1.mp3` |
| 3 | N1/2010年/2010年12月/2010年12月N1听力解析.pdf | PDF, 21 p. | text | opened (all pages parsed); duplicate of `N1/2010年/2010年12月/2010年12月N1听力解析.pdf` |
| 2 | N1/2010年/2010年12月/2010年12月日语n1真题+答案+听力原文解析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2010年/2010年12月/2010年12月日语n1真题+答案+听力原文解析.doc` |
| 2 | N1/2010年/2010年12月/2010年12月日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2010年/2010年12月/2010年12月日语一级听力原文及答案.doc` |
| 3 | N1/2010年/2010年12月/2010年12月真题解析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2010年/2010年12月/2010年12月真题解析.doc` |
| 3 | N1/2010年/2010年7月/2010年7月 N1听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2010年/2010年7月/2010年7月 N1听力.mp3` |
| 1 | N1/2010年/2010年7月/2010年7月日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2010年/2010年7月/2010年7月日语一级听力原文及答案.doc` |
| 2 | N1/2010年/2010年7月/2010年7月日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2010年/2010年7月/2010年7月日语能力考试1级真题及答案.doc` |
| 2 | N1/2010年/2010年7月/2010年7月解析.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N1/2010年/2010年7月/2010年7月解析.pdf` |
| 3 | N1/2011年/2011年12月/2011年12月N1 听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2011年/2011年12月/2011年12月N1 听力音频.mp3` |
| 3 | N1/2011年/2011年12月/2011年12月N1听力解析.pdf | PDF, 26 p. | text | opened (all pages parsed); duplicate of `N1/2011年/2011年12月/2011年12月N1听力解析.pdf` |
| 2 | N1/2011年/2011年12月/2011年12月N1真题听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2011年/2011年12月/2011年12月N1真题听力原文.doc` |
| 3 | N1/2011年/2011年12月/2011年12月日语一级N1真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2011年/2011年12月/2011年12月日语一级N1真题及答案.doc` |
| 3 | N1/2011年/2011年12月/2011年12月解析.pdf | PDF, 11 p. | scan | opened (all pages parsed); duplicate of `N1/2011年/2011年12月/2011年12月解析.pdf` |
| 3 | N1/2011年/2011年7月/2011年7月N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2011年/2011年7月/2011年7月N1.mp3` |
| 2 | N1/2011年/2011年7月/2011年7月日语一级听力原文及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2011年/2011年7月/2011年7月日语一级听力原文及答案.docx` |
| 2 | N1/2011年/2011年7月/2011年7月日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2011年/2011年7月/2011年7月日语能力考试1级真题及答案.doc` |
| 3 | N1/2011年/2011年7月/2011年7月解析.pdf | PDF, 20 p. | scan | opened (all pages parsed); duplicate of `N1/2011年/2011年7月/2011年7月解析.pdf` |
| 3 | N1/2012年/2012年12月/2012年12月N1 听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2012年/2012年12月/2012年12月N1 听力音频.mp3` |
| 2 | N1/2012年/2012年12月/2012年12月N1真题解析+听力材料(完整版).pdf | PDF, 59 p. | text | opened (all pages parsed); duplicate of `N1/2012年/2012年12月/2012年12月N1真题解析+听力材料(完整版).pdf` |
| 2 | N1/2012年/2012年12月/2012年12月日语一级听力原文及答案解析.pdf | PDF, 15 p. | scan | opened (all pages parsed); duplicate of `N1/2012年/2012年12月/2012年12月日语一级听力原文及答案解析.pdf` |
| 2 | N1/2012年/2012年12月/2012年12月日语一级能力测试N1真题 答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2012年/2012年12月/2012年12月日语一级能力测试N1真题 答案.doc` |
| 3 | N1/2012年/2012年7月/2012年7月N1听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2012年/2012年7月/2012年7月N1听力音频.mp3` |
| 2 | N1/2012年/2012年7月/2012年7月N1真题解析1~45.pdf | PDF, 22 p. | scan | opened (all pages parsed); duplicate of `N1/2012年/2012年7月/2012年7月N1真题解析1~45.pdf` |
| 3 | N1/2012年/2012年7月/2012年7月N1真题阅读解析46~70.pdf | PDF, 12 p. | text | opened (all pages parsed); duplicate of `N1/2012年/2012年7月/2012年7月N1真题阅读解析46~70.pdf` |
| 3 | N1/2012年/2012年7月/2012年7月日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2012年/2012年7月/2012年7月日语一级听力原文及答案.doc` |
| 1 | N1/2012年/2012年7月/2012年7月日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2012年/2012年7月/2012年7月日语能力考试1级真题及答案.doc` |
| 3 | N1/2013年/2013年12月/2013年12月N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2013年/2013年12月/2013年12月N1.mp3` |
| 2 | N1/2013年/2013年12月/2013年12月日语一级听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2013年/2013年12月/2013年12月日语一级听力原文及答案.doc` |
| 3 | N1/2013年/2013年12月/2013年12月日语能力考试1级真题及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2013年/2013年12月/2013年12月日语能力考试1级真题及答案.docx` |
| 3 | N1/2013年/2013年12月/2013年12月日语能力考试N1真题及详细解析翻译.pdf | PDF, 59 p. | scan | opened (all pages parsed); duplicate of `N1/2013年/2013年12月/2013年12月日语能力考试N1真题及详细解析翻译.pdf` |
| 3 | N1/2013年/2013年7月/2013年7月N1 听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2013年/2013年7月/2013年7月N1 听力音频.mp3` |
| 2 | N1/2013年/2013年7月/2013年7月N1真题解析_听力原文.pdf | PDF, 23 p. | text | opened (all pages parsed); duplicate of `N1/2013年/2013年7月/2013年7月N1真题解析_听力原文.pdf` |
| 1 | N1/2013年/2013年7月/2013年7月日语一级听力原文及答案.txt | text | text | opened (type checked); duplicate of `N1/2013年/2013年7月/2013年7月日语一级听力原文及答案.txt` |
| 1 | N1/2013年/2013年7月/2013年7月日语能力考试1级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2013年/2013年7月/2013年7月日语能力考试1级真题及答案.doc` |
| 3 | N1/2014年/2014年12月/2014年12月N1能力考真题(2).docx | Word .docx | text | opened (type checked); duplicate of `N1/2014年/2014年12月/2014年12月N1能力考真题(2).docx` |
| 2 | N1/2014年/2014年12月/2014年12月N1解析-1.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年12月/2014年12月N1解析-1.pdf` |
| 2 | N1/2014年/2014年12月/2014年12月N1解析-2.pdf | PDF, 4 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年12月/2014年12月N1解析-2.pdf` |
| 2 | N1/2014年/2014年12月/2014年12月N1解析-3.pdf | PDF, 11 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年12月/2014年12月N1解析-3.pdf` |
| 2 | N1/2014年/2014年12月/2014年12月N1解析-4听力.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年12月/2014年12月N1解析-4听力.pdf` |
| 3 | N1/2014年/2014年12月/2014年12月日语N1听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2014年/2014年12月/2014年12月日语N1听力.mp3` |
| 3 | N1/2014年/2014年7月/2014年07月日语能力考N1真题听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2014年/2014年7月/2014年07月日语能力考N1真题听力.mp3` |
| 2 | N1/2014年/2014年7月/2014年07月日语能力考N1真题听力原文及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2014年/2014年7月/2014年07月日语能力考N1真题听力原文及答案.doc` |
| 2 | N1/2014年/2014年7月/2014年7月N1真题及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2014年/2014年7月/2014年7月N1真题及答案.docx` |
| 2 | N1/2014年/2014年7月/2014年7月N1解析-1.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年7月/2014年7月N1解析-1.pdf` |
| 2 | N1/2014年/2014年7月/2014年7月N1解析-2.pdf | PDF, 3 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年7月/2014年7月N1解析-2.pdf` |
| 2 | N1/2014年/2014年7月/2014年7月N1解析-3.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N1/2014年/2014年7月/2014年7月N1解析-3.pdf` |
| 2 | N1/2015.07/2015-7真题.pdf | PDF, 21 p. | text | opened (all pages parsed); duplicate of `N1/2015.07/2015-7真题.pdf` |
| 2 | N1/2015.07/2015-7答案.pdf | PDF, 2 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N1/2015.07/2015-7答案.pdf` |
| 2 | N1/2015.07/2015年7月.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2015.07/2015年7月.mp3` |
| 2 | N1/2015.07/2015年7月日语能力考试1级真题+听力原文及答案解析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2015.07/2015年7月日语能力考试1级真题+听力原文及答案解析.doc` |
| 2 | N1/2015.07/2015年一级7月听力原文.pdf | PDF, 3 p. | scan | opened (all pages parsed); duplicate of `N1/2015.07/2015年一级7月听力原文.pdf` |
| 2 | N1/2015.07/词汇语法阅读解析/2015年7月日语真题解析.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N1/2015.07/词汇语法阅读解析/2015年7月日语真题解析.pdf` |
| 2 | N1/2015.12/2015年12月N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2015.12/2015年12月N1.mp3` |
| 2 | N1/2015.12/2015年12月n1听力原文.pdf | PDF, 5 p. | scan | opened (all pages parsed); duplicate of `N1/2015.12/2015年12月n1听力原文.pdf` |
| 1 | N1/2015.12/2015年12月日语N1真题及答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2015.12/2015年12月日语N1真题及答案.docx` |
| 2 | N1/2015.12/2015年12月日语能力考一级N1真题解析：听力.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N1/2015.12/2015年12月日语能力考一级N1真题解析：听力.pdf` |
| 2 | N1/2015.12/2015年12月日语能力考一级N1真题解析：读解.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N1/2015.12/2015年12月日语能力考一级N1真题解析：读解.pdf` |
| 2 | N1/2016.07/2016.07.N1.docx | Word .docx | text | opened (type checked); duplicate of `N1/2016.07/2016.07.N1.docx` |
| 2 | N1/2016.07/2016.07.N1.MP3/001.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/001.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/002.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/002.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/003.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/003.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/004.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/004.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/005.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/005.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/006.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/006.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/007.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/007.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/008.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/008.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/009.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/009.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/010.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/010.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/011.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/011.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/012.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/012.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/013.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/013.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/014.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/014.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/015.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/015.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/016.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/016.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/017.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/017.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/018.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/018.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/019.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/019.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/020.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/020.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/021.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/021.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/022.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/022.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/023.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/023.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/024.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/024.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/025.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/025.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/026.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/026.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/027.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/027.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/028.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/028.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/029.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/029.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/030.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/030.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/031.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/031.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/032.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/032.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/033.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/033.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/034.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/034.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/035.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/035.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/036.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/036.mp3` |
| 2 | N1/2016.07/2016.07.N1.MP3/037.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.07/2016.07.N1.MP3/037.mp3` |
| 2 | N1/2016.07/2016年7月n1答案解析.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N1/2016.07/2016年7月n1答案解析.pdf` |
| 2 | N1/2016.12/2016年12月N1听力原文.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N1/2016.12/2016年12月N1听力原文.pdf` |
| 1 | N1/2016.12/N1能力考试计算方法.xlsx | Excel .xlsx | text | opened (type checked); duplicate of `N1/2016.12/N1能力考试计算方法.xlsx` |
| 3 | N1/2016.12/真题+音频/2016.12.N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2016.12/真题+音频/2016.12.N1.mp3` |
| 2 | N1/2016.12/真题+音频/2016.12.N1.pdf | PDF, 39 p. | text | opened (all pages parsed); duplicate of `N1/2016.12/真题+音频/2016.12.N1.pdf` |
| 1 | N1/2016.12/答案/2016年12月N1听解答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/答案/2016年12月N1听解答案.jpg` |
| 1 | N1/2016.12/答案/2016年12月N1文字词汇答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/答案/2016年12月N1文字词汇答案.jpg` |
| 1 | N1/2016.12/答案/2016年12月N1文法答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/答案/2016年12月N1文法答案.jpg` |
| 2 | N1/2016.12/答案/2016年12月N1读解答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/答案/2016年12月N1读解答案.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文字词汇解析01.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文字词汇解析01.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文字词汇解析02.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文字词汇解析02.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文字词汇解析03.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文字词汇解析03.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文字词汇解析04.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文字词汇解析04.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文法解析05.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文法解析05.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文法解析06.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文法解析06.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1文法解析07.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1文法解析07.jpg` |
| 1 | N1/2016.12/解析/2016年12月N1读解解析10.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1读解解析10.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1读解解析11-12.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1读解解析11-12.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1读解解析13.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1读解解析13.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1读解解析8.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1读解解析8.jpg` |
| 2 | N1/2016.12/解析/2016年12月N1读解解析9.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2016.12/解析/2016年12月N1读解解析9.jpg` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-1.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-2.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-3.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-4.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-5.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/1-6.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/1-6.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-1.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-2.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-3.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-4.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-5.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/2-6.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/2-6.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-1.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-2.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-3.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-4.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-5.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/3-6.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/3-6.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-01.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-01.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-02.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-02.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-03.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-03.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-04.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-04.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-05.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-05.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-06.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-06.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-07.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-07.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-08.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-08.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-09.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-09.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-10.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-10.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-11.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-11.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-12.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-12.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/4-13.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/4-13.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/5-1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/5-1.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/5-2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/5-2.mp3` |
| 2 | N1/2017.07/2017.07.N1.mp3/5-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2017.07/2017.07.N1.mp3/5-3.mp3` |
| 2 | N1/2017.07/2017.07.N1.pdf | PDF, 37 p. | text | opened (all pages parsed); duplicate of `N1/2017.07/2017.07.N1.pdf` |
| 2 | N1/2017.07/2017.07.N1听力原文.pdf | PDF, 13 p. | text | opened (all pages parsed); duplicate of `N1/2017.07/2017.07.N1听力原文.pdf` |
| 1 | N1/2017.07/2017.07.N1词汇解析.pdf | PDF, 5 p. | text | opened (all pages parsed); duplicate of `N1/2017.07/2017.07.N1词汇解析.pdf` |
| 2 | N1/2017.07/2017.07.N1语法解析.pdf | PDF, 7 p. | text | opened (all pages parsed); duplicate of `N1/2017.07/2017.07.N1语法解析.pdf` |
| 2 | N1/2017.07/2017.07.N1阅读解析.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N1/2017.07/2017.07.N1阅读解析.pdf` |
| 2 | N1/2017.07/N1听解答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2017.07/N1听解答案.jpg` |
| 2 | N1/2017.07/N1文字词汇答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2017.07/N1文字词汇答案.jpg` |
| 2 | N1/2017.07/N1文法答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2017.07/N1文法答案.jpg` |
| 2 | N1/2017.07/N1读解答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2017.07/N1读解答案.jpg` |
| 2 | N1/2017.12/2017年12月N1真题.pdf | PDF, 29 p. | text | opened (all pages parsed); duplicate of `N1/2017.12/2017年12月N1真题.pdf` |
| 2 | N1/2017.12/2017年12月N1真题解析（截取版）.pdf | PDF, 5 p. | text | opened (all pages parsed); duplicate of `N1/2017.12/2017年12月N1真题解析（截取版）.pdf` |
| 2 | N1/2017.12/2017年12月N1真题解析版.pdf | PDF, 71 p. | text | opened (all pages parsed); duplicate of `N1/2017.12/2017年12月N1真题解析版.pdf` |
| 2 | N1/2018/2018.07/1. 真题 2018年7月 N1.pdf | PDF, 18 p. | scan | opened (all pages parsed); duplicate of `N1/2018/2018.07/1. 真题 2018年7月 N1.pdf` |
| 2 | N1/2018/2018.07/2. 答案 + 解析 + 听力 2018年7月 N1.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N1/2018/2018.07/2. 答案 + 解析 + 听力 2018年7月 N1.pdf` |
| 2 | N1/2018/2018.07/3. 听力 2018年7月 N1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2018/2018.07/3. 听力 2018年7月 N1.mp3` |
| 3 | N1/2018/2018.12/18年12月N1真题.pdf | PDF, 26 p. | scan | opened (all pages parsed); duplicate of `N1/2018/2018.12/18年12月N1真题.pdf` |
| 2 | N1/2018/2018.12/2018年12月N1听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2018/2018.12/2018年12月N1听力.mp3` |
| 2 | N1/2018/2018.12/2018年12月日语能力考N1真题-解析.pdf | PDF, 65 p. | scan | opened (all pages parsed); duplicate of `N1/2018/2018.12/2018年12月日语能力考N1真题-解析.pdf` |
| 2 | N1/2018/2018.12/N1答案.docx | Word .docx | text | opened (type checked); duplicate of `N1/2018/2018.12/N1答案.docx` |
| 2 | N1/2019.12/2019年12月N1听力原文.pdf | PDF, 20 p. | scan | opened (all pages parsed); duplicate of `N1/2019.12/2019年12月N1听力原文.pdf` |
| 2 | N1/2019.12/2019年12月日语N1听力音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2019.12/2019年12月日语N1听力音频.mp3` |
| 2 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 1番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 1番.m4a` |
| 2 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 2番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 2番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 3番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 3番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 4番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 4番.m4a` |
| 2 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 5番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 5番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 6番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 6番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 1番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 1番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 2番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 2番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 3番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 3番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 4番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 4番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 5番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 5番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 6番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 6番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 1番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 1番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 2番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 2番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 3番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 3番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 4番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 4番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 5番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 5番.m4a` |
| 2 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 6番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 6番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 10番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 10番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 11番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 11番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 12番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 12番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 13番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 13番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 1番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 1番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 2番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 2番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 3番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 3番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 4番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 4番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 5番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 5番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 6番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 6番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 7番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 7番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 8番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 8番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 9番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 9番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 1番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 1番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 2番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 2番.m4a` |
| 3 | N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 3番.m4a | audio (m4a) | — | skipped (audio); duplicate of `N1/2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 3番.m4a` |
| 2 | N1/2019.12/N1-2019-12（1套）/听力.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2019.12/N1-2019-12（1套）/听力.doc` |
| 2 | N1/2019.12/N1-2019-12（1套）/听力解析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2019.12/N1-2019-12（1套）/听力解析.doc` |
| 2 | N1/2019.12/N1-2019-12（1套）/词汇+语法.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2019.12/N1-2019-12（1套）/词汇+语法.doc` |
| 2 | N1/2019.12/N1-2019-12（1套）/词汇语法解析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N1/2019.12/N1-2019-12（1套）/词汇语法解析.doc` |
| 1 | N1/2019.12/N1-2019-12（1套）/阅读.docx | Word .docx | text | opened (type checked); duplicate of `N1/2019.12/N1-2019-12（1套）/阅读.docx` |
| 2 | N1/2019.7/2019年7月N1听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2019.7/2019年7月N1听力.mp3` |
| 1 | N1/2019.7/2019年7月N1真题及答案.pdf | PDF, 27 p. | scan | opened (all pages parsed); duplicate of `N1/2019.7/2019年7月N1真题及答案.pdf` |
| 2 | N1/2019.7/2019年7月N1答案+解析+听力原文.pdf | PDF, 70 p. | scan | opened (all pages parsed); duplicate of `N1/2019.7/2019年7月N1答案+解析+听力原文.pdf` |
| 2 | N1/2019.7/2019年7月日语能力考试N1真题及详细解析翻译.pdf | PDF, 67 p. | scan | opened (all pages parsed); duplicate of `N1/2019.7/2019年7月日语能力考试N1真题及详细解析翻译.pdf` |
| 2 | N1/2020.12/2020年12月N1真题.pdf | PDF, 26 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N1/2020.12/2020年12月N1真题.pdf` |
| 2 | N1/2020.12/2020年12月N1真题及解析.pdf | PDF, 22 p. | scan | opened (all pages parsed); duplicate of `N1/2020.12/2020年12月N1真题及解析.pdf` |
| 1 | N1/2020.12/2020年12月日语等级考试一级N1真题解析：听力.pdf | PDF, 2 p. | text | opened (all pages parsed); duplicate of `N1/2020.12/2020年12月日语等级考试一级N1真题解析：听力.pdf` |
| 2 | N1/2020.12/N1-2020.12.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2020.12/N1-2020.12.mp3` |
| 2 | N1/2021.7/2021.7.n1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2021.7/2021.7.n1.mp3` |
| 2 | N1/2021.7/2021.7/2021.7.n1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N1/2021.7/2021.7/2021.7.n1.mp3` |
| 2 | N1/2021.7/2021.7/2021年7月N1真题(1)_Password_Removed.pdf | PDF, 34 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N1/2021.7/2021.7/2021年7月N1真题(1)_Password_Removed.pdf` |
| 2 | N1/2021.7/2021.7/答案解析1.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2021.7/2021.7/答案解析1.jpg` |
| 2 | N1/2021.7/2021.7/答案解析2.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2021.7/2021.7/答案解析2.jpg` |
| 2 | N1/2021.7/2021年7月N1真题(1).pdf | PDF, 34 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N1/2021.7/2021年7月N1真题(1).pdf` |
| 2 | N1/2021.7/2021年7月N1真题听力原文.pdf | PDF, 12 p. | scan | opened (all pages parsed); duplicate of `N1/2021.7/2021年7月N1真题听力原文.pdf` |
| 2 | N1/2021.7/mmexport1635429314308.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2021.7/mmexport1635429314308.jpg` |
| 2 | N1/2021.7/答案解析1.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2021.7/答案解析1.jpg` |
| 2 | N1/2021.7/答案解析2.jpg | JPEG image | scan | opened (type checked); duplicate of `N1/2021.7/答案解析2.jpg` |
| 1 | N1/N1答题卡.pdf | PDF, 2 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N1/N1答题卡.pdf` |
| 2 | N2/1991年/1991-2级听力/1991-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1991年/1991-2级听力/1991-2级听力.mp3` |
| 2 | N2/1991年/1991-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1991年/1991-2级听力/Readme-说明.htm` |
| 2 | N2/1991年/1991-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1991年/1991-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1991年/1991年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1991年/1991年听力原文+答案.doc` |
| 2 | N2/1991年/1991年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1991年/1991年日语能力考试2级真题及答案.doc` |
| 2 | N2/1992年/1992 听力/1992-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1992年/1992 听力/1992-2级听力.mp3` |
| 2 | N2/1992年/1992 听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1992年/1992 听力/Readme-说明.htm` |
| 1 | N2/1992年/1992 听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1992年/1992 听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1992年/1992年听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1992年/1992年听力原文.doc` |
| 1 | N2/1992年/1992年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1992年/1992年日语能力考试2级真题及答案.doc` |
| 2 | N2/1993年/1993-2级听力/1993-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1993年/1993-2级听力/1993-2级听力.mp3` |
| 2 | N2/1993年/1993-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1993年/1993-2级听力/Readme-说明.htm` |
| 2 | N2/1993年/1993-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1993年/1993-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1993年/1993年听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1993年/1993年听力原文.doc` |
| 1 | N2/1993年/1993年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1993年/1993年日语能力考试2级真题及答案.doc` |
| 2 | N2/1994年/1994-2级听力/1994-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1994年/1994-2级听力/1994-2级听力.mp3` |
| 1 | N2/1994年/1994-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1994年/1994-2级听力/Readme-说明.htm` |
| 1 | N2/1994年/1994-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1994年/1994-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1994年/1994年听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1994年/1994年听力原文.doc` |
| 1 | N2/1994年/1994年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1994年/1994年日语能力考试2级真题及答案.doc` |
| 2 | N2/1995年/1995-听力/1995-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1995年/1995-听力/1995-2级听力.mp3` |
| 2 | N2/1995年/1995-听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1995年/1995-听力/Readme-说明.htm` |
| 2 | N2/1995年/1995-听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1995年/1995-听力/昂立新日语完美版能力考试题.htm` |
| 2 | N2/1995年/1995年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1995年/1995年听力原文+答案.doc` |
| 2 | N2/1995年/1995年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1995年/1995年日语能力考试2级真题及答案.doc` |
| 2 | N2/1996年/1996-2级听力/1996-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1996年/1996-2级听力/1996-2级听力.mp3` |
| 2 | N2/1996年/1996-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1996年/1996-2级听力/Readme-说明.htm` |
| 2 | N2/1996年/1996-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1996年/1996-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1996年/1996年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1996年/1996年听力原文+答案.doc` |
| 1 | N2/1996年/1996年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1996年/1996年日语能力考试2级真题及答案.doc` |
| 2 | N2/1997年/1997-听力/1997-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1997年/1997-听力/1997-2级听力.mp3` |
| 2 | N2/1997年/1997-听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1997年/1997-听力/Readme-说明.htm` |
| 1 | N2/1997年/1997-听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1997年/1997-听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1997年/1997年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1997年/1997年听力原文+答案.doc` |
| 1 | N2/1997年/1997年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1997年/1997年日语能力考试2级真题及答案.doc` |
| 2 | N2/1998年/1998-听力/1998-2级听力/1998-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1998年/1998-听力/1998-2级听力/1998-2级听力.mp3` |
| 2 | N2/1998年/1998-听力/1998-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1998年/1998-听力/1998-2级听力/Readme-说明.htm` |
| 2 | N2/1998年/1998-听力/1998-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1998年/1998-听力/1998-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1998年/1998年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1998年/1998年听力原文+答案.doc` |
| 1 | N2/1998年/1998年日语能力考试2级真题及答案.pdf | PDF, 43 p. | scan | opened (all pages parsed); duplicate of `N2/1998年/1998年日语能力考试2级真题及答案.pdf` |
| 2 | N2/1999年/1999-2级听力/1999-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/1999年/1999-2级听力/1999-2级听力.mp3` |
| 2 | N2/1999年/1999-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1999年/1999-2级听力/Readme-说明.htm` |
| 2 | N2/1999年/1999-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/1999年/1999-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/1999年/1999年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/1999年/1999年听力原文+答案.doc` |
| 2 | N2/1999年/1999年日语能力考试2级真题及答案.pdf | PDF, 26 p. | text | opened (all pages parsed); duplicate of `N2/1999年/1999年日语能力考试2级真题及答案.pdf` |
| 2 | N2/2000年/2000-2级听力/2000-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2000年/2000-2级听力/2000-2级听力.mp3` |
| 2 | N2/2000年/2000-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2000年/2000-2级听力/Readme-说明.htm` |
| 2 | N2/2000年/2000-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2000年/2000-2级听力/昂立新日语完美版能力考试题.htm` |
| 2 | N2/2000年/2000年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2000年/2000年听力原文+答案.doc` |
| 1 | N2/2000年/2000年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2000年/2000年日语能力考试2级真题及答案.doc` |
| 2 | N2/2001年/2001-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2001年/2001-2级听力.mp3` |
| 1 | N2/2001年/2001年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2001年/2001年听力原文+答案.doc` |
| 1 | N2/2001年/2001年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2001年/2001年日语能力考试2级真题及答案.doc` |
| 1 | N2/2001年/答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2001年/答案.jpg` |
| 2 | N2/2002年/2002-2级听力/2002-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2002年/2002-2级听力/2002-2级听力.mp3` |
| 1 | N2/2002年/2002-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2002年/2002-2级听力/Readme-说明.htm` |
| 1 | N2/2002年/2002-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2002年/2002-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2002年/2002年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2002年/2002年听力原文+答案.doc` |
| 1 | N2/2002年/2002年日语能力考试2级真题及答案.pdf | PDF, 37 p. | scan | opened (all pages parsed); duplicate of `N2/2002年/2002年日语能力考试2级真题及答案.pdf` |
| 2 | N2/2003年/2003-听力/2003-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2003年/2003-听力/2003-2级听力.mp3` |
| 1 | N2/2003年/2003-听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2003年/2003-听力/Readme-说明.htm` |
| 2 | N2/2003年/2003-听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2003年/2003-听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2003年/2003年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2003年/2003年听力原文+答案.doc` |
| 1 | N2/2003年/2003年日语能力考试2级真题及答案.pdf | PDF, 22 p. | scan | opened (all pages parsed); duplicate of `N2/2003年/2003年日语能力考试2级真题及答案.pdf` |
| 2 | N2/2004年/2004-听力/2004-2级听力/2004-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2004年/2004-听力/2004-2级听力/2004-2级听力.mp3` |
| 1 | N2/2004年/2004-听力/2004-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2004年/2004-听力/2004-2级听力/Readme-说明.htm` |
| 1 | N2/2004年/2004-听力/2004-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2004年/2004-听力/2004-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2004年/2004年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2004年/2004年听力原文+答案.doc` |
| 2 | N2/2004年/2004年日语能力考试2级真题及答案.pdf | PDF, 37 p. | text | opened (all pages parsed); duplicate of `N2/2004年/2004年日语能力考试2级真题及答案.pdf` |
| 2 | N2/2005年/2005-2级听力/2005-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2005年/2005-2级听力/2005-2级听力.mp3` |
| 2 | N2/2005年/2005-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2005年/2005-2级听力/Readme-说明.htm` |
| 2 | N2/2005年/2005-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2005年/2005-2级听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2005年/2005年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2005年/2005年听力原文+答案.doc` |
| 2 | N2/2005年/2005年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2005年/2005年日语能力考试2级真题及答案.doc` |
| 2 | N2/2005年/答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2005年/答案.jpg` |
| 2 | N2/2006年/2006-听力/2006-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2006年/2006-听力/2006-2级听力.mp3` |
| 1 | N2/2006年/2006-听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2006年/2006-听力/Readme-说明.htm` |
| 2 | N2/2006年/2006-听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2006年/2006-听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2006年/2006年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2006年/2006年听力原文+答案.doc` |
| 1 | N2/2006年/2006年日语能力考试2级真题及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2006年/2006年日语能力考试2级真题及答案.doc` |
| 1 | N2/2007年/2007-2-ting.onlyjp.cn.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2007年/2007-2-ting.onlyjp.cn.mp3` |
| 1 | N2/2007年/2007年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2007年/2007年听力原文+答案.doc` |
| 1 | N2/2007年/2007年日语能力考试2级真题及答案.pdf | PDF, 36 p. | scan | opened (all pages parsed); duplicate of `N2/2007年/2007年日语能力考试2级真题及答案.pdf` |
| 1 | N2/2007年/2007答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2007年/2007答案.jpg` |
| 2 | N2/2008年/2008 N2补听力图.pdf | PDF, 31 p. | text | opened (all pages parsed); duplicate of `N2/2008年/2008 N2补听力图.pdf` |
| 2 | N2/2008年/2008-听力/2008-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2008年/2008-听力/2008-2级听力.mp3` |
| 2 | N2/2008年/2008-听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2008年/2008-听力/Readme-说明.htm` |
| 1 | N2/2008年/2008-听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2008年/2008-听力/昂立新日语完美版能力考试题.htm` |
| 1 | N2/2008年/2008年听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2008年/2008年听力原文+答案.doc` |
| 2 | N2/2008年/2008年日语能力考试2级真题及答案.pdf | PDF, 20 p. | scan | opened (all pages parsed); duplicate of `N2/2008年/2008年日语能力考试2级真题及答案.pdf` |
| 1 | N2/2008年/2008答案.png | PNG image | scan | opened (type checked); duplicate of `N2/2008年/2008答案.png` |
| 1 | N2/2009.07/2009年7月.pdf | PDF, 31 p. | text | opened (all pages parsed); duplicate of `N2/2009.07/2009年7月.pdf` |
| 2 | N2/2009.12/2009-12-听力/2009-12-2级听力/09年12月-2级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2009.12/2009-12-听力/2009-12-2级听力/09年12月-2级听力.mp3` |
| 1 | N2/2009.12/2009-12-听力/2009-12-2级听力/Readme-说明.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2009.12/2009-12-听力/2009-12-2级听力/Readme-说明.htm` |
| 1 | N2/2009.12/2009-12-听力/2009-12-2级听力/昂立新日语完美版能力考试题.htm | HTML | text | read fully: ad page with 10 s redirect to a Chinese study site; no test content; duplicate of `N2/2009.12/2009-12-听力/2009-12-2级听力/昂立新日语完美版能力考试题.htm` |
| 2 | N2/2009.12/2009年12月.pdf | PDF, 28 p. | text | opened (all pages parsed); duplicate of `N2/2009.12/2009年12月.pdf` |
| 2 | N2/2009.12/2009年12月听力原文+答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2009.12/2009年12月听力原文+答案.doc` |
| 2 | N2/2009.12/2009年12月日本語能力試験2級及答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2009.12/2009年12月日本語能力試験2級及答案.doc` |
| 2 | N2/2010.07/2010年7月 N2真题.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2010.07/2010年7月 N2真题.doc` |
| 2 | N2/2010.07/2010年7月 N2真题答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2010.07/2010年7月 N2真题答案.doc` |
| 2 | N2/2010.07/2010年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2010.07/2010年7月N2.mp3` |
| 2 | N2/2010.07/词汇语法阅读/文字解析.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N2/2010.07/词汇语法阅读/文字解析.pdf` |
| 2 | N2/2010.07/词汇语法阅读/语法部分解析.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N2/2010.07/词汇语法阅读/语法部分解析.pdf` |
| 2 | N2/2010.07/词汇语法阅读/读解解析.pdf | PDF, 4 p. | text | opened (all pages parsed); duplicate of `N2/2010.07/词汇语法阅读/读解解析.pdf` |
| 2 | N2/2010.12/2010年12月 N2真题.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2010.12/2010年12月 N2真题.doc` |
| 2 | N2/2010.12/2010年12月 N2真题答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N2/2010.12/2010年12月 N2真题答案.doc` |
| 2 | N2/2010.12/2010年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2010.12/2010年12月N2.mp3` |
| 2 | N2/2010.12/词汇语法阅读/2010年12月N2真题解析.pdf | PDF, 11 p. | scan | opened (all pages parsed); duplicate of `N2/2010.12/词汇语法阅读/2010年12月N2真题解析.pdf` |
| 1 | N2/2020/2020年12月N2真题+答案.pdf | PDF, 22 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N2/2020/2020年12月N2真题+答案.pdf` |
| 1 | N2/2020/N2-2020.12.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2020/N2-2020.12.mp3` |
| 1 | N2/2020/N2-2020.12真题解析（井上野先生）.pdf | PDF, 4 p. | scan | opened (all pages parsed); duplicate of `N2/2020/N2-2020.12真题解析（井上野先生）.pdf` |
| 1 | N2/2021.7/2021.7.n2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/2021.7/2021.7.n2.mp3` |
| 1 | N2/2021.7/2021年7月N2真题.pdf | PDF, 33 p. | text | opened (all pages parsed); duplicate of `N2/2021.7/2021年7月N2真题.pdf` |
| 1 | N2/2021.7/答案解析1.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2021.7/答案解析1.jpg` |
| 1 | N2/2021.7/答案解析2.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2021.7/答案解析2.jpg` |
| 1 | N2/2021.7/答案解析3.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2021.7/答案解析3.jpg` |
| 1 | N2/2021.7/答案解析4.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/2021.7/答案解析4.jpg` |
| 1 | N2/N2-2011-07/2011年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2011-07/2011年7月N2.mp3` |
| 1 | N2/N2-2011-07/N2-2011-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2011-07/N2-2011-07-真题.pdf` |
| 1 | N2/N2-2011-07/N2-2011-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2011-07/N2-2011-07-答案.pdf` |
| 1 | N2/N2-2011-12/2011年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2011-12/2011年12月N2.mp3` |
| 1 | N2/N2-2011-12/N2-2011-12-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2011-12/N2-2011-12-真题.pdf` |
| 1 | N2/N2-2011-12/N2-2011-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2011-12/N2-2011-12-答案.pdf` |
| 1 | N2/N2-2012-07/2012年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2012-07/2012年7月N2.mp3` |
| 1 | N2/N2-2012-07/N2-2012-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2012-07/N2-2012-07-真题.pdf` |
| 1 | N2/N2-2012-07/N2-2012-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2012-07/N2-2012-07-答案.pdf` |
| 1 | N2/N2-2012-12/2012年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2012-12/2012年12月N2.mp3` |
| 1 | N2/N2-2012-12/N2-2012-12-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2012-12/N2-2012-12-真题.pdf` |
| 1 | N2/N2-2012-12/N2-2012-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2012-12/N2-2012-12-答案.pdf` |
| 1 | N2/N2-2013-07/2013年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2013-07/2013年7月N2.mp3` |
| 2 | N2/N2-2013-07/N2-2013-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2013-07/N2-2013-07-真题.pdf` |
| 1 | N2/N2-2013-07/N2-2013-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2013-07/N2-2013-07-答案.pdf` |
| 1 | N2/N2-2013-12/2013年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2013-12/2013年12月N2.mp3` |
| 2 | N2/N2-2013-12/N2-2013-12-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2013-12/N2-2013-12-真题.pdf` |
| 1 | N2/N2-2013-12/N2-2013-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2013-12/N2-2013-12-答案.pdf` |
| 1 | N2/N2-2014-07/2014年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2014-07/2014年7月N2.mp3` |
| 1 | N2/N2-2014-07/N2-2014-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2014-07/N2-2014-07-真题.pdf` |
| 1 | N2/N2-2014-07/N2-2014-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2014-07/N2-2014-07-答案.pdf` |
| 1 | N2/N2-2014-12/2014年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2014-12/2014年12月N2.mp3` |
| 2 | N2/N2-2014-12/N2-2014-12-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2014-12/N2-2014-12-真题.pdf` |
| 1 | N2/N2-2014-12/N2-2014-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2014-12/N2-2014-12-答案.pdf` |
| 1 | N2/N2-2015-07/2015年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2015-07/2015年7月N2.mp3` |
| 1 | N2/N2-2015-07/N2-2015-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2015-07/N2-2015-07-真题.pdf` |
| 1 | N2/N2-2015-07/N2-2015-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2015-07/N2-2015-07-答案.pdf` |
| 1 | N2/N2-2015-12/2015年12月.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2015-12/2015年12月.mp3` |
| 1 | N2/N2-2015-12/N2-2015-12-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2015-12/N2-2015-12-真题.pdf` |
| 1 | N2/N2-2015-12/N2-2015-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2015-12/N2-2015-12-答案.pdf` |
| 1 | N2/N2-2016-07/2016年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2016-07/2016年7月N2.mp3` |
| 1 | N2/N2-2016-07/N2-2016-07-真题.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2016-07/N2-2016-07-真题.pdf` |
| 1 | N2/N2-2016-07/N2-2016-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2016-07/N2-2016-07-答案.pdf` |
| 1 | N2/N2-2016-12/2016年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2016-12/2016年12月N2.mp3` |
| 1 | N2/N2-2016-12/N2-2016-12-真题.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2016-12/N2-2016-12-真题.pdf` |
| 1 | N2/N2-2016-12/N2-2016-12-答案.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2016-12/N2-2016-12-答案.pdf` |
| 1 | N2/N2-2017-07/2017年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2017-07/2017年7月N2.mp3` |
| 1 | N2/N2-2017-07/N2-2017-07-真题.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2017-07/N2-2017-07-真题.pdf` |
| 1 | N2/N2-2017-07/N2-2017-07-答案.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2017-07/N2-2017-07-答案.pdf` |
| 1 | N2/N2-2017-12/2017年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2017-12/2017年12月N2.mp3` |
| 2 | N2/N2-2017-12/N2-2017-12-真题.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2017-12/N2-2017-12-真题.pdf` |
| 1 | N2/N2-2017-12/N2-2017-12-答案.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2017-12/N2-2017-12-答案.pdf` |
| 1 | N2/N2-2018-07/2018年7月日语N2真题听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2018-07/2018年7月日语N2真题听力.mp3` |
| 2 | N2/N2-2018-07/N2-2018-07-真题.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2018-07/N2-2018-07-真题.pdf` |
| 2 | N2/N2-2018-07/N2-2018-07-答案.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2018-07/N2-2018-07-答案.pdf` |
| 1 | N2/N2-2018-12/2018年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2018-12/2018年12月N2.mp3` |
| 1 | N2/N2-2018-12/N2-2018-12-真题.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2018-12/N2-2018-12-真题.pdf` |
| 1 | N2/N2-2018-12/N2-2018-12-答案.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2018-12/N2-2018-12-答案.pdf` |
| 1 | N2/N2-2019-07/2019年7月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2019-07/2019年7月N2.mp3` |
| 1 | N2/N2-2019-07/N2-2019-07-真题.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2019-07/N2-2019-07-真题.pdf` |
| 1 | N2/N2-2019-07/N2-2019-07-答案.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2019-07/N2-2019-07-答案.pdf` |
| 1 | N2/N2-2019-12/2019年12月N2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N2/N2-2019-12/2019年12月N2.mp3` |
| 1 | N2/N2-2019-12/N2-2019-12 真题.PDF | PDF, 15 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2019-12/N2-2019-12 真题.PDF` |
| 1 | N2/N2-2019-12/N2-2019-12 答案.PDF | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N2/N2-2019-12/N2-2019-12 答案.PDF` |
| 1 | N2/N2考试得分算法.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/N2考试得分算法.jpg` |
| 1 | N2/N2考试注意事项.jpg | JPEG image | scan | opened (type checked); duplicate of `N2/N2考试注意事项.jpg` |
| 2 | N3/1991/1991.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1991/1991.mp3` |
| 1 | N3/1991/1991年日语能力考试3级.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N3/1991/1991年日语能力考试3级.doc` |
| 1 | N3/1992/1992.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1992/1992.mp3` |
| 1 | N3/1992/1992年日语能力考试3级真题-听力.pdf | PDF, 12 p. | text | opened (all pages parsed); duplicate of `N3/1992/1992年日语能力考试3级真题-听力.pdf` |
| 2 | N3/1992/1992年真题及答案/1992年日语能力考试3级真题-文字词汇.pdf | PDF, 7 p. | text | opened (all pages parsed); duplicate of `N3/1992/1992年真题及答案/1992年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1992/1992年真题及答案/1992年日语能力考试3级真题-读解文法.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/1992/1992年真题及答案/1992年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1992/1992年真题及答案/1992能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1992/1992年真题及答案/1992能力考3级答案.pdf` |
| 1 | N3/1993/1993.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1993/1993.mp3` |
| 1 | N3/1993/1993年日语能力考试3级真题-听力.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/1993/1993年日语能力考试3级真题-听力.pdf` |
| 2 | N3/1993/1993年真题及答案/1993年日语能力考试3级真题-文字词汇.pdf | PDF, 7 p. | text | opened (all pages parsed); duplicate of `N3/1993/1993年真题及答案/1993年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1993/1993年真题及答案/1993年日语能力考试3级真题-读解文法.pdf | PDF, 12 p. | text | opened (all pages parsed); duplicate of `N3/1993/1993年真题及答案/1993年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1993/1993年真题及答案/1993能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1993/1993年真题及答案/1993能力考3级答案.pdf` |
| 1 | N3/1994/1994 3级听力原文.pdf | PDF, 15 p. | text | opened (all pages parsed); duplicate of `N3/1994/1994 3级听力原文.pdf` |
| 1 | N3/1994/1994.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1994/1994.mp3` |
| 2 | N3/1994/1994年真题及答案/0030-11-13 115623.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1994/1994年真题及答案/0030-11-13 115623.jpg` |
| 2 | N3/1994/1994年真题及答案/1994年日语能力考试3级真题-文字词汇.pdf | PDF, 6 p. | text | opened (all pages parsed); duplicate of `N3/1994/1994年真题及答案/1994年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1994/1994年真题及答案/1994年日语能力考试3级真题-读解文法.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/1994/1994年真题及答案/1994年日语能力考试3级真题-读解文法.pdf` |
| 1 | N3/1994/1994年真题及答案/1994能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1994/1994年真题及答案/1994能力考3级答案.pdf` |
| 2 | N3/1994/1994年真题及答案/文法读解.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1994/1994年真题及答案/文法读解.jpg` |
| 1 | N3/1995/1995.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1995/1995.mp3` |
| 1 | N3/1995/19953级听力原文.pdf | PDF, 17 p. | text | opened (all pages parsed); duplicate of `N3/1995/19953级听力原文.pdf` |
| 2 | N3/1995/1995年真题及答案/1995年日语能力考试3级真题-文字词汇.pdf | PDF, 6 p. | text | opened (all pages parsed); duplicate of `N3/1995/1995年真题及答案/1995年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1995/1995年真题及答案/1995年日语能力考试3级真题-读解文法.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N3/1995/1995年真题及答案/1995年日语能力考试3级真题-读解文法.pdf` |
| 1 | N3/1995/1995年真题及答案/1995能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1995/1995年真题及答案/1995能力考3级答案.pdf` |
| 2 | N3/1995/1995年真题及答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1995/1995年真题及答案/读解文法.jpg` |
| 1 | N3/1996/1996.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1996/1996.mp3` |
| 1 | N3/1996/1996听力原文.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/1996/1996听力原文.pdf` |
| 2 | N3/1996/1996年真题及答案/1996年日语能力考试3级真题-文字词汇.pdf | PDF, 7 p. | text | opened (all pages parsed); duplicate of `N3/1996/1996年真题及答案/1996年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1996/1996年真题及答案/1996年日语能力考试3级真题-读解文法.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/1996/1996年真题及答案/1996年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1996/1996年真题及答案/1996能力考3级.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1996/1996年真题及答案/1996能力考3级.pdf` |
| 2 | N3/1996/1996年真题及答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1996/1996年真题及答案/读解文法.jpg` |
| 1 | N3/1997/1997.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1997/1997.mp3` |
| 1 | N3/1997/1997年日语能力考试3级真题-听力.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/1997/1997年日语能力考试3级真题-听力.pdf` |
| 2 | N3/1997/1997年真题及答案/1997年日语能力考试3级真题-文字词汇.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/1997/1997年真题及答案/1997年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1997/1997年真题及答案/1997年日语能力考试3级真题-读解文法.pdf | PDF, 17 p. | text | opened (all pages parsed); duplicate of `N3/1997/1997年真题及答案/1997年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1997/1997年真题及答案/1997能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1997/1997年真题及答案/1997能力考3级答案.pdf` |
| 2 | N3/1997/1997年真题及答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1997/1997年真题及答案/读解文法.jpg` |
| 1 | N3/1998/1998.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1998/1998.mp3` |
| 1 | N3/1998/1998年日语能力考试3级真题-听力.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/1998/1998年日语能力考试3级真题-听力.pdf` |
| 2 | N3/1998/1998真题加答案/1998年日语能力考试3级真题-文字词汇.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/1998/1998真题加答案/1998年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1998/1998真题加答案/1998年日语能力考试3级真题-读解文法.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N3/1998/1998真题加答案/1998年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1998/1998真题加答案/1998能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1998/1998真题加答案/1998能力考3级答案.pdf` |
| 2 | N3/1998/1998真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1998/1998真题加答案/读解文法.jpg` |
| 1 | N3/1999/1999.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/1999/1999.mp3` |
| 1 | N3/1999/1999年日语能力考试3级真题-听力.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/1999/1999年日语能力考试3级真题-听力.pdf` |
| 1 | N3/1999/1999年真题加答案/1999年日语能力考试3级真题-文字词汇.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/1999/1999年真题加答案/1999年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/1999/1999年真题加答案/1999年日语能力考试3级真题-读解文法.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N3/1999/1999年真题加答案/1999年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/1999/1999年真题加答案/1999能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/1999/1999年真题加答案/1999能力考3级答案.pdf` |
| 2 | N3/1999/1999年真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/1999/1999年真题加答案/读解文法.jpg` |
| 1 | N3/2000/2000.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2000/2000.mp3` |
| 1 | N3/2000/2000年日语能力考试3级真题-听力.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/2000/2000年日语能力考试3级真题-听力.pdf` |
| 2 | N3/2000/2000年真题加答案/2000年日语能力考试3级真题-文字词汇.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/2000/2000年真题加答案/2000年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2000/2000年真题加答案/2000年日语能力考试3级真题-读解文法.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/2000/2000年真题加答案/2000年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2000/2000年真题加答案/2000能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/2000/2000年真题加答案/2000能力考3级答案.pdf` |
| 2 | N3/2000/2000年真题加答案/分析.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N3/2000/2000年真题加答案/分析.doc` |
| 2 | N3/2000/2000年真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2000/2000年真题加答案/读解文法.jpg` |
| 1 | N3/2001/2001.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2001/2001.mp3` |
| 1 | N3/2001/2001年日语能力考试3级真题-听力.pdf | PDF, 17 p. | text | opened (all pages parsed); duplicate of `N3/2001/2001年日语能力考试3级真题-听力.pdf` |
| 2 | N3/2001/2001年真题加答案/2001年日语能力考试3级真题-文字词汇.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2001/2001年真题加答案/2001年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2001/2001年真题加答案/2001年日语能力考试3级真题-读解文法.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/2001/2001年真题加答案/2001年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2001/2001年真题加答案/2001能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/2001/2001年真题加答案/2001能力考3级答案.pdf` |
| 2 | N3/2001/2001年真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2001/2001年真题加答案/读解文法.jpg` |
| 1 | N3/2002/2002年.txt | text | text | opened (type checked); duplicate of `N3/2002/2002年.txt` |
| 1 | N3/2002/2002年听力.txt | text | text | opened (type checked); duplicate of `N3/2002/2002年听力.txt` |
| 1 | N3/2002/2002年日语三级真题及答案.pdf | PDF, 33 p. | text | opened (all pages parsed); duplicate of `N3/2002/2002年日语三级真题及答案.pdf` |
| 1 | N3/2002/答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2002/答案.jpg` |
| 1 | N3/2003/2003.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2003/2003.mp3` |
| 1 | N3/2003/2003年日语能力考试3级真题-听力.pdf | PDF, 13 p. | text | opened (all pages parsed); duplicate of `N3/2003/2003年日语能力考试3级真题-听力.pdf` |
| 1 | N3/2003/2003真题加答案/2003年日语能力考试3级真题-文字词汇.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/2003/2003真题加答案/2003年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2003/2003真题加答案/2003年日语能力考试3级真题-读解文法.pdf | PDF, 11 p. | text | opened (all pages parsed); duplicate of `N3/2003/2003真题加答案/2003年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2003/2003真题加答案/2003能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/2003/2003真题加答案/2003能力考3级答案.pdf` |
| 1 | N3/2004/2004.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2004/2004.mp3` |
| 1 | N3/2004/2004年日语能力考试3级真题-听力.pdf | PDF, 12 p. | scan | opened (all pages parsed); duplicate of `N3/2004/2004年日语能力考试3级真题-听力.pdf` |
| 2 | N3/2004/2004年真题加答案/2004年日语能力考试3级真题-文字词汇.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2004/2004年真题加答案/2004年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2004/2004年真题加答案/2004年日语能力考试3级真题-读解文法.pdf | PDF, 7 p. | text | opened (all pages parsed); duplicate of `N3/2004/2004年真题加答案/2004年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2004/2004年真题加答案/2004能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/2004/2004年真题加答案/2004能力考3级答案.pdf` |
| 2 | N3/2004/2004年真题加答案/最后一篇阅读卷子有漏倒数第二段.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2004/2004年真题加答案/最后一篇阅读卷子有漏倒数第二段.jpg` |
| 2 | N3/2004/2004年真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2004/2004年真题加答案/读解文法.jpg` |
| 1 | N3/2005/2005.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2005/2005.mp3` |
| 1 | N3/2005/2005年日语能力考试3级真题-听力.pdf | PDF, 14 p. | text | opened (all pages parsed); duplicate of `N3/2005/2005年日语能力考试3级真题-听力.pdf` |
| 2 | N3/2005/2005年真题加答案/2005年日语能力考试3级真题-文字词汇.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/2005/2005年真题加答案/2005年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2005/2005年真题加答案/2005年日语能力考试3级真题-读解文法.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2005/2005年真题加答案/2005年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2005/2005年真题加答案/2005能力考3级答案.pdf | PDF, 1 p. | scan | opened (all pages parsed); duplicate of `N3/2005/2005年真题加答案/2005能力考3级答案.pdf` |
| 2 | N3/2005/2005年真题加答案/读解文法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2005/2005年真题加答案/读解文法.jpg` |
| 1 | N3/2006/2006年.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2006/2006年.mp3` |
| 1 | N3/2006/2006年日语能力考试3级真题-听力.pdf | PDF, 22 p. | text | opened (all pages parsed); duplicate of `N3/2006/2006年日语能力考试3级真题-听力.pdf` |
| 2 | N3/2006/2006年真题加答案/2006年日语能力考试3级真题-文字词汇.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2006/2006年真题加答案/2006年日语能力考试3级真题-文字词汇.pdf` |
| 2 | N3/2006/2006年真题加答案/2006年日语能力考试3级真题-读解文法.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/2006/2006年真题加答案/2006年日语能力考试3级真题-读解文法.pdf` |
| 2 | N3/2006/2006年真题加答案/听力答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2006/2006年真题加答案/听力答案.jpg` |
| 2 | N3/2006/2006年真题加答案/答案.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2006/2006年真题加答案/答案.jpg` |
| 1 | N3/2007/2007-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2007/2007-3.mp3` |
| 2 | N3/2007/2007年真题加答案/2007年日语能力考试3级真题.pdf | PDF, 22 p. | text | opened (all pages parsed); duplicate of `N3/2007/2007年真题加答案/2007年日语能力考试3级真题.pdf` |
| 2 | N3/2007/2007年真题加答案/2007能力考3级答案.pdf | PDF, 2 p. | scan | opened (all pages parsed); duplicate of `N3/2007/2007年真题加答案/2007能力考3级答案.pdf` |
| 1 | N3/2007/听力原文以及答案.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2007/听力原文以及答案.pdf` |
| 1 | N3/2008/2008-3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2008/2008-3.mp3` |
| 1 | N3/2008/2008年日语三级听力原文.pdf | PDF, 21 p. | text | opened (all pages parsed); duplicate of `N3/2008/2008年日语三级听力原文.pdf` |
| 2 | N3/2008/2008年真题加答案/2008n3真题.pdf | PDF, 21 p. | text | opened (all pages parsed); duplicate of `N3/2008/2008年真题加答案/2008n3真题.pdf` |
| 2 | N3/2008/2008年真题加答案/真题答案3.pdf | PDF, 2 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N3/2008/2008年真题加答案/真题答案3.pdf` |
| 1 | N3/2009/2009-12-3级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2009/2009-12-3级听力.mp3` |
| 1 | N3/2009/2009年听力原文.pdf | PDF, 13 p. | text | opened (all pages parsed); duplicate of `N3/2009/2009年听力原文.pdf` |
| 2 | N3/2009/真题及答案/2009年N3真题及答案.pdf | PDF, 36 p. | text | opened (all pages parsed); duplicate of `N3/2009/真题及答案/2009年N3真题及答案.pdf` |
| 2 | N3/2010.12/10.12参考答案/听力.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2010.12/10.12参考答案/听力.jpg` |
| 1 | N3/2010.12/10.12参考答案/文字词汇.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2010.12/10.12参考答案/文字词汇.jpg` |
| 2 | N3/2010.12/10.12参考答案/语法.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2010.12/10.12参考答案/语法.jpg` |
| 2 | N3/2010.12/10.12参考答案/读解.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2010.12/10.12参考答案/读解.jpg` |
| 2 | N3/2010.12/2010.12真题及答案/2010年12月日语能力测试N3真题+答案.pdf | PDF, 19 p. | text | opened (all pages parsed); duplicate of `N3/2010.12/2010.12真题及答案/2010年12月日语能力测试N3真题+答案.pdf` |
| 2 | N3/2010.12/2010年12月.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2010.12/2010年12月.mp3` |
| 2 | N3/2010.12/2010年12月N3听解原文.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N3/2010.12/2010年12月N3听解原文.pdf` |
| 1 | N3/2010.12/2010年12月日语能力考试N3真题解析).doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N3/2010.12/2010年12月日语能力考试N3真题解析).doc` |
| 1 | N3/2010.7/2010年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2010.7/2010年7月N3.mp3` |
| 1 | N3/2010.7/2010年7月N3听力原文.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N3/2010.7/2010年7月N3听力原文.pdf` |
| 1 | N3/2010.7/2010年7月日本语能力考试N3真题答案解析.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2010.7/2010年7月日本语能力考试N3真题答案解析.pdf` |
| 1 | N3/2010.7/2010年7月真题.pdf | PDF, 15 p. | text | opened (all pages parsed); duplicate of `N3/2010.7/2010年7月真题.pdf` |
| 1 | N3/2019.12/01 N3-2019.12.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2019.12/01 N3-2019.12.mp3` |
| 1 | N3/2019.12/2019.12答案.pdf | PDF, 4 p. | scan | opened (all pages parsed); duplicate of `N3/2019.12/2019.12答案.pdf` |
| 1 | N3/2019.12/2019年12月N3听力原文.pdf | PDF, 16 p. | text | opened (all pages parsed); duplicate of `N3/2019.12/2019年12月N3听力原文.pdf` |
| 1 | N3/2019.12/2019年12月N3真题 (2).pdf | PDF, 17 p. | text | opened (all pages parsed); duplicate of `N3/2019.12/2019年12月N3真题 (2).pdf` |
| 1 | N3/2020/2020年12月日本語能力試験N3真题.pdf | PDF, 9 p. | text | opened (all pages parsed); duplicate of `N3/2020/2020年12月日本語能力試験N3真题.pdf` |
| 1 | N3/2020/2020-日语N3试卷-附答案.pdf | PDF, 12 p. | scan | opened (all pages parsed); duplicate of `N3/2020/2020-日语N3试卷-附答案.pdf` |
| 1 | N3/2020/N3 2020.12 答案+解析+听力原文.pdf | PDF, 4 p. | scan | opened (all pages parsed); duplicate of `N3/2020/N3 2020.12 答案+解析+听力原文.pdf` |
| 1 | N3/2020/N3-2020.12.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2020/N3-2020.12.mp3` |
| 1 | N3/2021.7/2021年07月JLPT日语N3真题听力.MP3 | audio (mp3) | — | skipped (audio); duplicate of `N3/2021.7/2021年07月JLPT日语N3真题听力.MP3` |
| 1 | N3/2021.7/2021年7月N3真题.pdf | PDF, 30 p. | text | opened (all pages parsed); duplicate of `N3/2021.7/2021年7月N3真题.pdf` |
| 1 | N3/2021.7/答案解析1.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2021.7/答案解析1.jpg` |
| 1 | N3/2021.7/答案解析2.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2021.7/答案解析2.jpg` |
| 1 | N3/2021.7/答案解析3.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/2021.7/答案解析3.jpg` |
| 1 | N3/N3-2011-07/2011年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2011-07/2011年7月N3.mp3` |
| 2 | N3/N3-2011-07/N3-2011-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2011-07/N3-2011-07-真题.pdf` |
| 1 | N3/N3-2011-07/N3-2011-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2011-07/N3-2011-07-答案.pdf` |
| 1 | N3/N3-2011-12/2011年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2011-12/2011年12月N3.mp3` |
| 2 | N3/N3-2011-12/N3-2011-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2011-12/N3-2011-12-真题.pdf` |
| 1 | N3/N3-2011-12/N3-2011-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2011-12/N3-2011-12-答案.pdf` |
| 1 | N3/N3-2012-07/2012年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2012-07/2012年7月N3.mp3` |
| 2 | N3/N3-2012-07/N3-2012-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2012-07/N3-2012-07-真题.pdf` |
| 1 | N3/N3-2012-07/N3-2012-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2012-07/N3-2012-07-答案.pdf` |
| 2 | N3/N3-2012-12/2012年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2012-12/2012年12月N3.mp3` |
| 2 | N3/N3-2012-12/N3-2012-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2012-12/N3-2012-12-真题.pdf` |
| 2 | N3/N3-2012-12/N3-2012-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2012-12/N3-2012-12-答案.pdf` |
| 1 | N3/N3-2013-07/2013年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2013-07/2013年7月N3.mp3` |
| 2 | N3/N3-2013-07/N3-2013-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2013-07/N3-2013-07-真题.pdf` |
| 1 | N3/N3-2013-07/N3-2013-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2013-07/N3-2013-07-答案.pdf` |
| 2 | N3/N3-2013-12/2013年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2013-12/2013年12月N3.mp3` |
| 2 | N3/N3-2013-12/N3-2013-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2013-12/N3-2013-12-真题.pdf` |
| 2 | N3/N3-2013-12/N3-2013-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2013-12/N3-2013-12-答案.pdf` |
| 2 | N3/N3-2014-07/2014年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2014-07/2014年7月N3.mp3` |
| 2 | N3/N3-2014-07/N3-2014-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2014-07/N3-2014-07-真题.pdf` |
| 2 | N3/N3-2014-07/N3-2014-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2014-07/N3-2014-07-答案.pdf` |
| 1 | N3/N3-2014-12/2014年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2014-12/2014年12月N3.mp3` |
| 2 | N3/N3-2014-12/N3-2014-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2014-12/N3-2014-12-真题.pdf` |
| 1 | N3/N3-2014-12/N3-2014-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2014-12/N3-2014-12-答案.pdf` |
| 1 | N3/N3-2015-12/2015年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2015-12/2015年12月N3.mp3` |
| 2 | N3/N3-2015-12/N3-2015-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2015-12/N3-2015-12-真题.pdf` |
| 2 | N3/N3-2015-12/N3-2015-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2015-12/N3-2015-12-答案.pdf` |
| 2 | N3/N3-2016-07/2016年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2016-07/2016年7月N3.mp3` |
| 2 | N3/N3-2016-07/N3-2016-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2016-07/N3-2016-07-真题.pdf` |
| 2 | N3/N3-2016-07/N3-2016-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2016-07/N3-2016-07-答案.pdf` |
| 2 | N3/N3-2016-12/2016年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2016-12/2016年12月N3.mp3` |
| 2 | N3/N3-2016-12/N3-2016-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2016-12/N3-2016-12-真题.pdf` |
| 2 | N3/N3-2016-12/N3-2016-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2016-12/N3-2016-12-答案.pdf` |
| 2 | N3/N3-2017-07/2017年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2017-07/2017年7月N3.mp3` |
| 2 | N3/N3-2017-07/N3-2017-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2017-07/N3-2017-07-真题.pdf` |
| 2 | N3/N3-2017-07/N3-2017-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2017-07/N3-2017-07-答案.pdf` |
| 2 | N3/N3-2017-12/2017年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2017-12/2017年12月N3.mp3` |
| 2 | N3/N3-2017-12/N3-2017-12-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2017-12/N3-2017-12-真题.pdf` |
| 2 | N3/N3-2017-12/N3-2017-12-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2017-12/N3-2017-12-答案.pdf` |
| 2 | N3/N3-2018-07/2018年7月N3音频.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2018-07/2018年7月N3音频.mp3` |
| 1 | N3/N3-2018-07/N3-2018-07-真题.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2018-07/N3-2018-07-真题.pdf` |
| 1 | N3/N3-2018-07/N3-2018-07-答案.pdf | PDF, 13 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2018-07/N3-2018-07-答案.pdf` |
| 2 | N3/N3-2018-12/2018年12月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2018-12/2018年12月N3.mp3` |
| 2 | N3/N3-2018-12/N3-2018-12-真题.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2018-12/N3-2018-12-真题.pdf` |
| 1 | N3/N3-2018-12/N3-2018-12-答案.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2018-12/N3-2018-12-答案.pdf` |
| 2 | N3/N3-2019-07/2019年7月N3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N3/N3-2019-07/2019年7月N3.mp3` |
| 2 | N3/N3-2019-07/N3-2019-07-真题.pdf | PDF, 14 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2019-07/N3-2019-07-真题.pdf` |
| 1 | N3/N3-2019-07/N3-2019-07-答案.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N3/N3-2019-07/N3-2019-07-答案.pdf` |
| 1 | N3/关于N3考试的相关注意事项.jpg | JPEG image | scan | opened (type checked); duplicate of `N3/关于N3考试的相关注意事项.jpg` |
| 1 | N4/N4 听力MP3/2013年12月 N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/2013年12月 N4.mp3` |
| 1 | N4/N4 听力MP3/2013年7月 N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/2013年7月 N4.mp3` |
| 1 | N4/N4 听力MP3/2014年7月 N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/2014年7月 N4.mp3` |
| 1 | N4/N4 听力MP3/试题集(2010-2011)N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/试题集(2010-2011)N4.mp3` |
| 1 | N4/N4 听力MP3/试题集(2012) N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/试题集(2012) N4.mp3` |
| 1 | N4/N4 听力MP3/试题集(2018) N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4 听力MP3/试题集(2018) N4.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2000/2000年日本语能力考试4级真题+答案+听力原文.pdf | PDF, 24 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2000/2000年日本语能力考试4级真题+答案+听力原文.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2000/四级听力2000.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2000/四级听力2000.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2001/2001年日本语能力考试4级真题+答案+听力原文.pdf | PDF, 30 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2001/2001年日本语能力考试4级真题+答案+听力原文.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2001/四级听力2001.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2001/四级听力2001.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2002/2002年日本语能力考试4级真题+答案+听力原文.pdf | PDF, 29 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2002/2002年日本语能力考试4级真题+答案+听力原文.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2002/四级听力2002.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2002/四级听力2002.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2003/2003.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2003/2003.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2003/2003年日本语能力考试4级真题+答案+听力原文.pdf | PDF, 24 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2003/2003年日本语能力考试4级真题+答案+听力原文.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004年N4听力原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004年N4听力原文.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004年日本语能力考试4级真题+答案.pdf | PDF, 25 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2004/2004年日本语能力考试4级真题+答案.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2005/2005.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2005/2005.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2005/2005年日语能力考试四级真题+答案+听力原文.pdf | PDF, 14 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2005/2005年日语能力考试四级真题+答案+听力原文.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/06日语四级听力真题及原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/06日语四级听力真题及原文.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年N4 真题答案.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年N4 真题答案.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年N4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年N4.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年日语能力考试四级真题+答案.pdf | PDF, 21 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2006/2006年日语能力考试四级真题+答案.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/2007-4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/2007-4.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/2007年日语能力考试四级真题+答案.pdf.pdf | PDF, 18 p. | text | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/2007年日语能力考试四级真题+答案.pdf.pdf` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-1.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-1.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-2.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-2.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-3.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-3.png` |
| 1 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-4.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-4.png` |
| 1 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-5.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-5.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-6.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-6.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-7.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-7.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-8.png | PNG image | scan | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2007/听力原文/2007N4-8.png` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/2008-4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/2008-4.mp3` |
| 1 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/2008年日语四级JLPT4级真题试卷.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/2008年日语四级JLPT4级真题试卷.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/N4 2008听力有图题.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/N4 2008听力有图题.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/N4 2008听力答案及原文.doc | Word .doc (legacy) | text | opened (type checked); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2008/N4 2008听力答案及原文.doc` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2009/2009-12-4级听力.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2009/2009-12-4级听力.mp3` |
| 2 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2009/2009年日语能力考试四级真题及答案.pdf | PDF, 19 p. | scan | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/2009/2009年日语能力考试四级真题及答案.pdf` |
| 1 | N4/N4-1991-2009年/（1991年-2009年）N4真题听力/日语能力考试1991～1999年试题集4级.pdf | PDF, 361 p. | scan | opened (all pages parsed); duplicate of `N4/N4-1991-2009年/（1991年-2009年）N4真题听力/日语能力考试1991～1999年试题集4级.pdf` |
| 1 | N4/N4-2010-2014年-高清打印版/2010-2011年.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2010-2014年-高清打印版/2010-2011年.pdf` |
| 1 | N4/N4-2010-2014年-高清打印版/2012年.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2010-2014年-高清打印版/2012年.pdf` |
| 1 | N4/N4-2010-2014年-高清打印版/2013年12月.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2010-2014年-高清打印版/2013年12月.pdf` |
| 1 | N4/N4-2010-2014年-高清打印版/2013年7月.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2010-2014年-高清打印版/2013年7月.pdf` |
| 1 | N4/N4-2010-2014年-高清打印版/2014年7月.pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2010-2014年-高清打印版/2014年7月.pdf` |
| 1 | N4/N4-2017年7月/N4 2017.7真题/N4G.pdf | PDF, 9 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4 2017.7真题/N4G.pdf` |
| 1 | N4/N4-2017年7月/N4 2017.7真题/N4L.pdf | PDF, 17 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4 2017.7真题/N4L.pdf` |
| 1 | N4/N4-2017年7月/N4 2017.7真题/N4R.pdf | PDF, 8 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4 2017.7真题/N4R.pdf` |
| 1 | N4/N4-2017年7月/N4 2017.7真题/N4V.pdf | PDF, 11 p. | scan | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4 2017.7真题/N4V.pdf` |
| 1 | N4/N4-2017年7月/N4听力原文.pdf | PDF, 10 p. | text | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4听力原文.pdf` |
| 1 | N4/N4-2017年7月/N4答案.pdf | PDF, 2 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4答案.pdf` |
| 1 | N4/N4-2017年7月/N4答题卡.pdf | PDF, 3 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N4/N4-2017年7月/N4答题卡.pdf` |
| 1 | N4/N4-2017年7月/听力MP3/N4Q1.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-2017年7月/听力MP3/N4Q1.mp3` |
| 1 | N4/N4-2017年7月/听力MP3/N4Q2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-2017年7月/听力MP3/N4Q2.mp3` |
| 1 | N4/N4-2017年7月/听力MP3/N4Q3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-2017年7月/听力MP3/N4Q3.mp3` |
| 1 | N4/N4-2017年7月/听力MP3/N4Q4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N4/N4-2017年7月/听力MP3/N4Q4.mp3` |
| 1 | N4/N4-2018年-高清打印版.pdf | PDF, 24 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N4/N4-2018年-高清打印版.pdf` |
| 1 | N5/N5- audio for listening section/2012年12月 N5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5- audio for listening section/2012年12月 N5.mp3` |
| 1 | N5/N5- audio for listening section/2013年7月 N5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5- audio for listening section/2013年7月 N5.mp3` |
| 1 | N5/N5- audio for listening section/试题集(2010-2011) N5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5- audio for listening section/试题集(2010-2011) N5.mp3` |
| 1 | N5/N5- audio for listening section/试题集(2018) N5.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5- audio for listening section/试题集(2018) N5.mp3` |
| 1 | N5/N5-2010-2011年-真题+解析+听力原文-高清打印版..pdf | PDF, 22 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2010-2011年-真题+解析+听力原文-高清打印版..pdf` |
| 1 | N5/N5-2012年12月-真题+解析+听力原文-高清打印版..pdf | PDF, 23 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2012年12月-真题+解析+听力原文-高清打印版..pdf` |
| 1 | N5/N5-2013年7月-真题+解析+听力原文-高清打印版..pdf | PDF, 24 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2013年7月-真题+解析+听力原文-高清打印版..pdf` |
| 1 | N5/N5-2017.7/MP3听力/N5Q1(1).mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5-2017.7/MP3听力/N5Q1(1).mp3` |
| 1 | N5/N5-2017.7/MP3听力/N5Q2.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5-2017.7/MP3听力/N5Q2.mp3` |
| 1 | N5/N5-2017.7/MP3听力/N5Q3.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5-2017.7/MP3听力/N5Q3.mp3` |
| 1 | N5/N5-2017.7/MP3听力/N5Q4.mp3 | audio (mp3) | — | skipped (audio); duplicate of `N5/N5-2017.7/MP3听力/N5Q4.mp3` |
| 1 | N5/N5-2017.7/N5听力原文.pdf | PDF, 8 p. | text | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5听力原文.pdf` |
| 1 | N5/N5-2017.7/N5真题2017.7/N5G.pdf | PDF, 9 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5真题2017.7/N5G.pdf` |
| 1 | N5/N5-2017.7/N5真题2017.7/N5L.pdf | PDF, 16 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5真题2017.7/N5L.pdf` |
| 1 | N5/N5-2017.7/N5真题2017.7/N5R.pdf | PDF, 8 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5真题2017.7/N5R.pdf` |
| 1 | N5/N5-2017.7/N5真题2017.7/N5V.pdf | PDF, 10 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5真题2017.7/N5V.pdf` |
| 1 | N5/N5-2017.7/N5答案.pdf | PDF, 2 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5答案.pdf` |
| 1 | N5/N5-2017.7/N5答题卡.pdf | PDF, 3 p. | mostly scan (thin text layer) | opened (all pages parsed); duplicate of `N5/N5-2017.7/N5答题卡.pdf` |
| 1 | N5/N5-2018年-真题+解析+听力原文-高清打印版.pdf | PDF, 26 p. | scan | opened (all pages parsed); duplicate of `N5/N5-2018年-真题+解析+听力原文-高清打印版.pdf` |
