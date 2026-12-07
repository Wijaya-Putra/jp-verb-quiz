# N3 test papers, 2010–2021: full read

Source folder: `01. Studies\Japanese\JLPT\Example Tests\N3` (outside this repo).
Scope: the folders `2010.7`, `2010.12`, `2019.12`, `2020`, `2021.7` and every `N3-20xx-xx` folder.
The year folders 1992–2009 are in `n3-pre2010-papers.md`.

This file checks and corrects `docs/research/jlpt-question-rules.md` (called "the rules file" below).
All examples in this file are invented or are single words. No question or passage is copied.

Short forms:

- V = 言語知識（文字・語彙）, the vocabulary paper.
- G = 言語知識（文法）, the grammar part of the second paper.
- R = 読解, the reading part of the second paper.
- L = 聴解, listening.
- Q = question. 字 = Japanese characters (kana and kanji).
- "2x2" = 4 choices made from 2 binary features (for example voiced/unvoiced × long/short vowel).

---

## 1. File ledger

The part has **73 files** in 21 folders.
The 16 `N3-20xx-xx` folders hold 3 files each (paper, answer file, mp3). There is no `N3-2015-07` folder.

Status counts:

- Read fully: 28 files (16 scanned papers, 12 other files).
- Read partly: 21 files (16 answer files: key page only; 1 file of tall screenshots; the 2021.7 paper without its listening pages; 3 JPG analyses).
- Listening (opened or listed, content skipped by instruction): 24 files (21 mp3, 3 scripts).
- Unreadable: 0 files.

"Read fully" for a scanned paper means every 言語知識 and 読解 page. The listening pages at the end of each paper were opened (rendered) but not viewed. This follows the task rule.

