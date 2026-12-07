# N1 papers: full read of `Example Tests\N1`

Scope: every file under `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests\N1` (305 files, all subfolders). This file checks and corrects `docs/research/jlpt-question-rules.md` (called "the rules file" below).

Method:

- Text PDFs: `pdftotext`. Legacy `.doc`: `antiword` (2 files needed a raw UTF-16 extraction). `.docx`: `word/document.xml`. `.txt`: GB18030 → UTF-8.
- Scanned PDFs, PDFs with a broken font map (2019.7, 2020.12, 2021.7), images inside `.docx`, and `.jpg` files: rendered with MuPDF and read with the Windows Japanese OCR engine, every page. Pages with key facts (answer keys, section starts) were also viewed as images.
- Listening (聴解) audio, scripts and listening analyses: opened and logged. Content skipped by instruction.
- No question or passage is copied here. All examples are invented or are short labels.

Paper years with a usable paper: 1992–2009 (old 1級, 19 sittings) and 2010.7–2021.7 (new N1, 22 sittings; no 2020.7 paper, the July 2020 test did not take place).

---

## 1. File ledger

Kinds: paper / answer key / analysis (Chinese commentary) / listening / script / other. "Read fully (OCR text)" means every page went through OCR and the author read the text output; OCR text is noisy, so item counts come from answer keys or viewed pages where the OCR text was unclear.

