# N2 papers: full read of `Example Tests\N2`

Scope: every file under `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests\N2` (173 files). This file checks and corrects `docs/research/jlpt-question-rules.md` (the "rules file") for N2.

All examples in this file are invented or paraphrased. This file does not copy test items.

## How the files were read

- Text PDFs: `pdftotext`.
- Scanned PDFs and PDFs with a garbled text layer: rendered page by page with MuPDF (npm `mupdf`, in the scratchpad) at 150 dpi. Then the Windows built-in Japanese OCR read every page. About 970 pages went through OCR.
- I also looked at key pages as images (answer tables, vocabulary pages, ★ pages, reading pages) to check the OCR.
- `.doc` files: Microsoft Word (read-only open) saved each one as UTF-8 text.
- `.htm` files: read as plain text only. No browser opened them.
- `.jpg`/`.png`: viewed directly. The very tall 2021.7 answer images were cut into slices and read by OCR.
- `.mp3` files: recorded in the ledger. They were not played (listening is out of scope).

Caution about the sources. The 2011.07–2019.12 `真题.pdf` files are retyped reprints by a Chinese school, not scans of the official booklets. The page footers carry ads and the layout is not the official one. The 2010 `.doc` files are retyped too, and some kanji and kana are lost. The 2020.12 file is a recalled version with 2 sections missing. Treat item counts and header shapes as reliable. Treat small wording details with care (see section 3).

---

## 1. File ledger

Totals: 173 files. 35 `.doc`, 34 `.htm`, 53 `.pdf`, 41 `.mp3`, 9 `.jpg`, 1 `.png`.

- Read fully: 168 (this count includes the 41 mp3 files, which are "recorded only", and the 34 identical ad pages).
- Read partly: 5 (`2010.12/2010年12月 N2真题答案.doc` and the 4 `2021.7/答案解析*.jpg`).
- Unreadable: 0.