| Relative path | Kind | Text or scan | Status |
|---|---|---|---|
| 2010.7/2010年7月真题.pdf | paper | text (retyped) | read fully |
| 2010.7/2010年7月日本语能力考试N3真题答案解析.pdf | answer key + analysis (Chinese) | text | read fully |
| 2010.7/2010年7月N3听力原文.pdf | script | text | listening: opened, content skipped |
| 2010.7/2010年7月N3.mp3 | listening | audio | listening: not played |
| 2010.12/10.12参考答案/文字词汇.jpg | answer key | scan | read fully |
| 2010.12/10.12参考答案/语法.jpg | answer key | scan | read fully |
| 2010.12/10.12参考答案/读解.jpg | answer key | scan | read fully |
| 2010.12/10.12参考答案/听力.jpg | answer key (listening) | scan | read fully (key only) |
| 2010.12/2010.12真题及答案/2010年12月日语能力测试N3真题+答案.pdf | other: **an N1 paper, wrong file name** | text | read fully; it is the N1 2010.12 paper, N1 script and N1 key. Not used for N3 counts. |
| 2010.12/2010年12月日语能力考试N3真题解析).doc | answer analysis (Chinese), N3 | text | read fully |
| 2010.12/2010年12月N3听解原文.pdf | script | text | listening: opened, content skipped |
| 2010.12/2010年12月.mp3 | listening | audio | listening: not played |
| 2019.12/2019年12月N3真题 (2).pdf | paper (recalled, Vietnamese source) | text + vector pages | read fully (pages 1–13); listening pages 14–17 skipped |
| 2019.12/2019.12答案.pdf | answer key | scan, 4 pages | read fully |
| 2019.12/2019年12月N3听力原文.pdf | script | text | listening: opened, content skipped |
| 2019.12/01 N3-2019.12.mp3 | listening | audio | listening: not played |
| 2020/2020年12月日本語能力試験N3真题.pdf | paper (recalled, partial) | text | read fully (it has only V 1–31, G 1–18, headers) |
| 2020/2020-日语N3试卷-附答案.pdf | paper (recalled) + answer key | scan, 12 pages | read fully |
| 2020/N3 2020.12 答案+解析+听力原文.pdf | answer key + analysis + script | 4 tall phone screenshots | read partly: page 1 slices 1–4, 6, 9, 12; pages 2–4 first slice |
| 2020/N3-2020.12.mp3 | listening | audio | listening: not played |
| 2021.7/2021年7月N3真题.pdf | paper (compiled, typed) | scan-like, 30 pages | read partly: pages 1–21 and 30 (all V, G, R); listening pages 22–29 opened, not viewed |
| 2021.7/答案解析1.jpg | answer analysis (vocabulary) | tall screenshot | read partly: first slice |
| 2021.7/答案解析2.jpg | answer analysis (grammar) | tall screenshot | read partly: first slice + slices 7–8 |
| 2021.7/答案解析3.jpg | answer analysis (reading) | tall screenshot | read partly: first slice |
| 2021.7/2021年07月JLPT日语N3真题听力.MP3 | listening | audio | listening: not played |
| N3-2011-07/N3-2011-07-真题.pdf | paper | scan, 13 pages | read fully (p1–11); listening p12–13 opened, not viewed |
| N3-2011-07/N3-2011-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1–2 |
| N3-2011-07/2011年7月N3.mp3 | listening | audio | listening: not played |
| N3-2011-12/N3-2011-12-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2011-12/N3-2011-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2011-12/2011年12月N3.mp3 | listening | audio | listening: not played |
| N3-2012-07/N3-2012-07-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2012-07/N3-2012-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2012-07/2012年7月N3.mp3 | listening | audio | listening: not played |
| N3-2012-12/N3-2012-12-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening (p11 bottom, p12–13) opened, not viewed |
| N3-2012-12/N3-2012-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2012-12/2012年12月N3.mp3 | listening | audio | listening: not played |
| N3-2013-07/N3-2013-07-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2013-07/N3-2013-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2013-07/2013年7月N3.mp3 | listening | audio | listening: not played |
| N3-2013-12/N3-2013-12-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2013-12/N3-2013-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2013-12/2013年12月N3.mp3 | listening | audio | listening: not played |
| N3-2014-07/N3-2014-07-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2014-07/N3-2014-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2014-07/2014年7月N3.mp3 | listening | audio | listening: not played |
| N3-2014-12/N3-2014-12-真题.pdf | paper | scan, 13 pages | read fully (p2–10); listening p11–13 opened, not viewed |
| N3-2014-12/N3-2014-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2014-12/2014年12月N3.mp3 | listening | audio | listening: not played |
| N3-2015-12/N3-2015-12-真题.pdf | paper | scan, 13 pages | read fully (p2–10); listening p11–13 opened, not viewed |
| N3-2015-12/N3-2015-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2015-12/2015年12月N3.mp3 | listening | audio | listening: not played |
| N3-2016-07/N3-2016-07-真题.pdf | paper | scan, 13 pages | read fully (p2–12 top); listening p12–13 opened, not viewed |
| N3-2016-07/N3-2016-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2016-07/2016年7月N3.mp3 | listening | audio | listening: not played |
| N3-2016-12/N3-2016-12-真题.pdf | paper | scan, 13 pages | read fully (p2–10); listening p11–13 opened, not viewed |
| N3-2016-12/N3-2016-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2016-12/2016年12月N3.mp3 | listening | audio | listening: not played |
| N3-2017-07/N3-2017-07-真题.pdf | paper | scan, 13 pages | read fully (p2–10); listening p11–13 opened, not viewed |
| N3-2017-07/N3-2017-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2017-07/2017年7月N3.mp3 | listening | audio | listening: not played |
| N3-2017-12/N3-2017-12-真题.pdf | paper | scan, 13 pages | read fully (p2–11); listening p12–13 opened, not viewed |
| N3-2017-12/N3-2017-12-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2017-12/2017年12月N3.mp3 | listening | audio | listening: not played |
| N3-2018-07/N3-2018-07-真题.pdf | paper | scan, 13 pages | read fully (p2–10); listening p11–13 opened, not viewed |
| N3-2018-07/N3-2018-07-答案.pdf | answer key + 详解 | scan, 13 pages | read partly: p1 (key) |
| N3-2018-07/2018年7月N3音频.mp3 | listening | audio | listening: not played |
| N3-2018-12/N3-2018-12-真题.pdf | paper | scan, 14 pages | read fully (p1–12, with an official info page on p2); listening p13–14 opened, not viewed |
| N3-2018-12/N3-2018-12-答案.pdf | answer key + script | scan, 10 pages | read partly: p1 (key) |
| N3-2018-12/2018年12月N3.mp3 | listening | audio | listening: not played |
| N3-2019-07/N3-2019-07-真题.pdf | paper | scan, 14 pages | read fully (p2–12; p1 is a cover); listening p13–14 opened, not viewed |
| N3-2019-07/N3-2019-07-答案.pdf | answer key + script | scan, 10 pages | read partly: p1 (key) |
| N3-2019-07/2019年7月N3.mp3 | listening | audio | listening: not played |