| # | Relative path | Kind | Text or scan | Status |
|---|---|---|---|---|
| 1 | 1992年/1992年听力题目.doc | listening | text (pictures as images) | opened; listening, content skipped |
| 2 | 1992年/1992年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 3 | 1992年/1992年日语能力考试1级真题及答案.doc | paper (文字・語彙 + 聴解 script + 読解・文法 + key) | text | read fully |
| 4 | 1993年/1993年听力.doc | listening | text/images | opened; listening, content skipped |
| 5 | 1993年/1993年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 6 | 1993年/1993年日语能力考试1级真题及答案.doc | paper (文字・語彙 + 聴解 + 読解・文法 + key) | text | read fully |
| 7 | 1994年/1994年听力.doc | listening | text/images | opened; listening, content skipped |
| 8 | 1994年/1994年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 9 | 1994年/1994日语能力考试1级真题及答案.doc | paper (文字・語彙 + 読解・文法 + key) | text | read fully |
| 10 | 1995-2009.12日本语能力测试真题详解N1.pdf | other (book: official 1級 papers 1995–2009.12 with Chinese explanations, 640 pp.) | scan (OCR all pages) | read partly: OCR of all 640 pages (638 have text); contents list, section headers and answer keys per year checked; Chinese explanations not studied |
| 11 | 1995年/1995年听力.doc | listening | text/images | opened; listening, content skipped |
| 12 | 1995年/1995年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 13 | 1995年/1995日语能力考试1级真题及答案.doc | paper (文字・語彙 only + key) | text | read fully |
| 14 | 1996年/1996年听力.doc | listening | text/images | opened; listening, content skipped |
| 15 | 1996年/1996年日语一级听力原文及答案.docx | script | text | opened; listening, content skipped |
| 16 | 1996年/1996日语能力考试1级真题及答案.doc | paper (文字・語彙 only + key) | text | read fully |
| 17 | 1997年/1997年听力.doc | listening | text/images | opened; listening, content skipped |
| 18 | 1997年/1997年日语一级听力原文.doc | script | text | opened; listening, content skipped |
| 19 | 1997年/1997日语能力考试1级真题及答案.doc | paper (文字・語彙 only + key) | text | read fully |
| 20 | 1998年/1998年听力.doc | listening | text/images | opened; listening, content skipped |
| 21 | 1998年/1998年日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 22 | 1998年/1998日语能力考试1级真题及答案.doc | paper (文字・語彙 only + key) | text | read fully |
| 23 | 1999年/1999年听力.doc | listening | text/images | opened; listening, content skipped |
| 24 | 1999年/1999年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 25 | 1999年/1999年日语能力考试1级真题及答案.doc | paper (full + key) | text (legacy WPS .doc; antiword failed, raw UTF-16 extraction) | read partly: the readable runs (about 70%); some blocks garbled |
| 26 | 2000年/2000年听力.doc | listening | text/images | opened; listening, content skipped |
| 27 | 2000年/2000年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 28 | 2000年/2000年日语能力考试1级真题及答案.doc | paper (full + key) | text | read fully |
| 29 | 2001年/2001年听力.doc | listening | text/images | opened; listening, content skipped |
| 30 | 2001年/2001年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 31 | 2001年/2001年日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 32 | 2002年/2002年听力.doc | listening | text/images | opened; listening, content skipped |
| 33 | 2002年/2002年日语一级听力原文.doc | script | text | opened; listening, content skipped |
| 34 | 2002年/2002年日语能力考试1级真题及答案.doc | paper (full + key) | text | read fully |
| 35 | 2003年/2003年听力.doc | listening | text/images | opened; listening, content skipped |
| 36 | 2003年/2003年日语一级听力原文.doc | script | text | opened; listening, content skipped |
| 37 | 2003年/2003年日语能力考试1级真题及答案.doc | paper (full + key with points) | text | read fully |
| 38 | 2004年/2004年听力题目.doc | listening | text/images | opened; listening, content skipped |
| 39 | 2004年/2004年日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 40 | 2004年/2004年日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 41 | 2005年/2005年听力.doc | listening | text/images | opened; listening, content skipped |
| 42 | 2005年/2005年日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 43 | 2005年/2005年日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 44 | 2006年/2006年听力.doc | listening | text/images | opened; listening, content skipped |
| 45 | 2006年/2006年日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 46 | 2006年/2006年日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 47 | 2007年/2007年听力.doc | listening | text/images | opened; listening, content skipped |
| 48 | 2007年/2007年日语一级听力原文.doc | script | images only ([pic]) | opened; listening, content skipped |
| 49 | 2007年/2007年日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 50 | 2008年/2008年日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 51 | 2008年/2008年日语能力考试1级真题及答案.doc | paper (full + key) | text | read fully |
| 52 | 2009年/2009年12月/2009年12月日语一级听力原文及答案.docx | script | text | opened; listening, content skipped |
| 53 | 2009年/2009年12月/2009年12月日语能力考试1级真题及答案.doc | paper (full + key) | text | read fully |
| 54 | 2009年/2009年7月/2009年7月日日语能力考试1级真题及答案.doc | paper (full) | text | read fully |
| 55 | 2009年/2009年7月/2009年7月日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 56 | 2010年/2010年12月/2010.12.N1.docx | paper | text | read fully |
| 57 | 2010年/2010年12月/2010年12月N1听力解析.pdf | listening (analysis) | text | opened; listening, content skipped |
| 58 | 2010年/2010年12月/2010年12月日语n1真题+答案+听力原文解析.doc | paper + key + listening analysis | text | read fully |
| 59 | 2010年/2010年12月/2010年12月日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 60 | 2010年/2010年12月/2010年12月真题解析.doc | other (vocab/grammar analysis, Chinese) | text | read partly: structure and item numbers |
| 61 | 2010年/2010年7月/2010年7月日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 62 | 2010年/2010年7月/2010年7月日语能力考试1级真题及答案.doc | paper | text | read fully |
| 63 | 2010年/2010年7月/2010年7月解析.pdf | answer key / analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 64 | 2011年/2011年12月/2011年12月N1听力解析.pdf | listening (analysis) | text | opened; listening, content skipped |
| 65 | 2011年/2011年12月/2011年12月N1真题听力原文.doc | script | images only | opened; listening, content skipped |
| 66 | 2011年/2011年12月/2011年12月日语一级N1真题及答案.doc | paper | text | read fully |
| 67 | 2011年/2011年12月/2011年12月解析.pdf | analysis (vocab part) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 68 | 2011年/2011年7月/2011年7月日语一级听力原文及答案.docx | script | text | opened; listening, content skipped |
| 69 | 2011年/2011年7月/2011年7月日语能力考试1级真题及答案.doc | paper | text (antiword failed; raw UTF-16 extraction, clean) | read fully |
| 70 | 2011年/2011年7月/2011年7月解析.pdf | paper + analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 71 | 2012年/2012年12月/2012年12月N1真题解析+听力材料(完整版).pdf | analysis + listening (2012.12) | text | read partly: 言語知識/読解 part; listening part skipped |
| 72 | 2012年/2012年12月/2012年12月日语一级听力原文及答案解析.pdf | listening (script + key) | scan (OCR all pages) | opened; listening, content skipped |
| 73 | 2012年/2012年12月/2012年12月日语一级能力测试N1真题 答案.doc | paper | text | read fully |
| 74 | 2012年/2012年7月/2012年7月N1真题解析1~45.pdf | analysis (items 1–45) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 75 | 2012年/2012年7月/2012年7月N1真题阅读解析46~70.pdf | analysis (items 46–70) | text | read fully |
| 76 | 2012年/2012年7月/2012年7月日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 77 | 2012年/2012年7月/2012年7月日语能力考试1级真题及答案.doc | paper | text | read fully |
| 78 | 2013年/2013年12月/2013年12月日语一级听力原文及答案.doc | script | text | opened; listening, content skipped |
| 79 | 2013年/2013年12月/2013年12月日语能力考试1级真题及答案.docx | paper (49 embedded images) | images (OCR all) | read fully (OCR text); structure and answer-key parts checked |
| 80 | 2013年/2013年12月/2013年12月日语能力考试N1真题及详细解析翻译.pdf | paper + key + analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 81 | 2013年/2013年7月/2013年7月N1真题解析_听力原文.pdf | analysis + script | text | read partly: 言語知識/読解 part; listening part skipped |
| 82 | 2013年/2013年7月/2013年7月日语一级听力原文及答案.txt | script | text | opened; listening, content skipped |
| 83 | 2013年/2013年7月/2013年7月日语能力考试1级真题及答案.doc | paper + key | text | read fully |
| 84 | 2014年/2014年12月/2014年12月N1能力考真题(2).docx | paper | text | read fully |
| 85 | 2014年/2014年12月/2014年12月N1解析-1.pdf | analysis (vocab) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 86 | 2014年/2014年12月/2014年12月N1解析-2.pdf | analysis (grammar) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 87 | 2014年/2014年12月/2014年12月N1解析-3.pdf | analysis (reading) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 88 | 2014年/2014年12月/2014年12月N1解析-4听力.pdf | listening (analysis) | scan (OCR all pages) | opened; listening, content skipped |
| 89 | 2014年/2014年7月/2014年07月日语能力考N1真题听力原文及答案.doc | script | text | opened; listening, content skipped |
| 90 | 2014年/2014年7月/2014年7月N1真题及答案.docx | paper + key | text | read fully |
| 91 | 2014年/2014年7月/2014年7月N1解析-1.pdf | analysis (vocab) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 92 | 2014年/2014年7月/2014年7月N1解析-2.pdf | analysis (grammar) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 93 | 2014年/2014年7月/2014年7月N1解析-3.pdf | analysis (reading) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 94 | 2015.07/2015-7真题.pdf | paper | text | read fully |
| 95 | 2015.07/2015-7答案.pdf | answer key | text | read fully |
| 96 | 2015.07/2015年7月日语能力考试1级真题+听力原文及答案解析.doc | paper + script + key | text | read fully |
| 97 | 2015.07/2015年一级7月听力原文.pdf | script | scan (OCR all pages) | opened; listening, content skipped |
| 98 | 2015.07/词汇语法阅读解析/2015年7月日语真题解析.pdf | analysis (vocab/grammar/reading) | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 99 | 2015.12/2015年12月n1听力原文.pdf | script | scan (OCR all pages) | opened; listening, content skipped |
| 100 | 2015.12/2015年12月日语N1真题及答案.docx | paper + key | text | read fully |
| 101 | 2015.12/2015年12月日语能力考一级N1真题解析：听力.pdf | listening (analysis) | scan (OCR all pages) | opened; listening, content skipped |
| 102 | 2015.12/2015年12月日语能力考一级N1真题解析：读解.pdf | analysis (reading commentary, 1 p.) | scan (OCR all pages) | read fully |
| 103 | 2016.07/2016.07.N1.docx | paper | text | read fully |
| 104 | 2016.07/2016年7月n1答案解析.pdf | answer key + analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 105 | 2016.12/2016年12月N1听力原文.pdf | script | text | opened; listening, content skipped |
| 106 | 2016.12/N1能力考试计算方法.xlsx | other (score calculator .xlsx) | text (sharedStrings) | read fully |
| 107 | 2016.12/真题+音频/2016.12.N1.pdf | paper | text | read fully |
| 108 | 2016.12/答案/2016年12月N1听解答案.jpg | answer key (listening) | image (OCR) | opened; listening, content skipped |
| 109 | 2016.12/答案/2016年12月N1文字词汇答案.jpg | answer key (vocab) | image (OCR) | read fully |
| 110 | 2016.12/答案/2016年12月N1文法答案.jpg | answer key (grammar) | image (OCR) | read fully |
| 111 | 2016.12/答案/2016年12月N1读解答案.jpg | answer key (reading) | image (OCR) | read fully |
| 112 | 2016.12/解析/2016年12月N1文字词汇解析01.jpg | analysis (vocab) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 113 | 2016.12/解析/2016年12月N1文字词汇解析02.jpg | analysis (vocab) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 114 | 2016.12/解析/2016年12月N1文字词汇解析03.jpg | analysis (vocab) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 115 | 2016.12/解析/2016年12月N1文字词汇解析04.jpg | analysis (vocab) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 116 | 2016.12/解析/2016年12月N1文法解析05.jpg | analysis (grammar) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 117 | 2016.12/解析/2016年12月N1文法解析06.jpg | analysis (grammar) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 118 | 2016.12/解析/2016年12月N1文法解析07.jpg | analysis (grammar) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 119 | 2016.12/解析/2016年12月N1读解解析10.jpg | analysis (reading) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 120 | 2016.12/解析/2016年12月N1读解解析11-12.jpg | analysis (reading) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 121 | 2016.12/解析/2016年12月N1读解解析13.jpg | analysis (reading) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 122 | 2016.12/解析/2016年12月N1读解解析8.jpg | analysis (reading) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 123 | 2016.12/解析/2016年12月N1读解解析9.jpg | analysis (reading) | image (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 124 | 2017.07/2017.07.N1.pdf | paper | text | read fully |
| 125 | 2017.07/2017.07.N1听力原文.pdf | script | text | opened; listening, content skipped |
| 126 | 2017.07/2017.07.N1词汇解析.pdf | analysis (vocab) | text | read fully |
| 127 | 2017.07/2017.07.N1语法解析.pdf | analysis (grammar) | text | read fully |
| 128 | 2017.07/2017.07.N1阅读解析.pdf | analysis (reading) | text | read fully |
| 129 | 2017.07/N1听解答案.jpg | answer key (listening) | image (OCR) | opened; listening, content skipped |
| 130 | 2017.07/N1文字词汇答案.jpg | answer key (vocab) | image (OCR) | read fully |
| 131 | 2017.07/N1文法答案.jpg | answer key (grammar) | image (OCR) | read fully |
| 132 | 2017.07/N1读解答案.jpg | answer key (reading) | image (OCR) | read fully |
| 133 | 2017.12/2017年12月N1真题.pdf | paper | text | read fully |
| 134 | 2017.12/2017年12月N1真题解析（截取版）.pdf | analysis (excerpt) | text | read fully |
| 135 | 2017.12/2017年12月N1真题解析版.pdf | paper + analysis | text | read partly: paper and vocab/grammar analysis; listening analysis skipped |
| 136 | 2018/2018.07/1. 真题 2018年7月 N1.pdf | paper | scan (OCR all pages) | read fully (OCR) + pages 2, 5–6 viewed |
| 137 | 2018/2018.07/2. 答案 + 解析 + 听力 2018年7月 N1.pdf | answer key + analysis + script | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 138 | 2018/2018.12/18年12月N1真题.pdf | paper + key | scan (OCR all pages) | read fully (OCR) + key page 26 viewed |
| 139 | 2018/2018.12/2018年12月日语能力考N1真题-解析.pdf | analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 140 | 2018/2018.12/N1答案.docx | answer key (2 images) | images (OCR) | read fully |
| 141 | 2019.12/2019年12月N1听力原文.pdf | script | scan (OCR all pages) | opened; listening, content skipped |
| 142 | 2019.12/N1-2019-12（1套）/听力.doc | listening | text/images | opened; listening, content skipped |
| 143 | 2019.12/N1-2019-12（1套）/听力解析.doc | listening (analysis) | text | opened; listening, content skipped |
| 144 | 2019.12/N1-2019-12（1套）/词汇+语法.doc | paper (言語知識) | text | read fully |
| 145 | 2019.12/N1-2019-12（1套）/词汇语法解析.doc | analysis (vocab/grammar) | text | read fully |
| 146 | 2019.12/N1-2019-12（1套）/阅读.docx | paper (full text incl. 言語知識 + 読解) | text | read fully |
| 147 | 2019.7/2019年7月N1真题及答案.pdf | paper + key | text (font-garbled) + scan (OCR all pages, key pages viewed) | read fully (OCR) + pages 9, 27 checked |
| 148 | 2019.7/2019年7月N1答案+解析+听力原文.pdf | answer key + analysis + script | text (partly) + scan (OCR) | read fully (OCR text); structure and answer-key parts checked |
| 149 | 2019.7/2019年7月日语能力考试N1真题及详细解析翻译.pdf | analysis + translation | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 150 | 2020.12/2020年12月N1真题.pdf | paper + key | text (font-garbled) + scan (OCR all pages, key pages viewed) | read fully (OCR) + pages 11, 26 viewed |
| 151 | 2020.12/2020年12月N1真题及解析.pdf | paper + analysis | scan (OCR all pages) | read fully (OCR text); structure and answer-key parts checked |
| 152 | 2020.12/2020年12月日语等级考试一级N1真题解析：听力.pdf | listening (analysis) | scan (OCR all pages) | opened; listening, content skipped |
| 153 | 2021.7/2021.7/2021年7月N1真题(1)_Password_Removed.pdf | paper (identical copy of 2021.7 paper; OCR text identical) | text (font-garbled) + scan (OCR all pages, key pages viewed) | read fully (OCR); duplicate |
| 154 | 2021.7/2021.7/答案解析1.jpg | analysis (vocab), phone screenshot; md5 = 2021.7/答案解析1.jpg | image (too tall for OCR; viewed) | read fully (viewed as image) |
| 155 | 2021.7/2021.7/答案解析2.jpg | analysis (grammar), phone screenshot; md5 = 2021.7/答案解析2.jpg | image (viewed) | read fully (viewed as image) |
| 156 | 2021.7/2021年7月N1真题(1).pdf | paper (page header wrongly says N2) | text (font-garbled) + scan (OCR all pages, key pages viewed) | read fully (OCR) + pages 8–10 viewed |
| 157 | 2021.7/2021年7月N1真题听力原文.pdf | script | scan (OCR all pages) | opened; listening, content skipped |
| 158 | 2021.7/mmexport1635429314308.jpg | answer key (all sections) | image (viewed) | read fully |
| 159 | 2021.7/答案解析1.jpg | analysis (vocab), phone screenshot | image (viewed) | read fully (viewed as image) |
| 160 | 2021.7/答案解析2.jpg | analysis (grammar), phone screenshot | image (viewed) | read fully (viewed as image) |
| 161 | N1答题卡.pdf | other (blank answer sheet) | scan (OCR all pages) | read fully |
| 162 | 1992年/1992年N1 听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 163 | 1993年/1993年N1 听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 164 | 1994年/1994-1级听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 165 | 1995年/1995年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 166 | 1996年/1996年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 167 | 1997年/1997年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 168 | 1998年/1998年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 169 | 1999年/1999年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 170 | 2000年/2000年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 171 | 2001年/2001年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 172 | 2002年/2002年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 173 | 2003年/2003年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 174 | 2004年/2004年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 175 | 2005年/2005年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 176 | 2006年/2006年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 177 | 2007年/2007年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 178 | 2008年/2008年1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 179 | 2009年/2009年12月/2009年12月1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 180 | 2009年/2009年7月/2009年7月1级真题.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 181 | 2010年/2010年12月/2010年12月N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 182 | 2010年/2010年7月/2010年7月 N1听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 183 | 2011年/2011年12月/2011年12月N1 听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 184 | 2011年/2011年7月/2011年7月N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 185 | 2012年/2012年12月/2012年12月N1 听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 186 | 2012年/2012年7月/2012年7月N1听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 187 | 2013年/2013年12月/2013年12月N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 188 | 2013年/2013年7月/2013年7月N1 听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 189 | 2014年/2014年12月/2014年12月日语N1听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 190 | 2014年/2014年7月/2014年07月日语能力考N1真题听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 191 | 2015.07/2015年7月.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 192 | 2015.12/2015年12月N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 193 | 2016.07/2016.07.N1.MP3/001.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 194 | 2016.07/2016.07.N1.MP3/002.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 195 | 2016.07/2016.07.N1.MP3/003.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 196 | 2016.07/2016.07.N1.MP3/004.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 197 | 2016.07/2016.07.N1.MP3/005.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 198 | 2016.07/2016.07.N1.MP3/006.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 199 | 2016.07/2016.07.N1.MP3/007.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 200 | 2016.07/2016.07.N1.MP3/008.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 201 | 2016.07/2016.07.N1.MP3/009.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 202 | 2016.07/2016.07.N1.MP3/010.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 203 | 2016.07/2016.07.N1.MP3/011.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 204 | 2016.07/2016.07.N1.MP3/012.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 205 | 2016.07/2016.07.N1.MP3/013.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 206 | 2016.07/2016.07.N1.MP3/014.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 207 | 2016.07/2016.07.N1.MP3/015.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 208 | 2016.07/2016.07.N1.MP3/016.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 209 | 2016.07/2016.07.N1.MP3/017.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 210 | 2016.07/2016.07.N1.MP3/018.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 211 | 2016.07/2016.07.N1.MP3/019.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 212 | 2016.07/2016.07.N1.MP3/020.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 213 | 2016.07/2016.07.N1.MP3/021.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 214 | 2016.07/2016.07.N1.MP3/022.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 215 | 2016.07/2016.07.N1.MP3/023.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 216 | 2016.07/2016.07.N1.MP3/024.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 217 | 2016.07/2016.07.N1.MP3/025.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 218 | 2016.07/2016.07.N1.MP3/026.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 219 | 2016.07/2016.07.N1.MP3/027.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 220 | 2016.07/2016.07.N1.MP3/028.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 221 | 2016.07/2016.07.N1.MP3/029.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 222 | 2016.07/2016.07.N1.MP3/030.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 223 | 2016.07/2016.07.N1.MP3/031.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 224 | 2016.07/2016.07.N1.MP3/032.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 225 | 2016.07/2016.07.N1.MP3/033.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 226 | 2016.07/2016.07.N1.MP3/034.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 227 | 2016.07/2016.07.N1.MP3/035.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 228 | 2016.07/2016.07.N1.MP3/036.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 229 | 2016.07/2016.07.N1.MP3/037.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 230 | 2016.12/真题+音频/2016.12.N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 231 | 2017.07/2017.07.N1.mp3/1-1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 232 | 2017.07/2017.07.N1.mp3/1-2.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 233 | 2017.07/2017.07.N1.mp3/1-3.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 234 | 2017.07/2017.07.N1.mp3/1-4.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 235 | 2017.07/2017.07.N1.mp3/1-5.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 236 | 2017.07/2017.07.N1.mp3/1-6.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 237 | 2017.07/2017.07.N1.mp3/2-1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 238 | 2017.07/2017.07.N1.mp3/2-2.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 239 | 2017.07/2017.07.N1.mp3/2-3.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 240 | 2017.07/2017.07.N1.mp3/2-4.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 241 | 2017.07/2017.07.N1.mp3/2-5.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 242 | 2017.07/2017.07.N1.mp3/2-6.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 243 | 2017.07/2017.07.N1.mp3/3-1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 244 | 2017.07/2017.07.N1.mp3/3-2.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 245 | 2017.07/2017.07.N1.mp3/3-3.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 246 | 2017.07/2017.07.N1.mp3/3-4.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 247 | 2017.07/2017.07.N1.mp3/3-5.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 248 | 2017.07/2017.07.N1.mp3/3-6.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 249 | 2017.07/2017.07.N1.mp3/4-01.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 250 | 2017.07/2017.07.N1.mp3/4-02.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 251 | 2017.07/2017.07.N1.mp3/4-03.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 252 | 2017.07/2017.07.N1.mp3/4-04.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 253 | 2017.07/2017.07.N1.mp3/4-05.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 254 | 2017.07/2017.07.N1.mp3/4-06.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 255 | 2017.07/2017.07.N1.mp3/4-07.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 256 | 2017.07/2017.07.N1.mp3/4-08.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 257 | 2017.07/2017.07.N1.mp3/4-09.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 258 | 2017.07/2017.07.N1.mp3/4-10.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 259 | 2017.07/2017.07.N1.mp3/4-11.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 260 | 2017.07/2017.07.N1.mp3/4-12.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 261 | 2017.07/2017.07.N1.mp3/4-13.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 262 | 2017.07/2017.07.N1.mp3/5-1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 263 | 2017.07/2017.07.N1.mp3/5-2.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 264 | 2017.07/2017.07.N1.mp3/5-3.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 265 | 2018/2018.07/3. 听力 2018年7月 N1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 266 | 2018/2018.12/2018年12月N1听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 267 | 2019.12/2019年12月日语N1听力音频.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 268 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 1番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 269 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 2番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 270 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 3番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 271 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 4番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 272 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 5番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 273 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题1 6番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 274 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 1番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 275 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 2番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 276 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 3番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 277 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 4番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 278 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 5番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 279 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题2 6番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 280 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 1番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 281 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 2番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 282 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 3番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 283 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 4番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 284 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 5番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 285 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题3 6番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 286 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 10番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 287 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 11番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 288 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 12番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 289 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 13番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 290 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 1番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 291 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 2番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 292 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 3番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 293 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 4番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 294 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 5番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 295 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 6番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 296 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 7番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 297 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 8番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 298 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题4 9番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 299 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 1番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 300 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 2番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 301 | 2019.12/N1-2019-12（1套）/2019年12月N1听力音频/问题5 3番.m4a | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 302 | 2019.7/2019年7月N1听力.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 303 | 2020.12/N1-2020.12.mp3 | listening (audio) | audio (m4a/mp4) | opened (file type checked); content skipped by instruction |
| 304 | 2021.7/2021.7.n1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |
| 305 | 2021.7/2021.7/2021.7.n1.mp3 | listening (audio) | audio (mp3) | opened (file type checked); content skipped by instruction |

Totals: 305 files. 161 non-audio files, 144 audio files (mp3/m4a).

---

## 2. Per-paper table (new format, 2010.7–2021.7)

Type names: 漢字読み (kanji reading), 文脈規定 (word in context), 言い換え (paraphrase), 用法 (usage), 文法形式 (grammar form), 組み立て (★ sentence building), 文章の文法 (grammar in a text), 短文 / 中文 / 長文 (short / mid / long reading), 統合 (A and B), 主張 (claim, long), 情報検索 (information retrieval).

Every new-format paper has the same 13 問題 in the same order. N1 never has 表記 or 語形成 (confirmed in all 22 papers).

| Paper | 1 漢字読み | 2 文脈規定 | 3 言い換え | 4 用法 | 5 文法形式 | 6 組み立て | 7 文章の文法 | 8 短文 | 9 中文 | 10 長文 | 11 統合 | 12 主張 | 13 情報検索 | Total | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2010.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 (3+3+3)ᵃ | 4 | **3** | 4 | 2 | **71** | text |
| 2010.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | **3** | 4 | 2 | **71** | text |
| 2011.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2011.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2012.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2012.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2013.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text + key |
| 2013.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | OCR + key |
| 2014.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2014.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 (3+3+3) | 4 | 2 | 4 | 2 | 70 | text |
| 2015.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text + key |
| 2015.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2016.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 (3+3+3) | 4 | 2 | 4 | 2 | 70 | text |
| 2016.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text + key |
| 2017.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text + key |
| 2017.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | text |
| 2018.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4ᵇ | 2ᵇ | 70ᵇ | OCR + key |
| 2018.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | OCR + key (viewed) |
| 2019.7 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | 9 | 4 | 2 | 4 | 2 | 70 | OCR + key |
| 2019.12 | 6 | 7 | 6 | 6 | 10 | 5 | 5 | 4 | **8** (3+3+2) | 4 | 2 | 4 | 2 | **69** | text |
| 2020.12 | 6 | 7 | 6 | 6 | 10 | 5 | **4** | 4 | 9 | **3** | 2 | 4 | 2 | **68** | key (viewed) + pages viewed |
| 2021.7 | 6 | 7 | 6 | 6 | 10 | 5 | **4** | 4 | 9ᶜ | 4 | 2 | 4 | 2 | **69** | key (viewed) + pages viewed |

Notes:

- ᵃ In the 2010.7 text, item 58 lost its number in extraction. The sequence 50–57, 59 shows that 58 exists.
- ᵇ 2018.7: the OCR text of the key shows numbers up to 69. The paper pages show the standard layout. The 問題12/13 split is inferred from the standard layout.
- ᶜ 2021.7: the key prints 45–51 on the 問題8 row and 52–57 on the 問題9 row. This is a row-width effect. The paper page shows that 問題8 starts at 45 with 4 short texts (1)–(4). So 問題8 = 45–48 and 問題9 = 49–57.
- Item numbering is continuous from 1 to the end of 問題13 in every paper. When 問題7 has 4 blanks, all later numbers shift down by one (2020.12: 問題8 starts at 45).
- Listening is not counted. For reference only: the 2020.12 and 2021.7 keys show 聴解 問題1–5 = 6/7/6/13/3 items.

---

## 3. Header wordings (exact) and variation

Exact standard wordings (2010.12–2019.7 printed papers). Underline is shown as ＿＿＿.

| 問題 | Header |
|---|---|
| 1 | ＿＿＿の言葉の読み方として最もよいものを、1・2・3・4から一つ選びなさい。 |
| 2 | （　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 |
| 3 | ＿＿＿の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。 |
| 4 | 次の言葉の使い方として最もよいものを、1・2・3・4から一つ選びなさい。 |
| 5 | 次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 |
| 6 | 次の文の＿★＿に入る最もよいものを、1・2・3・4から一つ選びなさい。 |
| 7 | 次の文章を読んで、文章全体の趣旨を踏まえて、41から45の中に入る最もよいものを、1・2・3・4から一つ選びなさい。 |
| 8 | 次の(1)から(4)の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |
| 9 | 次の(1)から(3)の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |
| 10 | 次の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |
| 11 | 次のAとBの文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |
| 12 | 次の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |
| 13 | 右のページは、〈施設・団体〉の〈文書の種類〉である。下の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 |

Variation seen:

1. **問題7, phrase "文章全体の趣旨を踏まえて".**
   - 2010.7 and 2012.12: no phrase ("次の文章を読んで、41から45の中に入る…").
   - 2010.12–2018.7 (except 2012.12): "文章全体の趣旨を踏まえて".
   - 2019.12: "文章全体の内容を考えて".
   - 2021.7: "文章全体の趣旨を踏まえて、41から44の中に入る…" (viewed on the page).
   - 2018.12 and 2020.12 (recalled papers by one school): no phrase. These papers are rebuilt from memory, so their header text is weak evidence.
2. **問題11.** 2010.7 and 2010.12: "次のAとBの意見文を読んで…". 2011.7: "次のAとBは、子どもが～についての専門家の意見である。後の問いに…". 2012.12: "AとBの両方を読んで…". From 2011.12 on: "次のAとBの文章を読んで…".
3. **問題13.** The first words are "右のページは" in most papers. 2016.7 uses "下のページは". The second clause names the document, for example: 美術コンクールの作品募集の案内 (2010.7), 留学生向けの奨学金募集の案内 (2010.12; "次のページは"), 大学の掲示板にはってあったアルバイト情報 (2011.7), コンテストの案内 (2011.12), 英語講座の案内 (2012.7), 劇場の友の会の案内 (2012.12), 病院の健康診断 (2013.7), 市民農園の利用者募集 (2013.12), クレジットカードの入会案内 (2014.7, 2014.12), 大学の就職支援行事の案内 (2015.7), 博物館の友の会入会案内 (2015.12), 市役所の学生レポーター募集 (2016.7), 証明書発行の案内 (2017.12), 農業公園のボランティア募集 (2018.7).
4. **Copied headers in typed or recalled papers.** Several typed papers reuse the 問題13 header of another year. The body text shows a different document:
   - 2016.12 and 2017.7 PDFs: header text of 2016.7 (学生レポーター). Bodies: library services (2016.12), a sports gym plan (2017.7).
   - 2021.7: header text of 2018.7 (農業公園). Body: concert-hall season tickets.
   - 2019.12 `阅读.docx`: header "博物館の催し物のお知らせ". Body: a grant (助成) application notice.
   Do not take header wording from a typed or recalled paper as fact. Use scans of printed papers.
5. **Choice separators.** Printed papers use "1・2・3・4". Some typed versions use "1、2、3、4" or "1．2．3．4". This is a typing artifact.
6. **Typos in typed versions** (not real variation): "意見が最も近い" (2011.12 問題3), "次の読み方として" (2011.12 問題4), "次の文書を読んで" (2017.12 問題7), "次に文章を読んで" (2017.12 問題12).
7. **Listening headers** (logged only): 問題1 "まず質問を聞いてください。それから話を聞いて…", 問題2 "…せんたくしを読んでください。読む時間があります。…", 問題3/4 "問題用紙に何も印刷されていません", 問題5 "長めの話を聞きます。この問題には練習はありません。" Unchanged 2010–2021.

---

## 4. Distractor patterns per type

### 4.1 漢字読み (問題1)

Counted in 16 text papers (2010.7–2019.12), 96 items:

| Pattern | Items | Share |
|---|---|---|
| On-reading compound, choices vary 1 or 2 sound features (grid) | 60 | 63% |
| Kun-reading verb / adjective / noun, choices are other real words of the same shape | 36 | 37% |

- Every paper has **2 or 3 kun items** and **3 to 5 on items**. No paper has 6 on items.
- Of the 60 on items, about three quarters are a strict 2×2 grid (2 features, 4 combinations). The features are: dakuten (た/だ, か/が, ふ/ぶ, は/ぱ), long vowel (しゅ/しゅう, こ/こう, ゆ/ゆう, ろ/ろう), small っ (かっ/かく, ふっ/ふく), yōon (りょ/ろ, しゅ/しょ), and a wrong on-reading of one kanji (せき/あと, ばく/ぼう).
- The other 15 on items keep one kanji fixed and change the other kanji to 3 other on-readings (invented shape: 契約 → けいやく / せいやく / こうやく / ようやく).
- **On/kun grid**: in 6 items a compound mixes on and kun. The grid then crosses on and kun readings of the same kanji (invented shape: 手順 → てじゅん / しゅじゅん / てずん / しゅずん). Seen with 本筋, 手薄, 手際, 跡地, 相場.
- **熟字訓 / special readings**: 心地, 指図, 名誉 type. The grid then uses a plausible regular reading and a dakuten swap.
- Kun items: the 3 distractors are real words with the same okurigana and the same inflection, often near in meaning (invented: 拒んで → こばんで / うらんで / おがんで / にくんで). In 3 of 36 kun items, the distractors are **non-words** built from wrong readings of the same kanji (invented: 費やす type → ひやした / ついやした / ひいやした).
- Adjectives in -やか / -らか get 3 other -やか adjectives (seen 3 times: 健やか, 華やか, 愚か type).

### 4.2 文脈規定 (問題2)

Sampled 21 items (2015.7, 2015.12, 2017.7):

- Per paper, about 3 kanji nouns (often する-nouns), 1 katakana word, 1–2 verbs, 1 adverb or onomatopoeia, 1 adjective.
- All 4 choices share the part of speech and form. Katakana items use 4 katakana words; one paper used katakana adverbs with に (invented: ～に → シンプルに / ストレートに / クリアに / コンスタントに).
- Single-kanji noun items exist (invented: 彼には（　）はない → 悪 / 非 / 苦 / 没).
- Kanji-compound distractors often share one kanji or one semantic field with the answer (confirms the rules file).

### 4.3 言い換え (問題3)

Sampled 18 items (same 3 papers):

- Targets: kanji compounds (about 9), adverbs and mimetic words (about 5), verbs/expressions (about 4).
- Choices can be a **phrase**, not one word (invented: むっとした → 怒ったような顔をした).
- 3 of 18 items pair a kanji word with katakana (invented: 助言 → アドバイス; クレーム → 苦情).
- Distractors are grammatical in the slot and differ in meaning. One distractor is often a near opposite.

### 4.4 用法 (問題4)

Sampled 14 targets (same 3 papers): about 7 kanji nouns (する-nouns: 昇進, 発足 type), 3 verbs (滅びる type), 2 adverbs or expressions (くまなく, 今更 type), 2 other nouns. The near-synonym-slot pattern of the rules file is confirmed in every sampled item.

### 4.5 文法形式 (問題5) and 組み立て (問題6)

- 問題5 always has 10 items. Choices are full grammar patterns or keigo forms.
- **★ position.** Answer keys with full piece orders (2013.12, 2019.7, 2020.12; 15 items): the ★ is in **slot 3 in 12 items** and in **slot 2 in 3 items**. No item had the ★ in slot 1 or 4. The rules file says "sometimes in slot 1, 2 or 4 (seen at N1)". Slot 1 and slot 4 are not confirmed in N1.

### 4.6 文章の文法 (問題7)

- 5 blanks (41–45) through 2019.12. **4 blanks (41–44) in 2020.12 and 2021.7.**
- Passage length: about 660–960 characters.
- Intro line names the genre: 以下は、作家が書いた文章である / 以下は、小説『…』についての書評である / 以下は、新聞に掲載されたエッセイである.
- Blank types seen: sentence-end modality (思うようだ / 思うからだ / 思ったそうだ / 思ったのである), conjunctions (確かに / むしろ / とはいえ / とすると), particles (も / なら / さえ / だけ), reference expressions (こうして / そんなに / あのように).

---

## 5. Reading: length, genre, question style

Lengths are approximate character counts of the passage body (no questions, no choices), measured in 6 text papers (2010.7, 2015.7, 2015.12, 2017.7, 2017.12, 2019.12).

| 問題 | Passages × Q | Length (chars) | Genres seen | Question styles |
|---|---|---|---|---|
| 8 短文 | 4 × 1 | 180–430 | essay paragraph; business email or company notice on a home page (1 per paper, often (2)); memo | 筆者の考えに合うのはどれか / このメール（文書）で最も伝えたいことは何か / 筆者によると～とは何か / ～とあるが、なぜか |
| 9 中文 | 3 × 3 (2019.12: 3+3+2) | 600–1,060 | essay, explanatory text, with （注） glosses | ①～とあるが、どういうことか / ②～とあるが、なぜか / 筆者によると… / last Q: 筆者の考えに合うのはどれか |
| 10 長文 | 1 × 4 (2020.12: 1 × 3) | 1,030–1,370 | essay by a writer, scholar or critic | ①②③ underlined questions, then a whole-text question |
| 11 統合 | A + B × 2 (2010: × 3) | A and B 280–590 each (2010.7 B ~830) | two opinions on one topic (children and TV, buying art, loanwords, managing staff) | AとBが共通して述べていることは何か / ～について、AとBはどのように述べているか |
| 12 主張 | 1 × 4 | 1,070–1,660 | opinion essay, social commentary | ～について、筆者はどのように述べているか / 筆者が最も言いたいことは何か |
| 13 情報検索 | 1 × 2 | 480–1,050 plus tables | applications, membership, events, credit card, grants, season tickets | Person + conditions → which option / what must the person do |

Question-style tally (169 reading questions with clean numbering, 16 text papers; one question can match 2 styles):

- 筆者の考え / 言いたいこと / 最も伝えたい: 23.
- ～とあるが (underlined part): 23.
- 筆者は～をどのように述べ（考え／とらえ）ているか: 15.
- なぜ / 理由: 13.
- AとB: 13.
- （　）に入るもの: 3. A blank inside a reading passage is rare at N1.

Special shapes seen:

- 2010.7 問題11 had a 3rd question: "AとBの文章をまとめる場合、①と②に入る組み合わせ" (a summary with 2 blanks, 4 combination choices). Not seen after 2010.
- 問題13 choice formats: option labels (A / B / C / D, plan names), ticket type + seat class combinations (①のA席 / ③のS席), action sentences with dates and documents.
- One analysis file (2015.12 reading commentary) notes: every 短文 set has one business letter or email.

---

## 6. Corrections to the rules file

Each point gives the rules-file statement, then the evidence from this folder.

1. **Total item count is not fixed at 69–70.** Rules file: "N1 total 69–70". Evidence: 2010.7 and 2010.12 have **71** (問題11 has 3 questions). 2011.7–2019.7 have 70. 2019.12 has 69. **2020.12 has 68. 2021.7 has 69.**
2. **文章の文法 has 4 blanks from 2020.12.** Rules file: "5 at every level (N1 41–45)". Evidence: 2020.12 key and 2021.7 page: 41–44. All later numbers shift down by one.
3. **長文 can have 3 questions.** Rules file: "N1 1 passage × 4 Q". Evidence: 2020.12 問題10 = 58–60 (3 Q). All other papers have 4.
4. **中文 count.** Rules file: "8–9 (3+3+3 or 3+3+2)". Confirmed: 9 in 21 papers, 8 only in 2019.12.
5. **統合理解 count.** Rules file: "2 Q". Correct from 2011.7 on. 2010 papers had 3 Q.
6. **★ position.** Rules file: "usually slot 3; sometimes 1, 2 or 4 (seen at N1)". Evidence: 12 of 15 keyed items in slot 3, 3 in slot 2, none in 1 or 4. Treat slot 1 and 4 as unconfirmed for N1.
7. **文章の文法 header.** Rules file: "N1 2017.12 used 趣旨を踏まえて; 2019.12 used 内容を考えて". More complete: no phrase in 2010.7 and 2012.12; 趣旨を踏まえて in most papers 2010.12–2018.7 and again in 2021.7; 内容を考えて only in 2019.12. Recalled papers (2018.12, 2020.12) drop the phrase.
8. **漢字読み distractor mix.** Rules file: "roughly half of the items used the 2×2 grid (inferred)". N1 evidence: 63% on-reading grid items, 37% kun items; every paper has 2–3 kun items. Rule 3 (same-category words) never occurs at N1.
9. **N1 漢字読み rule 4** (wrong kun reading of the same kanji). Confirmed but rare: 3 of 96 items use non-word kun distractors; most kun items use other real words.
10. **情報検索 genres.** Rules file: "university certificate guide (N1), museum or grant notice (N1)". The 2019.12 typed paper has a museum header over a grant-notice body (copied header). A real museum-event notice is in 2019.7. Full genre list in section 3, point 3.
11. **Header source warning (new).** Typed and recalled papers copy headers from other years (section 3, point 4). The rules file quotes headers from typed papers. Check each quoted header against a printed scan.
12. **Time limit.** Rules file: "110 min, inferred". The papers in this folder do not print the time for N1 言語知識・読解. Not confirmed here.
13. **"Choices are 4, numbered 1・2・3・4".** Confirmed for all new-format papers. Old 1級 papers sometimes used A・B・C・D (1994, 1996–1998, 問題Ⅴ).
14. **2020.12 reuses an older passage.** The 2020.12 問題12 passage and questions match the 2010.12 問題12 text (same topic, same question order). Item reuse exists. Our generator does not need to change, but the "past paper" pool has duplicates.

---

## 7. Pre-2010 papers (old 1級 format)

Files: 1992–2008 yearly, 2009.7, 2009.12, plus the 640-page book `1995-2009.12日本语能力测试真题详解N1.pdf` (official papers with Chinese explanations; contents list: 2009.12, 2009.7, 2008 … 1995).

Coverage in this folder: 1995–1998 `.doc` files contain only 文字・語彙 and its key. 1992–1994 and 1999–2009 contain the full paper.

Structure (from headers and answer keys of 2003, 2008, 2009.12):

| Paper | 問題 | Type | Items |
|---|---|---|---|
| 文字・語彙 (45 min, 100 pts) | Ⅰ | kanji reading, items grouped by short texts (問1–問4) | 15 |
| | Ⅱ | read the underlined kanji word; choose the word with the **same kana reading** (homophone) | 5 |
| | Ⅲ | write the underlined kana word in kanji | 15 |
| | Ⅳ | the double-underlined part of a kana word: choose the word that uses the **same kanji** | 5 |
| | Ⅴ | word in context | 15 |
| | Ⅵ | meaning: choose the sentence where the word has the same meaning as in the first sentence | 5 (1992–1999: 10, items 56–65, "ことばの意味を説明したもの… 用例") |
| | Ⅶ | usage (使い方), from 2000 | 5 |
| 聴解 (45 min, 100 pts) | Ⅰ / Ⅱ | with pictures / without pictures | about 15 + 15 |
| 読解・文法 (90 min, 200 pts) | Ⅰ | 1 long passage | 6–9 Q |
| | Ⅱ | 1–4 mid passages | 8–13 Q |
| | Ⅲ | 3–7 short passages, mostly 1 Q each | 5–7 Q |
| | Ⅳ | grammar fill-in | 15–20 |
| | Ⅴ | grammar fill-in (pattern endings: かぎりだ type) | 10 |
| | Ⅵ | grammar fill-in or meaning of a pattern in context | 5–6 |

Differences from the new format:

- 3 papers (文字・語彙 / 聴解 / 読解・文法), not 2. Reading came before grammar in 読解・文法.
- Old types not in new N1: homophone choice (Ⅱ), kanji writing (Ⅲ), same-kanji choice (Ⅳ), definition-to-usage matching (1990s Ⅵ).
- No ★ sentence building, no 文章の文法, no 統合理解, no 主張理解, no 情報検索.
- Items in 文字・語彙 Ⅰ and Ⅲ come in groups under one short text (問1, 問2 …), not one sentence per item.
- Reading questions were numbered 問(1), 問(2)… inside each passage; some passages had 8–9 questions; one long passage could contain [A] and [B] parts (1993).
- Choice labels A・B・C・D appear in some sections (1994, 1996–1998).
- Do not use pre-2010 papers as models for the new types. The vocabulary item shapes (Ⅰ, Ⅴ, Ⅶ) are still close to new 問題1, 2, 4.

---

## Could not read / limits

- `1999年…真题及答案.doc`: legacy WPS file. Raw extraction gives about 70% clean text; some blocks are garbled.
- `2019.7`, `2020.12`, `2021.7` paper PDFs: the text layer uses a broken font map (kana readable, kanji not). Read through OCR and viewed pages instead.
- `1995-2009.12…N1.pdf`: OCR of all 640 pages. The author checked the contents list (2009.12 back to 1995), the section headers and the answer keys. The Chinese explanations were not studied. The book holds the full 1995–1998 papers, including 読解・文法, which the 1995–1998 `.doc` files lack (21 long or mid passages with the old header "次の文章を読んで、後の問いに答えなさい" were found).
- Image-only listening `.doc` files (pictures for 聴解 問題Ⅰ): opened; content not read (listening).
- OCR quality: item numbers in boxes often OCR as other characters. Counts for scan papers come from answer keys or viewed pages, not from OCR numbers.