| Relative path | Kind | Text or scan | Status |
|---|---|---|---|
| `1991年/1991-2级听力/1991-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1991年/1991-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1991年/1991-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1991年/1991年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1991年/1991年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1992年/1992 听力/1992-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1992年/1992 听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1992年/1992 听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1992年/1992年听力原文.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1992年/1992年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1993年/1993-2级听力/1993-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1993年/1993-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1993年/1993-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1993年/1993年听力原文.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1993年/1993年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1994年/1994-2级听力/1994-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1994年/1994-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1994年/1994-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1994年/1994年听力原文.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1994年/1994年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1995年/1995-听力/1995-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1995年/1995-听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1995年/1995-听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1995年/1995年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1995年/1995年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1996年/1996-2级听力/1996-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1996年/1996-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1996年/1996-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1996年/1996年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1996年/1996年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1997年/1997-听力/1997-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1997年/1997-听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1997年/1997-听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1997年/1997年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1997年/1997年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `1998年/1998-听力/1998-2级听力/1998-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1998年/1998-听力/1998-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1998年/1998-听力/1998-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1998年/1998年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1998年/1998年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | scan | read fully (rendered + Japanese OCR all pages) |
| `1999年/1999-2级听力/1999-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `1999年/1999-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1999年/1999-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `1999年/1999年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `1999年/1999年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | text layer + scan | read fully (pdftotext + rendered + OCR all pages) |
| `2000年/2000-2级听力/2000-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2000年/2000-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2000年/2000-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2000年/2000年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2000年/2000年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `2001年/2001-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2001年/2001年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2001年/2001年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `2001年/答案.jpg` | answer key | image | read fully (viewed) |
| `2002年/2002-2级听力/2002-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2002年/2002-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2002年/2002-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2002年/2002年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2002年/2002年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | scan | read fully (rendered + Japanese OCR all pages) |
| `2003年/2003-听力/2003-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2003年/2003-听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2003年/2003-听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2003年/2003年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2003年/2003年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | scan | read fully (rendered + OCR all pages; page 5 is blank) |
| `2004年/2004-听力/2004-2级听力/2004-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2004年/2004-听力/2004-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2004年/2004-听力/2004-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2004年/2004年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2004年/2004年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | text layer + scan | read fully (pdftotext + rendered + OCR all pages) |
| `2005年/2005-2级听力/2005-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2005年/2005-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2005年/2005-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2005年/2005年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2005年/2005年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `2005年/答案.jpg` | answer key | image | read fully (viewed) |
| `2006年/2006-听力/2006-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2006年/2006-听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2006年/2006-听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2006年/2006年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2006年/2006年日语能力考试2级真题及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `2007年/2007-2-ting.onlyjp.cn.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2007年/2007年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2007年/2007年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | scan | read fully (rendered + Japanese OCR all pages) |
| `2007年/2007答案.jpg` | answer key | image | read fully (viewed) |
| `2008年/2008 N2补听力图.pdf` | paper (full 2008 2級 incl. listening pictures) | scan (text layer garbled) | read fully (OCR 31 pages) |
| `2008年/2008-听力/2008-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2008年/2008-听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2008年/2008-听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2008年/2008年听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2008年/2008年日语能力考试2级真题及答案.pdf` | paper + key (old 2級) | scan | read fully (rendered + Japanese OCR all pages) |
| `2008年/2008答案.png` | answer key | image | read fully (viewed); some answer cells (21-26, 問題III) are blank in the image |
| `2009.07/2009年7月.pdf` | paper + key (old 2級) | scan (text layer garbled) | read fully (OCR all pages) |
| `2009.12/2009-12-听力/2009-12-2级听力/09年12月-2级听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2009.12/2009-12-听力/2009-12-2级听力/Readme-说明.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2009.12/2009-12-听力/2009-12-2级听力/昂立新日语完美版能力考试题.htm` | other | text (HTML) | read fully as text, not in a browser: identical ad page (same MD5 in all 34) that links to and frames an outside site; no test content |
| `2009.12/2009年12月.pdf` | paper + key (old 2級) | scan (text layer garbled) | read fully (OCR all pages) |
| `2009.12/2009年12月听力原文+答案.doc` | script | text (.doc) | read fully (Word to UTF-8 text); listening script + key, content skipped |
| `2009.12/2009年12月日本語能力試験2級及答案.doc` | paper + key (old 2級) | text (.doc) | read fully (Word to UTF-8 text) |
| `2010.07/2010年7月 N2真题.doc` | paper (retyped) | text (.doc) | read fully (Word to UTF-8 text); some kanji/kana lost in the retyping |
| `2010.07/2010年7月 N2真题答案.doc` | answer key | text | read fully: all 75 + listening answers |
| `2010.07/2010年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2010.07/词汇语法阅读/文字解析.pdf` | explanations | text | read fully (pdftotext) |
| `2010.07/词汇语法阅读/语法部分解析.pdf` | explanations | text | read fully (pdftotext) |
| `2010.07/词汇语法阅读/读解解析.pdf` | explanations | text | read fully (pdftotext) |
| `2010.12/2010年12月 N2真题.doc` | paper (retyped) | text (.doc) | read fully (Word to UTF-8 text); some kanji/kana lost in the retyping |
| `2010.12/2010年12月 N2真题答案.doc` | answer key | text + embedded images | read partly: title text only; answer table is embedded images that did not extract |
| `2010.12/2010年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2010.12/词汇语法阅读/2010年12月N2真题解析.pdf` | explanations | scan | read fully (OCR, 11 pages) |
| `2020/2020年12月N2真题+答案.pdf` | paper + key (recalled version) | partial text layer + scan | read fully (OCR all 22 pages); source marks 問題9 and 問題14 as 暫缺 (missing) |
| `2020/N2-2020.12.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2020/N2-2020.12真题解析（井上野先生）.pdf` | explanations | scan (tall pages) | read fully (OCR, 4 pages) |
| `2021.7/2021.7.n2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `2021.7/2021年7月N2真题.pdf` | paper | scan, watermarked (text layer is garbled font codes) | read fully: MuPDF renders it clearly; OCR all 33 pages; p18 viewed. Not blank. |
| `2021.7/答案解析1.jpg` | answer key + explanations | image (very tall) | read partly: sliced + OCR; covers items 1-52 and listening; reading answers not found |
| `2021.7/答案解析2.jpg` | answer key + explanations | image (very tall) | read partly: sliced + OCR; covers items 1-52 and listening; reading answers not found |
| `2021.7/答案解析3.jpg` | answer key + explanations | image (very tall) | read partly: sliced + OCR; covers items 1-52 and listening; reading answers not found |
| `2021.7/答案解析4.jpg` | answer key + explanations | image (very tall) | read partly: sliced + OCR; covers items 1-52 and listening; reading answers not found |
| `N2-2011-07/2011年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2011-07/N2-2011-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages; selected pages viewed) |
| `N2-2011-07/N2-2011-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2011-12/2011年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2011-12/N2-2011-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2011-12/N2-2011-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2012-07/2012年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2012-07/N2-2012-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2012-07/N2-2012-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2012-12/2012年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2012-12/N2-2012-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2012-12/N2-2012-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2013-07/2013年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2013-07/N2-2013-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2013-07/N2-2013-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2013-12/2013年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2013-12/N2-2013-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2013-12/N2-2013-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2014-07/2014年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2014-07/N2-2014-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2014-07/N2-2014-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2014-12/2014年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2014-12/N2-2014-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2014-12/N2-2014-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2015-07/2015年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2015-07/N2-2015-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2015-07/N2-2015-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2015-12/2015年12月.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2015-12/N2-2015-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2015-12/N2-2015-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2016-07/2016年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2016-07/N2-2016-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2016-07/N2-2016-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2016-12/2016年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2016-12/N2-2016-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2016-12/N2-2016-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2017-07/2017年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2017-07/N2-2017-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2017-07/N2-2017-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2017-12/2017年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2017-12/N2-2017-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2017-12/N2-2017-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2018-07/2018年7月日语N2真题听力.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2018-07/N2-2018-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2018-07/N2-2018-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2018-12/2018年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2018-12/N2-2018-12-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2018-12/N2-2018-12-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2019-07/2019年7月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2019-07/N2-2019-07-真题.pdf` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages) |
| `N2-2019-07/N2-2019-07-答案.pdf` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2-2019-12/2019年12月N2.mp3` | listening | audio | recorded only (audio, not played; listening skipped by instruction) |
| `N2-2019-12/N2-2019-12 真题.PDF` | paper (retyped reprint) | scan | read fully (rendered + OCR all pages; selected pages viewed) |
| `N2-2019-12/N2-2019-12 答案.PDF` | answer key + explanations/script | scan | read fully (rendered + Japanese OCR all pages; page 1 key table checked) |
| `N2考试得分算法.jpg` | other | image | read fully (viewed): Chinese notes on scoring / exam timing |
| `N2考试注意事项.jpg` | other | image | read fully (viewed): Chinese notes on scoring / exam timing |

---

## 2. Per-paper table (問題 number → type and item count)

### 2.1 Three post-2010 layouts

The folder shows three N2 layouts, not one. The rules file knows only the last one.

| 問題 | Type | Layout A: 75 items (2010.07 – 2018.07) | Layout B: 73 items (2018.12, 2019.07) | Layout C: 72 items (2019.12, 2020.12, 2021.7) |
|---|---|---|---|---|
| 1 | 漢字読み | 5 (1–5) | 5 (1–5) | 5 (1–5) |
| 2 | 表記 | 5 (6–10) | 5 (6–10) | 5 (6–10) |
| 3 | 語形成 | **5 (11–15)** | 3 (11–13) | 3 (11–13) |
| 4 | 文脈規定 | 7 (16–22) | 7 (14–20) | 7 (14–20) |
| 5 | 言い換え類義 | 5 (23–27) | 5 (21–25) | 5 (21–25) |
| 6 | 用法 | 5 (28–32) | 5 (26–30) | 5 (26–30) |
| 7 | 文法形式の判断 | 12 (33–44) | 12 (31–42) | 12 (31–42) |
| 8 | 文の組み立て ★ | 5 (45–49) | 5 (43–47) | 5 (43–47) |
| 9 | 文章の文法 | 5 (50–54) | 5 (48–52) | 5 (48–52) |
| 10 | 内容理解（短文） | 5 (55–59) | 5 (53–57) | 5 (53–57) |
| 11 | 内容理解（中文） | **9 (60–68), 3 passages × 3** | **9 (58–66)** | 8 (58–65) |
| 12 | 統合理解 | 2 (69–70) | 2 (67–68) | 2 (66–67) |
| 13 | 主張理解（長文） | 3 (71–73) | 3 (69–71) | 3 (68–70) |
| 14 | 情報検索 | 2 (74–75) | 2 (72–73) | 2 (71–72) |
| | **Total** | **75** | **73** | **72** |

When the change happened (seen in the answer keys):

1. 2018.07 is the last 75-item paper. Its key runs to (75), and 問題3 has 5 items.
2. 2018.12 is the first paper with 3 語形成 items. Its key runs to (73). 問題11 still has 9 items (58–66).
3. 2019.07 has the same 73-item layout as 2018.12.
4. 2019.12 is the first 72-item paper. 問題11 has 8 items (58–65).
5. 2020.12 and 2021.7 have the same 72-item layout as 2019.12.

So the 語形成 cut (5 → 3) came in **2018.12**. The 中文 cut (9 → 8) came in **2019.12**. Other agents report that the N2 workbooks use 75 items (語形成 5, 中文 9). That matches Layout A, the format before 2018.12.

The listening part also changed at 2018.12. The 2011.07 key shows 聴解 問題1 5 / 問題2 6 / 問題3 5 / 問題4 11 / 問題5 4 items (the 2010.07 key shows 問題4 12). The 2018.12 and 2019.x keys show 5 / 5 / 5 / 11 / 4. Listening content is out of scope.

中文 passage split in Layout C: 2019.12 is 3 + 3 + 2. 2021.7 is 3 + 2 + 3. So the passage with 2 questions is not always the last one.

The scoring sheet `N2考试得分算法.jpg` (a Chinese school's estimate, not official) uses Layout A counts: 問題3 5 items, 問題11 9 items. It also says: 問題1–5, 7–9 = 1 point per item, 問題6 (it labels this the ★ type, a mistake in the sheet; it gives 2 points × 5), 問題10 2 × 5, 問題11 2 points for the first 2 questions of each passage and 3 points for the last, 問題12 3 × 2, 問題13 4 × 3, 問題14 4 × 2. The sheet itself says item counts change by year. The time guide `N2考试注意事项.jpg` gives 105 min for 言語知識・読解 and 50 min for 聴解 (155 min in all).

### 2.2 Paper by paper

"Key" means the item range came from the answer key. "Paper" means it came from the 問題 headers and item numbers in the paper.

| Paper | Layout | Source of the count | Notes |
|---|---|---|---|
| 2010.07 | A (75) | key (`2010年7月 N2真题答案.doc`) + paper | 問題9 header has no 「文章全体の内容を考えて」. |
| 2010.12 | A (75) | paper (items 11–15, 16–22, 60–68, 74–75 present) | Answer doc not readable (images). |
| 2011.07 | A (75) | key + paper (pages 2, 3, 6, 14 viewed) | 問題9 header has no 「文章全体の内容を考えて」. ★ in slot 3 in all 5 items. |
| 2011.12 | A (75) | key | Reprint error: the 問題14 header names a job seminar, but the page is a museum-visit notice. |
| 2012.07 | A (75) | key | 問題14 header is cut short in the reprint. |
| 2012.12 | A (75) | key | |
| 2013.07 | A (75) | key | 問題12 header names a topic ("学校での勉強"). |
| 2013.12 | A (75) | key | Same 問題12 header text as 2013.07 (reprint copy). |
| 2014.07 | A (75) | key | Same 問題12 header again, but the texts are about robots. 問題9 carries a reading-type header by mistake. |
| 2014.12 | A (75) | key | |
| 2015.07 | A (75) | key | |
| 2015.12 | A (75) | key | |
| 2016.07 | A (75) | key | |
| 2016.12 | A (75) | key | |
| 2017.07 | A (75) | key | |
| 2017.12 | A (75) | key | |
| 2018.07 | A (75) | key | |
| 2018.12 | B (73) | key (viewed) | First paper with 語形成 3. |
| 2019.07 | B (73) | key (viewed) | |
| 2019.12 | C (72) | key (viewed) + paper | 中文 3+3+2. |
| 2020.12 | C (72) | paper (recalled) | 語形成 3 (11–13), 文脈規定 ends at 20, 中文 58–65, 主張 68–70. Source marks 問題9 and 問題14 as missing. |
| 2021.7 | C (72) | paper + partial key | 語形成 3, 問題9 = 48–52, 中文 3+2+3 (item 62 ends passage 2). |

---

## 3. Header wordings seen

These are the 問題 instruction sentences in the post-2010 papers. Where the papers differ, the table lists each form.

| 問題 | Wording (most common form) | Variation seen |
|---|---|---|
| 1 | ＿＿＿の言葉の読み方として最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 2 | ＿＿＿の言葉を漢字で書くとき、最もよいものを1・2・3・4から一つ選びなさい。 | 2010.12 and 2011.12 reprints write 「ひとつ」. |
| 3 | （　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 | Same text as 問題4. |
| 4 | （　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 5 | ＿＿＿の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。 | none |
| 6 | 次の言葉の使い方として最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 7 | 次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 8 | 次の文の ★ に入る最もよいものを、1・2・3・4から一つ選びなさい。 | Papers print a 「（問題例）」 worked example under the header. |
| 9 | 次の文章を読んで、文章全体の内容を考えて、[50]から[54]の中に入る最もよいものを、1・2・3・4から一つ選びなさい。 | 2010.07 and 2011.07 have no 「文章全体の内容を考えて」. Layout B/C use 48 から 52. |
| 10 | 次の(1)から(5)の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 11 | 次の(1)から(3)の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 12 | 次のAとBの文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 | Two other forms: (a) 「次のAとBは〔topic〕について書かれた文章である。AとBの両方を読んで、…」 (2010.07, 2012.07, 2013.07, 2013.12, 2014.07, 2014.12, 2018.12); (b) 「後ろの問に」 in place of 「後の問いに」 (2010.12, 2011.12, 2019.07, 2019.12 reprints). 2011.07 writes 「後の問に」. |
| 13 | 次の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 | none |
| 14 | 右のページは、〔genre〕である。下の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 | Genre phrase changes every paper (see section 5). |

Notes:

- Every header in every paper keeps the frame 「最もよいものを、1・2・3・4から一つ選びなさい」. The app can use this frame for all 14 types.
- The 問題9 blank label is the item number in a box (＿50＿). The header names the first and last item numbers.
- 問題9 and 問題10–13 texts often start with an intro line 「以下は、…である。」 (see section 5).

---

## 4. Distractor patterns per type

Evidence: 2010.07 and 2010.12 (clean text), 2011.07 and 2019.12 (viewed pages), and OCR of all other papers. Examples below are invented in the same shape.

### 4.1 漢字読み (問題1, 5 items)

Seen shapes (2010.07, 2010.12, 2011.07, 2011.12, 2021.7):

- **2×2 grid on 音読み.** The most common shape for compounds. Features: long vowel (ちょう/ちょ, きゅう/きゅ), small っ (しっ/し, みっ/み), voicing (き/ぎ), and a near on-reading (せい/さい, せつ/さつ). Invented: 調査 → ちょうさ / ちょさ / ちょうざ / ちょざ.
- **Voicing only, single feature + other kanji reading.** Invented: 記録 → きろく / ぎろく / きりょく / ぎりょく.
- **Same okurigana, other real verb.** Invented: 譲った → ゆずった / まもった / たよった / うばった.
- **Kun-reading noun with 3 real nouns.** Invented: 港 → みなと / はやし / いずみ / ふもと.
- **熟字訓 or special reading.** Invented: 眼鏡 → めがね / がんきょう / めかね / がんけい.
- Count in the 5 items of a paper: 2–3 compound items (grid shape), 2 verb or adjective items (same-okurigana shape), 0–1 noun or special item. This confirms the rules file.

### 4.2 表記 (問題2, 5 items)

- **2×2 grid of look-alike or same-reading kanji.** Invented: 証明 → 証明 / 正明 / 証命 / 正命. 構造 → 構造 / 講造 / 構増 / 講増.
- **Same okurigana, related kanji.** Invented: 招いた → 招いた / 呼いた / 迎いた / 請いた.
- **Same phonetic part, 4 kanji.** New shape, not in the rules file. All 4 kanji share one component and one reading. Invented: 晴天 → 晴天 / 清天 / 請天 / 精天.
- **Same first kanji, 4 real compounds.** Also new. Distractors are real words (or near-words) with the same first kanji but another reading. Invented: いてん → 移転 / 移動 / 移住 / 移行.

### 4.3 語形成 (問題3: 5 items before 2018.12, 3 items after)

- 4 single-kanji affixes with a related meaning. Only one forms the fixed word.
- Prefix and suffix items are mixed. In 2011.07 there was 1 suffix item and 4 prefix items. Invented: スポーツ（界） → 界 / 圏 / 層 / 帯. （準）決勝 → 準 / 副 / 次 / 後. （非）公開 → 不 / 未 / 無 / 非.
- The 不 / 未 / 無 / 非 set appears again and again (2011.07, 2021.7 and others). It is the most reusable distractor set for a generator.
- Kana suffixes also appear (2011.12: a kana suffix in a time expression, choices of the shape かけ / ぬけ / おき / あき).

### 4.4 文脈規定 (問題4, 7 items)

- **Same first kanji.** Invented: 発達 / 発展 / 発生 / 発行.
- **Same last kanji or suffix.** Invented: 厚み / 丸み / 赤み / 温かみ.
- **Sound family of mimetic words.** Invented: ころころ / ごろごろ / こつこつ / ごつごつ.
- **Same semantic field.** Invented: 調査 / 観察 / 実験 / 測定. Katakana loanwords: スケジュール / メニュー / ルール / マナー.
- **Same verb form.** All choices in て-form: ふさがって / ちぢんで / ゆるんで / ほどけて.
- In a 7-item set there are usually 3–4 kanji nouns, 1–2 verbs, 1 adverb or mimetic word, and 0–1 katakana word.

### 4.5 言い換え類義 (問題5, 5 items)

- Same form, different meaning. One choice is often an opposite. Invented: 改善する → よくする / 悪くする / 変えない / 続ける.
- Katakana target with 4 kanji words. Invented: トラブル → 問題 / 計画 / 習慣 / 成功.
- Adverb target with 4 adverbs. Invented: たちまち → すぐに / ゆっくり / ときどき / やっと.

### 4.6 用法 (問題6, 5 items)

- Confirms the rules file. Each wrong sentence uses the target where a near-synonym belongs. Invented for 目標: "the bus 目標 changed at the station" (needs 行き先); "tell me the 目標 for this recipe" (needs 作り方).
- Targets mix kanji nouns, na-adjectives, kanji compound verbs (～出する type), and kana adverbs or verbs.

### 4.7 文法形式の判断 (問題7, 12 items)

- Confirms the rules file: pattern family, 2×2 grid, keigo direction, scene labels in brackets (（会社で）, （電話で）).
- **Permutation of the same morphemes.** New shape. All 4 choices use the same pieces in a different order. Invented: だけのことに / のことだけに / にだけのこと / のことにだけ.
- **2×2 grid on negation and tense inside a fixed ending.** Invented: 行くわけがない / 行かないわけがない / 行ったわけがない / 行かなかったわけがない.
- 3–4 of the 12 items are short dialogues A「…」B「…」.

### 4.8 文の組み立て ★ (問題8, 5 items)

- In 2011.07 the ★ was in slot 3 in all 5 items. In the 2010.07 worked example the ★ was in slot 3 too. Slot 3 is the default at N2. Other slots are rare.
- Pieces include quotation pieces (「…」という), compound particles joined to nouns (を通じて type), and verb phrases.

### 4.9 文章の文法 (問題9, 5 items)

- Intro lines seen: 雑誌のコラム, 留学生の作文 or 留学生が書いた文章 (most common, about 6 papers), a magazine Q&A column, a person biography, a writer's essay.
- Blanks test conjunctions, demonstratives, sentence-end modality and viewpoint, as the rules file says.

---

## 5. Reading (読解)

Lengths are approximate Japanese characters, passage body only (no questions, no （注）). They come from the clean 2010 text and from OCR of the reprints.

| Type | 問題 | Passages × questions | Length per passage | Genres seen | Question styles seen |
|---|---|---|---|---|---|
| 内容理解（短文） | 10 | 5 × 1 | 150–300 | essay extract, business letter or notice with 拝啓/敬具 and a date, company email, product or service notice from a home page, newspaper column | 「筆者の考えに合うのはどれか」, 「～とはどのようなものか」, 「このメール/お知らせで最も伝えたいことは何か」, 「＿＿とあるが、だれが何をするのか」 |
| 内容理解（中文） | 11 | 3 × 3 (Layout A, B); 3+3+2 or 3+2+3 (Layout C) | 500–650 | essay, book extract with （注）, newspaper column | 「①＿＿とあるが、なぜか / どういうことか」, 「筆者によると、～」, last question 「筆者の考えに合うのはどれか」 or 「筆者が言いたいことは何か」 |
| 統合理解 | 12 | 2 texts (A, B) × 2 | 200–300 each | two opinions on one topic (note taking, robots, school study, handling young staff) | 「～について、AとBはどのように述べているか」 (the most frequent first question), 「AとBが共通して述べていることは何か」, 「AとBのどちらの文章にも触れられている点は何か」 |
| 主張理解（長文） | 13 | 1 × 3 | 900–1,100 | opinion essay, often with （中略）, many （注） | 「＿＿とあるが、なぜか」, 「筆者は～をどのようなものだと考えているか」, 「この文章で筆者が最も言いたいことは何か」; once (2010.07) a blank （①） in the text to fill |
| 情報検索 | 14 | 1 page × 2 | 500–1,000 plus tables | moving-company plans, city seminar, refrigerator manual, encyclopedia sales, essay contest call, department-store mail order, BBQ site notice, museum workshop, dormitory entry, hotel, university open course, business school page, international-center poster, rental shop, bicycle parking, culture festival | person + conditions → 「～はどうしたらいいか / どれか」; rule question 「～しなければならないことはどれか」 |

Distractor patterns in reading (seen):

- 情報検索 action choices use a 2×2 grid of two page details. Example shape: "urgent boxes by plan ① or ④" × "the rest by plan ② or ③". Combination choices pair two services (company X plan 1 + company Y plan 3).
- 統合理解 choices use the frame 「Aは～と述べ、Bは～と述べている」. Wrong choices swap A and B or give one text's view to both. This confirms the rules file.
- Short-text "who does what" questions swap the actor (the shop vs. the customer) and the action (hand out vs. answer the survey).

---

## 6. Corrections to the rules file (N2)

| # | Rules file says | Evidence here | Correction |
|---|---|---|---|
| 1 | N2 語形成: "Item count (seen): N2 3." | 2010.07 – 2018.07 (17 papers) have 5 items (11–15). 2018.12 onward have 3. | 語形成 is 5 items before 2018.12, 3 items from 2018.12. Use 3 for the current format. |
| 2 | N2 中文: "3 passages, 8 Q (3+3+2)". | Layouts A and B have 9 (3+3+3). Layout C has 8, but 2021.7 splits it 3+2+3. | 9 before 2019.12. 8 from 2019.12. The 2-question passage can be the 2nd or the 3rd. |
| 3 | N2 total 72; section 6 table N2 total 72. | 75 (2010.07–2018.07), 73 (2018.12, 2019.07), 72 (2019.12–2021.7). | Add a note that N2 had 75 items for most of its history. Workbooks use 75. |
| 4 | Item numbers in section 0 and 2.3: N2 文章の文法 48–52; "Numbering … 1–70". | Layout A uses 50–54 and runs to 75. | Item numbers depend on the layout. A generator must not hard-code 48–52. |
| 5 | 2.3 header: only the 「文章全体の内容を考えて」 form at N2. | 2010.07 and 2011.07 headers have no 「文章全体の内容を考えて」. | Two header forms existed. The longer form is the norm from 2010.12 on. |
| 6 | 3.4 統合理解 header: one form. | Two other forms: 「次のAとBは～について書かれた文章である。AとBの両方を読んで、…」 and the 「後ろの問に」 wording. | Add the topic-intro form. It names the topic in the header. |
| 7 | 1.2 表記 distractor rules list 2×2 grid, same okurigana, look-alike single kanji. | Also seen: 4 kanji with one shared phonetic part (幕/募/暮/墓 shape), and 4 real compounds with the same first kanji. | Add these 2 shapes. |
| 8 | 2.1 文法形式: lists pattern family, 2×2 grid, keigo, modality. | Also seen: the 4 choices are permutations of the same morphemes. | Add "permutation" as a distractor shape. |
| 9 | 2.2 ★: "usually in slot 3 … sometimes 1, 2 or 4 (seen at N1)". | All 5 N2 items in 2011.07 have ★ in slot 3. | At N2 the ★ slot 3 is the strong default. Confirmed, not changed. |
| 10 | 3.3: "N2 has no 長文 in the 2019.12 paper; N2 has 主張理解 instead." | All 22 post-2010 papers: 問題13 is one ~1,000-character text with 3 questions. | Confirmed for every year. N2 never had a separate 長文 type in this folder. |
| 11 | 3.1 short-passage length "N2 200–300". | 150–300 (2010.07 items ranged from about 150 to about 260). | Lower bound is about 150. |
| 12 | 3.2 中文 length "N2 ~500–600". | 500–650. | Small widening. |
| 13 | 3.5 主張 "N2 ~1,000 chars". | 900–1,100. 2010.07 had a blank （①） question in the text. | Add the blank-in-text question style. |
| 14 | 3.6 info-retrieval genres: "culture-festival call for participants (N2)". | 16 different genres (see section 5). Each paper has a different one. | Use a wide genre list. |
| 15 | "Could not read: `N2\2021.7\2021年7月N2真题.pdf` … pages render blank". | MuPDF renders all 33 pages. The pages carry a watermark. The text layer is garbled, so text extraction fails, but the images are fine. | The file is readable. It confirms Layout C (語形成 3, 問題9 48–52, 中文 8). |
| 16 | Section 7: "the 2009.12 2級 answer key shows 文字・語彙 items up to about 65, in groups of 5 (inferred)". | 2000–2009 文字・語彙: 問題I 20 + II 20 + III 10 + IV 5 + V 5 + VI 5 = 65. | Confirmed with exact counts (see section 7). |
| 17 | Section 7: "There was no ★ …, no 統合理解, no 主張理解 and no 情報検索 (inferred)." | No old 2級 paper (1991–2009.12) in this folder has any of these 4 types. | Confirmed. |
| 18 | Section 0: N2 paper is 105 min "(seen)". | The time guide image gives 105 min for 言語知識・読解 and 50 min for 聴解. | Confirmed. |

---

## 7. Pre-2010 papers (old 2級)

Papers in this folder: every year from 1991 to 2008 (one per year, December), plus 2009.07 and 2009.12.

Format differences:

1. Two separate papers: 文字・語彙 (100 points) and 読解・文法 (200 points). Listening was a third paper (100 points).
2. Sections use Roman numerals: 問題Ⅰ–Ⅵ. Each paper restarts at 問題Ⅰ.
3. Items use （1）-style numbers inside each 問題 in 1991–2001. From about 2005, item numbers run on through the 文字・語彙 paper (1–65).
4. Instructions use 「最も適当なものを」 not 「最もよいものを」. Example frame: 「次の文の下線をつけたことばは、どのように読みますか。」
5. 文字・語彙 structure, 2000–2009: Ⅰ 読み 20 items, Ⅱ 表記 20, Ⅲ 文脈 10, Ⅳ meaning description ("次の(1)から(5)は、言葉の意味や使い方を説明したものです…") 5, Ⅴ 用法 5, Ⅵ 類義 5. Total 65.
6. 文字・語彙 structure, 1991–1999: Ⅰ 読み, Ⅱ 表記, Ⅲ 文脈, Ⅳ meaning-description items (10 items in 1991–1997, 5 in 1999). There was no 用法 or 類義 section until 2000.
7. 読解・文法 structure: Ⅰ one long passage with about 7 questions, Ⅱ two or three mid passages with 3 questions each, Ⅲ 4–7 short passages with 1 question each, Ⅳ–Ⅵ grammar fill-in sentences (20 + 10 + 5 or 6 items). Grammar items are single sentences with a blank. There is no ★ type and no text-level grammar type.
8. No 統合理解, no 主張理解, no 情報検索, no 語形成 section.
9. Old 2級 grammar items are good models for 文法形式の判断 distractors (the 4 choices are pattern families, for example an invented set ばかりに / せいで / おかげで / ために). Old reading items are less useful for the post-2010 types.

Use pre-2010 papers only as a pool of vocabulary and grammar targets, not as format models.

---

## What I did not check

- I did not compare each OCR'd reading passage character by character. Passage lengths are approximate.
- I viewed about 15 page images. For the other pages I relied on OCR text. OCR misreads boxed item numbers often, so item counts come from the answer keys, not from the paper OCR.
- The 2010.12 answer table (embedded images in the .doc) did not extract. The paper text alone confirms the 75-item layout.