Notes on the sources:

- The `N3-20xx` papers are retyped reconstructions from a Chinese seller (a watermark on every page). They are not official scans. Small typist errors occur (see section 3.3).
- The 2019.12, 2020 and 2021.7 papers are recalled versions. They have gaps and reused items (see section 2.3).
- The 2018-12 and 2019-07 papers have an official-style info page. It gives the time per paper (V 30 minutes, G+R 70 minutes, L 40 minutes) and the score sections (V+G, R, L: 0–60 each, pass mark 19 each, total pass mark 95 of 180).

---

## 2. Per-paper table: 問題 → type and item count

### 2.1 Type names

| Paper | 問題 | Type | Items | Item numbers |
|---|---|---|---|---|
| V | 1 | 漢字読み (kanji reading) | 8 | 1–8 |
| V | 2 | 表記 (writing in kanji) | 6 | 9–14 |
| V | 3 | 文脈規定 (word in context) | 11 | 15–25 |
| V | 4 | 言い換え類義 (paraphrase) | 5 | 26–30 |
| V | 5 | 用法 (usage) | 5 | 31–35 |
| G | 1 | 文法形式の判断 (grammar form) | 13 | 1–13 |
| G | 2 | 文の組み立て (★ sentence order) | 5 | 14–18 |
| G | 3 | 文章の文法 (grammar in a text) | 5 (4 from 2020) | 19–23 (19–22) |
| R | 4 | 内容理解・短文 (short) | 4 passages × 1 Q | 24–27 (23–26) |
| R | 5 | 内容理解・中文 (mid) | 2 passages × 3 Q | 28–33 (27–32) |
| R | 6 | 内容理解・長文 (long) | 1 passage × 4 Q | 34–37 (33–36) |
| R | 7 | 情報検索 (information retrieval) | 1 page × 2 Q | 38–39 (37–38) |
| L | 1–5 | 課題理解 / ポイント理解 / 概要理解 / 発話表現 / 即時応答 | 6 / 6 / 3 / 4 / 9 | — |

The numbers in brackets are the post-2020 numbers (see 2.3).

The G+R paper restarts item numbers at 1. Inside that paper, the reading items continue the grammar numbers (24–39). The 問題 numbers also continue (問題1–3 grammar, 問題4–7 reading).

### 2.2 Counts per paper

V1–V5, G1–G3, R4–R7 and L1–L5 are item counts. "key" means the count comes from the answer key only.

| Paper | V1 | V2 | V3 | V4 | V5 | G1 | G2 | G3 | R4 | R5 | R6 | R7 | L | Total (V+G+R) | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2010.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | text paper + analysis |
| 2010.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | from .doc analysis and JPG keys; the PDF is N1 |
| 2011.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2011.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2012.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2012.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2013.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2013.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2014.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2014.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2015.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2016.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2016.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2017.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2017.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2018.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | 問題7 has 2 documents (A, B) |
| 2018.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2019.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | 5 | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | 74 | |
| 2019.12 | 8 | 6 | 11 | 5 | 5 | 13 (key; 7 recalled) | 5 | 5 | 4 | 2×3 | 1×4 | 2 (key; no text) | 6/6/3/4/9 | 74 | recalled; reading labelled 問題10–12 |
| 2020.12 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | **4** | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | **73** | recalled; R numbered 23–38 |
| 2021.7 | 8 | 6 | 11 | 5 | 5 | 13 | 5 | **4** | 4 | 2×3 | 1×4 | 2 | 6/6/3/4/9 | **73** | compiled; R numbered 23–38 |

Result: 2010.7–2019.12 (19 papers) have one fixed structure. No paper differs in any count.

### 2.3 The 2020 and 2021 papers

1. Two independent sources show 文章の文法 with 4 blanks (19–22) and reading items 23–38.
   - Source 1: the 2020 scan paper with key (`2020-日语N3试卷-附答案.pdf`). Its key lists R 問6 as 33–36 and R 問7 as 37–38.
   - Source 2: the 2021.7 paper and the hujiang grammar analysis (`答案解析2.jpg`). Both list 問題3 as 19–22.
2. The total for V+G+R is 73 in both.
3. Confirm this change on the official JLPT site before the app uses it. Two recalled sources from one recall network are not proof.
4. The 2021.7 paper is a compilation. It reuses many items from older papers:
   - The 花屋 mid passage is from 2010.7.
   - The hotel email is from 2010.12.
   - A memo short passage and a 呼吸 reading item are from 2014.12.
   - The tooth-brushing survey passage is from 2014.7.
   - Vocabulary item 20 is from 2013.12.
5. The 2020.12 recalled paper also reuses items: an office email from 2013.7, a town clean-up notice from 2015.12, and two vocabulary items from 2013.12.
6. Use the 2020 and 2021 files for counts only. Do not use them as proof of new content style.

---

## 3. Header wordings

### 3.1 Standard wording (2011–2019 reconstructions)

Vocabulary paper:

- 問題1 ＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。
- 問題2 ＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。
- 問題3 （　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。
- 問題4 ＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。
- 問題5 つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。

Grammar:

- 問題1 つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。
- 問題2 つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。
- 問題3 つぎの文章を読んで、文章全体の内容を考えて、[19] から [23] の中に入る最もよいものを、1・2・3・4から一つえらびなさい。
- Intro line for 問題3: 以下は、留学生が書いた作文である。 Variants: 以下は、留学生の作文である。 / 以下は留学生の作文である。

Reading:

- 問題4 つぎの(1)から(4)の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。
- 問題5 つぎの(1)と(2)の文章を読んで、質問に答えなさい。答えは、…一つえらびなさい。
- 問題6 つぎの文章を読んで、質問に答えなさい。答えは、…一つえらびなさい。
- 問題7 右のページは、＿＿＿である。これを読んで、下の質問に答えなさい。答えは、…一つえらびなさい。
  - The blank names the document: 「…」の案内, …のお知らせ, …のポスター, …で配られたプリント.

Passage intro lines (reading 問題4, before a box):

- これは、AさんがBさんに書いた手紙／メールである。
- これは、…に貼ってあるお知らせである。 / 以下は、…のホームページに載っているお知らせである。
- Essays have no intro line.

### 3.2 The N3 reading header is different from N1 and N2

N3 uses "質問に答えなさい。答えは、…から最もよいものを一つえらびなさい。"
N1 and N2 use "後の問いに対する答えとして最もよいものを…一つ選びなさい。"
The app must use the N3 wording for N3 items.

### 3.3 Variation over the years

| Paper | Variation |
|---|---|
| 2010.7 | Kanji forms: 次の, 選びなさい. 問題3 header has no 文章全体の内容を考えて. |
| 2012.7 | 問題3 header has no 文章全体の内容を考えて: "次の文章を読んで、19から23の中に入る最もよいものを…". |
| 2012.12 | 問題7: "下のページは、…の案内である。" (the page is above the questions in this copy). |
| 2013.12 | 問題1 writes 言葉 (kanji). 問題3 text is a letter from a student to a former teacher, not a 作文. |
| 2015.12 | ★ is printed as ＊ (typist). |
| 2017.7 | 問題7 header names a zoo poster, but the page is a hiking poster (typist reused an old header). |
| 2017.12 | 問題7: "左のページは、…プリントである。" (左, not 右). |
| 2018.7 | 問題7: "右のページのAとBは、…にはってある二つのお知らせである。" Two documents. |
| 2018.12, 2019.7 | 問題5 writes つぎの言葉の使い方. 問題7 in 2018.12 drops the document name (typist). |
| 2019.12 (recalled) | Reading labelled 問題10–12. Vocabulary choices are A–D. |
| 2020.12, 2021.7 | 問題3: "…19から22の中に入る最もよいものを…" (4 blanks). |

Grammar scene labels appear before many G問題1 items: （会社で）, （電話で）, （レストランで）, （駅のホームで）, （大学のホームページで）, （お知らせで）. Every paper uses 2–5 of these.

---

## 4. Distractor patterns

Counts are over the 16 `N3-20xx` papers plus 2010.7 (17 papers). The examples are invented.

### 4.1 漢字読み (V 問題1, 8 items)

Two families. Each paper mixes them, about 5 of family A and 3 of family B.

**A. Sound grid (on'yomi compounds).** About 5 of 8 items per paper.

- A 2x2 grid over two sound features. The features are: voiced or unvoiced (か/が), long or short vowel (こう/こ), small っ or none (しゅっ/しゅ), yōon or not (きょ/こ), ん or none.
- Invented example: 計画 → けいかく / けいがく / けかく / けがく.
- A variant mixes on and kun readings for a mixed-reading word. Invented example: 場所 → ばしょ / じょうしょ / ばところ / じょうところ.
- Some cells are real words with other kanji. The hujiang analyses (2020.12, 2021.7) label each distractor as "不存在" (no such word) or as a real word with its kanji. Real-word cells are common (seen in about 1 of 3 grids).

**B. Meaning set (native words).** About 3 of 8 items per paper.

- Same okurigana verbs or adjectives with different stems. Invented example: 走って → はしって / はらって / まもって / かえって.
- Same-category nouns. Invented example: 肩 → かた / うで / ひざ / こし (body parts). Sets seen: body parts, plant parts, kitchen foods, water places, positions.
- Same-ending adjectives, often with the antonym. Invented example: 重い → おもい / かるい / あつい / ひくい.
- Every choice is a real word in family B. The test is the link of kanji and meaning, not sound.

### 4.2 表記 (V 問題2, 6 items)

- **2x2 look-alike grid** for 2-kanji words (about 3–4 of 6 per paper). One kanji in each position has a look-alike with the same on'yomi or the same shape. Invented example: 復習 → 復習 / 複習 / 復週 / 複週. Often one wrong cell is a real word (現存 for 現在 was seen twice).
- **Single kanji + okurigana** (about 2–3 of 6). The 3 wrong kanji share a radical or a meaning field. Radicals seen: 氵, 疒, 辶, 糸, 頁, 艹, 火, 囗, 言. Invented example: 洗う → 流う / 洗う / 浴う / 泳う.
- Some single-kanji sets use the same meaning field, not shape: colours, directions (上/下/乗/降), body parts.

### 4.3 文脈規定 (V 問題3, 11 items)

Mix per paper (approximate, over 17 papers):

- Kanji nouns (する-nouns and plain nouns): 4–5 items. Distractors share a kanji or a field (検査/比較/区別/競争 style).
- Katakana loanwords: 1 item in almost every paper (16 of 17). Four katakana words of one field.
- Adverbs: 1–2 items. Sets of degree or manner adverbs (ずいぶん/なるべく/かならず style).
- Mimetic words: 1 item in almost every paper (15 of 17). Four mimetics with the same shape (ABAB or AっBり).
- Verbs: 2–3 items, often compound verbs (〜合わせる, 〜消す, 〜かける) or close-meaning verbs.
- い-adjectives or な-adjectives: 1 item.
- Affix or suffix item: about 1 of 3 papers. Seen: 製, 差, 料 (from 金/値/料/賃), 全, 前後, 的-sets (積極的/自動的/具体的/感情的), 者.

### 4.4 言い換え類義 (V 問題4, 5 items)

- The answer is a plainer word or a short phrase. Invented example: 帰宅した → 家に帰った.
- Common source types: katakana → native word (スケジュール → 予定), kanji noun → plain noun or phrase, adverb → plain adverb (約 → だいたい), mimetic → plain phrase.
- About 1 item per paper has phrase-length or sentence-length choices. Invented example: 中止になった → 行わないことになった / 別の日に行うことになった / ….
- About 1 of 4 papers builds the 4 phrase choices as a 2x2. Invented example: どなられた → 大声で怒られた / 小声で怒られた / 大声で笑われた / 小声で笑われた.
- Distractors are real, grammatical, and match the frame. Only meaning is wrong.

### 4.5 用法 (V 問題5, 5 items)

- The target word is underlined in 4 sentences. 3 sentences use a near-synonym's context.
- Invented example for 延期: the wrong sentences use it where 延長 (longer time), 遅刻 (late), or 中止 (stop) fits.
- Target mix per paper: about 2 nouns, 1–2 verbs, 1 adjective or adverb.

### 4.6 文法形式の判断 (G 問題1, 13 items)

Patterns seen in every paper:

- Particle sets (1–2 items): 4 single particles, or particle pairs with two blanks (で/で, に/に style).
- Keigo sets (1–2 items, in all 17 papers): four forms of one keigo field. Invented example: おります / ございます / いたします / いらっしゃいます.
- 2x2 endings (2–3 items). Invented example: しておく / してしまう × はず / つもり.
- Dialogue items with A/B lines or a scene label (3–5 items).
- Casual contractions (1 paper): てる / とく / ちゃう / なきゃ.
- A quoted sign or rule (1 paper): command forms (入るな style).
- Choices are 4 forms built on the same verb or noun. Distractors are grammatical but wrong in meaning, tense or viewpoint.

### 4.7 文の組み立て (G 問題2, 5 items)

- 4 chunks. The ★ is in the 3rd slot in most items. It is in the 2nd or 4th slot in a minority.
- About 1–2 items per paper are dialogue items or have a scene label.
- Chunks are particle-ended phrases. One chunk often holds a set pattern (〜ことから, 〜ばかり).

### 4.8 文章の文法 (G 問題3, 5 items; 4 from 2020)

- Text: a student composition (作文) with a title and a foreign name, about 400–500 字. One year used a letter.
- Blank types seen (per blank, over 17 papers):
  - Conjunctions or adverbs (それに / ところが / つまり / たとえば): about 1 per paper.
  - Demonstratives (この部屋 / その部屋 / あの部屋 / そんな部屋): about 1 per paper.
  - Sentence-end forms with viewpoint or modality (〜てくれました / 〜てもらいました / 〜てあげました; 〜ようです / 〜そうです): about 2 per paper.
  - Particle sets (だけ / しか / でも / まで): about 1 in 2 papers.
  - Set phrases for letters (1 paper).

### 4.9 Reading distractors

- Each wrong choice copies words from the passage, but changes one fact: the person, the time, the reason, or the order.
- 2x2 choices are common in reading too (about 1 in 3 papers per passage type). Invented example: 月に1回 / 月に2回 × 同じ人と / 違う人と.
- A 4-level scale for "how does the writer feel" (とても / まあ / あまり / ぜんぜん) appeared once.
- A "which is NOT said" question (言っていないことはどれか) appeared once. A "which item can NOT be sold" question appeared once.

---

## 5. Reading

Lengths are estimates from the page layout (characters per line × lines).

| Type | Passages × Q | Length | Genres seen (17 papers) |
|---|---|---|---|
| 短文 (問題4) | 4 × 1 | 150–250 字 (a box with header and footer for emails) | Per paper usually 2 essays + 2 practical texts. Practical texts: email (business or private), letter, memo, notice on a wall or a website, class handout, advertisement. |
| 中文 (問題5) | 2 × 3 | 350–500 字 each | Personal essay or memoir (about 60 %), explanatory text about a town plan, a study, or a product (about 40 %). Some have （注）. |
| 長文 (問題6) | 1 × 4 | 650–800 字 | Explanatory essay about a social idea (town plan, school activity, a company service) or a personal narrative. |
| 情報検索 (問題7) | 1 page × 2 | a full page: a table plus 5–10 rules with ※ | Event poster, facility guide, class handout, shop notices, ticket guide, membership offer, hiking or nature-class poster. |

### 5.1 Question styles

短文 (1 Q per passage):

- Practical texts: このメールで一番知らせたいことは何か。 / ＿さんがしなければならないことは何か。 / 頼まれていることはどれか。 / どうすればいいか。
- Essays: ＿＿とあるが、なぜか。 / 「私」が最も言いたいことは何か。 / 〜についてどう考えているか。
- A blank in a quoted line appeared once (2012.7).

中文 (3 Q per passage, in passage order):

- Q1 and Q2: underlined parts with ① and ②. ＿＿とあるが、なぜか。 / どういうことか。 / 何が〜か。
- Q3, the last Q, has one of these 4 forms (count over 34 passages, approximate):
  - writer's opinion or feeling (〜についてどう考えているか): about 14.
  - a fact or a third underline: about 10.
  - theme (この文章のテーマは何か): about 4.
  - a blank in the last line (（　）に入れるのに最もよいものはどれか): about 3.
  - an applied example (which example matches the advice): about 3.

長文 (4 Q):

- Q1–Q3: underlined parts in order, or a fact question (〜はどのようなものか).
- Q4 asks about the whole text in every paper read: テーマは何か, 「私」は今どう考えているか, or 最も言いたいことは何か.

情報検索 (2 Q):

- Q38 gives a person with 2–3 conditions. Choice formats seen (17 papers):
  - 2x2 grid (date × time, course × date, price × option): 7 papers.
  - Price calculation (4 totals): 3 papers.
  - "いくつあるか" (1つ / 2つ / 3つ / 4つ): 2 papers.
  - Combination lists (①だけ / ①と②だけ / … or Aだけ / AとB / …): 2 papers.
  - Row labels ①–④: 3 papers.
- Q39 asks a rule: 気をつけなければならないことはどれか / しなければならないことは何か / 申し込み方法 / a deadline. The answer depends on a ※ note or a footnote rule in 15 of 17 papers.

---

## 6. Corrections to the rules file

1. **Reading item numbers and 問題 numbers.** The rules file says "N3–N5 restart at 1 in the 文法・読解 paper". This is correct for item numbers. Add: the reading items continue the grammar numbers (24–39), and the 問題 numbers also continue (reading is 問題4–7). All 19 papers from 2010–2019 show this.
2. **Post-2020 count change.** The rules file says "N3 did not change in 2021" and gives 文章の文法 = 5 for N3. Two sources (2020.12 key, 2021.7 paper and analysis) show 4 blanks (19–22) and a G+R total of 38 (V+G+R = 73). Mark N3 文章の文法 as "5 until 2019, 4 in 2020 and 2021 (recalled sources; check the official site)".
3. **Real-word distractors in 漢字読み.** The rules file has an inferred rule that a distractor must not be a correct reading in another context. This rule is wrong. The hujiang analyses label many distractors as real words with other kanji. Family B (meaning sets) uses only real words. Replace the rule with: "A distractor can be a real word. It must not be a correct reading of the target word."
4. **N3 漢字読み has two families.** The rules file describes sound changes. Add the meaning-set family: same-okurigana verbs, same-ending adjectives, and same-category nouns (about 3 of 8 items per paper).
5. **長文 length.** The rules file gives N3 長文 as 800–1,000 字 (inferred). The papers show 650–800 字. Mid passages are 350–500 字, and this matches the rules file.
6. **Last question of a passage.** The rules file says "the last question asks about the whole text (inferred)". For 長文 this is true in every paper read. For 中文 it is true for only about 60 % of passages. The other last questions ask a fact, a blank in the last line, or an applied example.
7. **情報検索 at N3.** Add these facts:
   - The header can say 右, 左 or 下のページ.
   - One paper (2018.7) has 2 documents, A and B.
   - The choice formats include 2x2 grids, price totals, いくつあるか, and combination lists.
   - Q39 is a rule question that depends on a ※ note.
8. **Affix items in 文脈規定.** The rules file cites one example (2021.7 item 21). Affix items occur in about 1 of 3 papers from 2010. Sets seen: 製, 差, 料/金/値/賃, 全, 前後, 的.
9. **Phrase-length paraphrase choices.** The rules file says N3 "sometimes uses the N4 style" (2021.7 item 30). This is regular: about 1 item per paper in 言い換え類義 has phrase or sentence choices, often as a 2x2.
10. **Source notes.**
    - `2021.7` is a compilation from older papers (see 2.3). Do not use it as evidence of 2021 style.
    - The 2021.7 JPG analyses are readable when cut into slices.
    - `2010.12/2010.12真题及答案/…N3真题+答案.pdf` is an N1 paper with a wrong name.
    - `N3-2018-12` is readable. The rules file skipped it.
11. **Reading header wording.** The rules file gives the N2 and N4 forms for 短文. Add the N3 form: "問題4 つぎの(1)から(4)の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。" N3 does not use "後の問いに対する答えとして".
12. **文章の文法 text length.** About 400–500 字 at N3. This matches the rules file (~450). The genre is a student composition in 16 of 17 papers and a letter in 1.
