# N3 workbooks: full read (JLPT Workbook\N3 Vol.1 and N3 Vol.2)

Scope: every file under `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests\JLPT Workbook\N3 Vol.1` and `...\N3 Vol.2`, with the `Answer` subfolders. This file adds to `docs/research/jlpt-question-rules.md` (called "the rules file" below).

All examples in this file are invented or cut down to a few words. No full item or passage is copied.

## 0. What these "workbooks" are

The two folders are not third-party workbooks. They have the layout of the official sample books from the test organizers (inferred from the cover pages, the answer-sheet design, the 問題例 demo, and the same listening 例 items in both volumes):

- **Vol.1** (files dated 2012; the reading email is dated 2011): looks like the first official sample book (日本語能力試験 公式問題集, 2012).
- **Vol.2** (files dated 2018; the reading email is dated 2016): looks like the second official sample book (公式問題集 第二集, 2018).

So the style is the official style. The main value of these files: two more complete, clean N3 papers with answer keys and listening scripts.

Text extraction: `pdftotext` is present but has no Japanese CMap. It returned only digits and blanks. All PDFs were therefore read as page images with the Read tool (whole file per call; every page was viewed).

---

## 1. File ledger

Paths are relative to `...\Example Tests\JLPT Workbook\`.

| # | Relative path | Kind | Text or scan | Status |
|---|---|---|---|---|
| 1 | N3 Vol.1\N3V.pdf | vocab (N3 文字・語彙) | PDF with a broken text layer; read as images | read fully (7 pages: cover, blank, 5 question pages) |
| 2 | N3 Vol.1\N2V.pdf | vocab, **N2 level** (misplaced file) | as above | read fully (8 pages: cover, blank, 6 question pages) |
| 3 | N3 Vol.1\N3G.pdf | grammar (文法 問題1–3) | as above | read fully (9 pages) |
| 4 | N3 Vol.1\N3R.pdf | reading (読解 問題4–7) | as above | read fully (12 pages) |
| 5 | N3 Vol.1\N3L.pdf | listening question booklet | as above | opened, all 15 pages viewed; recorded as listening, content skipped |
| 6 | N3 Vol.1\N3Q1.mp3 | listening audio | audio (valid ID3 header, 3.1 MB) | opened (header check); not played |
| 7 | N3 Vol.1\N3Q2.mp3 | listening audio | audio (ID3, 12.0 MB, file date 2017) | opened (header check); not played |
| 8 | N3 Vol.1\N3Q3.mp3 | listening audio | audio (ID3, 2.0 MB) | opened (header check); not played |
| 9 | N3 Vol.1\N3Q4.mp3 | listening audio | audio (ID3, 1.1 MB) | opened (header check); not played |
| 10 | N3 Vol.1\N3Q5.mp3 | listening audio | audio (ID3, 1.6 MB) | opened (header check); not played |
| 11 | N3 Vol.1\Answer\N3answer.pdf | answer key (正答表) | images | read fully (2 pages) |
| 12 | N3 Vol.1\Answer\N3script.pdf | listening script (聴解スクリプト) | images | read fully (12 pages); listening, content not analysed |
| 13 | N3 Vol.1\Answer\N3sheet.pdf | answer sheet (解答用紙, blank) | images | read fully (3 pages) |
| 14 | N3 Vol.2\N3V.pdf | vocab (N3 文字・語彙) | images (has a partial text layer) | read fully (7 pages) |
| 15 | N3 Vol.2\N3G.pdf | grammar (文法 問題1–3) | images | read fully (9 pages) |
| 16 | N3 Vol.2\N3R.pdf | reading (読解 問題4–7) | images | read fully (12 pages) |
| 17 | N3 Vol.2\N3L.pdf | listening question booklet | images | opened, all 16 pages viewed; recorded as listening, content skipped |
| 18 | N3 Vol.2\N3Q1.mp3 | listening audio | audio (MPEG frame header, 10.7 MB) | opened (header check); not played |
| 19 | N3 Vol.2\N3Q2.mp3 | listening audio | audio (13.4 MB) | opened (header check); not played |
| 20 | N3 Vol.2\N3Q3.mp3 | listening audio | audio (7.3 MB) | opened (header check); not played |
| 21 | N3 Vol.2\N3Q4.mp3 | listening audio | audio (3.8 MB) | opened (header check); not played |
| 22 | N3 Vol.2\N3Q5.mp3 | listening audio | audio (6.4 MB) | opened (header check); not played |
| 23 | N3 Vol.2\Answer\N3answer.pdf | answer key (正答表) | images | read fully (2 pages) |
| 24 | N3 Vol.2\Answer\N3script.pdf | listening script | images | read fully (13 pages); listening, content not analysed |
| 25 | N3 Vol.2\Answer\N3sheet.pdf | answer sheet (blank) | images | read fully (3 pages) |

Totals: 25 files (15 PDF, 10 MP3). 15 PDFs read fully. 10 MP3s opened as listening and not played (no audio tool, and listening is out of scope). 0 unreadable.

---

## 2. Structure per workbook

Official N3 reference (from the rules file): vocab 8 / 6 / 11 / 5 / 5 = 35; grammar and reading 13 / 5 / 5 / 4 / 6 / 4 / 2 = 39; total 74.

### 2.1 言語知識（文字・語彙） (30 min in both volumes)

| 問題 | Type | Vol.1 items | Vol.2 items | Official N3 |
|---|---|---|---|---|
| 1 | 漢字読み | 8 (1–8) | 8 (1–8) | 8 |
| 2 | 表記 | 6 (9–14) | 6 (9–14) | 6 |
| 3 | 文脈規定 | **9 (15–23) — differs** | 11 (15–25) | 11 |
| 4 | 言い換え類義 | 5 (24–28) | 5 (26–30) | 5 |
| 5 | 用法 | 5 (29–33) | 5 (31–35) | 5 |
| | **Total** | **33 — differs** | 35 | 35 |

The Vol.1 answer key confirms 33 vocab items. Vol.1 is a short sample. Do not take its 文脈規定 count as the real count.

### 2.2 言語知識（文法）・読解 (70 min in both volumes)

| 問題 | Type | Vol.1 | Vol.2 | Official N3 |
|---|---|---|---|---|
| 1 | 文法形式の判断 | 13 (1–13) | 13 (1–13) | 13 |
| 2 | 文の組み立て ★ (with a printed 問題例 demo) | 5 (14–18) | 5 (14–18) | 5 |
| 3 | 文章の文法 | 5 (19–23), 1 text | 5 (19–23), 1 text | 5 |
| 4 | 内容理解（短文） | 4 passages × 1 (24–27) | 4 × 1 (24–27) | 4 |
| 5 | 内容理解（中文） | 2 passages × 3 (28–33) | 2 × 3 (28–33) | 6 |
| 6 | 内容理解（長文） | 1 passage × 4 (34–37) | 1 × 4 (34–37) | 4 |
| 7 | 情報検索 | 2 (38–39) | 2 (38–39) | 2 |
| | **Total** | 39 | 39 | 39 |

Both volumes match the official grammar and reading structure exactly.

### 2.3 聴解 (40 min, recorded only)

| 問題 | Vol.1 (excl. 例) | Vol.2 (excl. 例) |
|---|---|---|
| 1 課題理解 | 6 | 6 |
| 2 ポイント理解 | 6 | 6 |
| 3 概要理解 | 3 | 3 |
| 4 発話表現 (3 choices) | 4 | 4 |
| 5 即時応答 (3 choices) | **8** | 9 |

Vol.1 has one 即時応答 item fewer than Vol.2. Listening is out of scope; the count is here only for completeness.

### 2.4 Exact N3 headers seen (both volumes, same text)

Vocabulary paper:

- 問題1 ＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。
- 問題2 ＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。
- 問題3 （　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。
- 問題4 ＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。 (no "のことば" before に)
- 問題5 つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。

Grammar and reading paper:

- 問題1 つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。
- 問題2 つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。 Then a boxed (問題例) with (解答のしかた): a 4-piece demo sentence, the solved order, and a marked answer bubble.
- 問題3 つぎの文章を読んで、文章全体の内容を考えて、19 から 23 の中に入る最もよいものを、1・2・3・4から一つえらびなさい。
- 問題4 つぎの(1)から(4)の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。
- 問題5 つぎの(1)と(2)の文章を読んで、質問に答えなさい。答えは、…
- 問題6 つぎの文章を読んで、質問に答えなさい。答えは、…
- 問題7 右のページは、「(title)」の案内である。 (Vol.2: …は、動物園のポスターである。) これを読んで、下の質問に答えなさい。答えは、…

---

## 3. Distractor patterns and question styles per type

Counts cover both volumes (Vol.1 + Vol.2) unless the text says otherwise.

### 3.1 漢字読み (16 items)

| Pattern | Count | Invented example |
|---|---|---|
| 2×2 grid on two sound features | 12 | 教室 → きょうしつ / きょしつ / きょうしち / きょしち |
| Same okurigana, other real verb | 3 | 消えて → きえて / こえて / ふえて / はえて |
| Same-category noun (at N3, not only N5–N4) | 1 | 箱 → はこ / かご / たな / ふた |

Features used in the 12 grids:

- long vowel vs short vowel on one or both kanji (6 items). Both kanji can carry the long/short swap: two long/short slots make the grid.
- voiced vs unvoiced (5 items), including a voiced swap on the **first** mora (く/ぐ, せ/ぜ).
- small っ vs full mora, often joined with a handakuten change (はつ…/はっぴ…).
- other on-reading of a kanji that makes a real but wrong word (a choice reads like a neighbor word, e.g. the grid mixes in the reading of a common look-alike compound).
- **kun reading of the second kanji** in an on-compound (1 item: the 着 slot offers ちゃく vs つく). This is new against the rules file.
- っ vs い in the middle (ぜっ… vs ぜい…).

### 3.2 表記 (12 items)

| Pattern | Count | Invented example |
|---|---|---|
| 2×2 grid of look-alike or same-reading kanji | 4 | 責任 → 責任 / 積任 / 責認 / 積認 |
| One kanji fixed, 4 candidates for the other slot, **all with the same radical or phonetic part** | 5 | ゆげ → 湯気 / 渇気 / 温気 / 汁気 (all 氵) |
| Meaning-near kanji with the same okurigana | 2 | おもい → 重い / 厚い / 硬い / 太い |
| Same-category single-kanji nouns | 1 | うみ → 川 / 池 / 湖 / 海 (all 氵 and all water places) |

The shared-component sets seen: 宀 (four 宀 kanji before the same second kanji), 氵 (two items), 疒, and the phonetic 侖 (輪/論/諭/輸 type). One item mixes a meaning link with a look-alike pair (目 vs 眠-type). This "same radical set" pattern is the most common single pattern in these two volumes. The rules file does not list it.

### 3.3 文脈規定 (20 items: Vol.1 9, Vol.2 11)

| Choice word class | Count |
|---|---|
| kanji noun (2-kanji compound) | 9 |
| katakana noun | 2 |
| native noun or set phrase (うわさ, 内緒-type) | 2 |
| verb (all 4 in the same form: て-form or ます-stem) | 5 |
| mimetic word (all 4 are reduplicated mimetics) | 3 |
| suffix after a noun (産 / 製 / 作 / 品 after a country name) | 1 |

Observations:

- Every choice set is one part of speech and one form. Verbs keep the inflection (all 〜て, or all 〜み stem before a comma).
- Mimetic sets use 4 words with the same shape (C-a-C-a × 2): ぶらぶら / ぐらぐら / がらがら / ばらばら. The distractors are sound-alikes, not meaning-alikes.
- The suffix item confirms the rules-file note: N3 puts a 語形成-style item inside 文脈規定.
- All kanji in the choices carry furigana. The stem gives furigana on kanji above N3.

### 3.4 言い換え類義 (10 items)

| Pattern | Count | Invented example |
|---|---|---|
| Single word ↔ single word (adjective, adverb, noun) | 4 | さっき → 少し前に / 少しあとで / ずっと前に / いつも |
| **Definition paraphrase in a fixed frame**: the answer explains the target in plain words; the 3 distractors keep the frame and swap one word | 4 | 帰宅した → 家に帰った / 店に帰った / 国に帰った / 会社に帰った |
| **Two antonym pairs** as the 4 choices | 1 | ふえた → 多くなった / 少なくなった / 高くなった / 低くなった |
| Opposite emotion or result as one or two distractors | 3 (overlaps rows above) | ほっとした → 安心した / 心配した / おこった / 驚いた |

At N3 all 10 items underline only a word or short phrase. No item uses the N4-style full-sentence choices in these volumes.

### 3.5 用法 (10 items)

Targets: 5 verbs, 3 する-nouns, 2 な-adjectives (one of them is used as an adverb with に).

| Pattern in the 3 wrong sentences | Count of items | Invented example |
|---|---|---|
| Near-synonym slot (fix by swapping in one other word) | 10 (all) | target のばす: wrong "のばした紙を箱に入れる" (needs たたむ) |
| **Literal-meaning trap** (the kanji meaning fits, the real use does not) | 2 | 沸騰-type word used for "the temperature boiled" or "my fever boiled" |
| **Speech-act swap**: each wrong sentence is a different speech act (request, invitation, question) | 1 | 命令 used for asking a teacher a favour, for inviting a friend, for asking a clerk a question |
| **Form confusion** with a related word (急に vs 急いで) | 1 | target 急に: wrong "急に宿題をすませた" in the sense "hurriedly" (needs 急いで) |

The rules-file advice holds: record the "swap word" for each wrong sentence. These volumes always have one clear swap word.

### 3.6 文法形式の判断 (26 items)

| Choice set | Count | Invented example |
|---|---|---|
| Pattern family / function-word set | 8 | 〜として / 〜について / 〜によって / 〜にとって |
| Verb-form set of one verb (stem, potential, dictionary) before a fixed ending | 2 | 〜そうもない after 行き / 行け / 行く / 行ける |
| Keigo direction set | 3 | 申します / いたします / ございます / 申し上げます |
| **2×2 grid** (particle × particle, hearsay × appearance, らしい/よう × なら/のに) | 3 | 〜ないほうがよさそうだ / 〜なくてもよさそうだ / 〜ないほうがいいそうだ / 〜なくてもいいそうだ |
| Modality or speech-act ending set | 6 | 〜しておくよ / 〜してね / 〜しようよ / 〜してあるね |
| Adverb set | 2 | せっかく / どうしても / きっと / どうか |
| Voice set (active, causative, progressive, passive) | 1 | 開きます / 開かせます / 開いています / 開かれます |
| Third-person desire (〜がる) set | 1 | 欲しい / 欲しがっている / 欲しそうな / 欲しがってみる |

Stem shape: Vol.1 has 10 dialogues of 13; Vol.2 has 5 dialogues of 13. Scene labels seen: (デパートで…), (スーパーで), (会社で), (靴屋で), (電話で), (畑で), (改札で). The label often decides keigo or register.

### 3.7 文の組み立て ★ (10 items)

- ★ slot: slot 3 in 9 items, slot 2 in 1 item (Vol.2). The rules file says "usually slot 3". These volumes agree.
- Pieces: from 4 short function pieces (の / ほか / に / から) to 4 clause pieces (〜ばするほど / 〜と思うようになって).
- 2 items are dialogues with a scene label.
- The answer key for ★ is the same digit string in both volumes (2, 4, 2, 1, 3). Probably chance; do not copy a fixed pattern. Shuffle the answer position.

### 3.8 文章の文法 (10 blanks, 2 texts)

- Genre: both texts are a 留学生の作文 with a title and the writer's name. Intro line: 下の文章は、(留学生)が「…」について書いた作文である／です。
- Length: about 400–450 characters.
- What the blanks test:

| Target | Count |
|---|---|
| Conjunction (しかし-type set: そのうえ / つまり / けれども / すると) | 2 |
| Demonstrative or reference (こういう〜 / それら) | 2 |
| Sentence-end modality (〜かもしれません vs 〜はずがありません; 〜のでしょうか vs 〜てしまいました) | 2 |
| Aspect with 〜てくる / 〜ていく | 1 |
| Voice or benefactive (言われて / 言ってもらって / 言わせて / 言ってしまって) | 1 |
| Embedded question word (なぜなのか vs だれなのか) | 1 |
| Connective form of a verb (〜て / 〜より / 〜ように / 〜そうで) | 1 |

### 3.9 Reading (問題4–7, 32 items)

Passage genres:

| 問題 | Vol.1 | Vol.2 |
|---|---|---|
| 4 短文 | memo on a desk, group email (party), short narrative, short opinion | university email (class cancelled), short opinion, short explanation (history of a product), memo on a desk |
| 5 中文 | (1) personal narrative, (2) explanatory essay with （注） | (1) personal essay, (2) explanatory text about a town service |
| 6 長文 | explanatory text (new business model) | report-style text about a company service, writer's opinion at the end |
| 7 情報検索 | travel agency tour table (6 rows, ※ rules) | zoo poster (4 boxed events A–D + night-event rules) |

Lengths (approx.): 短文 150–250 characters; 中文 350–450; 長文 about 500 (Vol.1) to 700 (Vol.2). The rules file guessed 800–1,000 for N3 長文; these volumes are shorter.

Question styles seen (new against the rules file in **bold**):

- 〜がしなければならないことは何か。 (3 items: memos and emails)
- **このメールからわかることは何か。**
- 〜とあるが、どのようなことか。 / 〜とあるが、何か。 / 〜とあるが、なぜか。
- **〜とあるが、例えばどんな〜か。** (2 items)
- **このことは、何を指しているか。**
- 筆者 is not used at N3 here. The papers write **この文章を書いた人は…と考えているか** and **「私」はどのように考えているか**.
- **この文章全体のテーマは、何か。** (choices are short noun phrases: "Xの農業"-type)
- この文章で一番言いたいことは何か。
- **〜についての説明で、合っているものはどれか。**
- 情報検索: a person, a day, and a time are given; "今から参加できるものはどれか" / "いつまでに払わなければならないか" / "〜ために、しなければならないことはどれか".

Distractor patterns seen in reading:

| Pattern | Count (approx.) | Invented example |
|---|---|---|
| **2×2 grid of two facts** from the text | 5 | "reply needed / not needed" × "pay in July / pay on the day" |
| Reversed condition (if A then B → if B then A) | 1 | text: "we will email at 10 to say if class runs"; distractor: "if an email comes at 10, class runs" |
| Right fact, wrong question (a true detail that does not answer "why") | 3 | |
| Wrong person (the writer vs. other people) | 2 | |
| Overgeneralization (only / all) | 2 | "only tourists can use it" |
| Opposite of the writer's conclusion | 3 | "so the writer will stop buying" |

情報検索 choice formats at N3: row labels ①–④ (Vol.1) and **combinations: Aだけ / AとB / AとBとC / BとD** (Vol.2). The rules file lists combinations only at N4. One Vol.1 item needs date arithmetic: the rule is "pay at the agency 3 days before departure", and the 4 choices are dates 7, 5, 3 and 0 days before. Each wrong date matches another rule on the page (booking deadline, bank payment deadline, the departure day).

---

## 4. Explanations in the answer keys

- **None.** Both `N3answer.pdf` files are a 正答表 only: 問題 number, item number, correct digit. There is no reason, no translation, no note.
- `N3script.pdf` (both volumes) gives the full listening transcript (M/F speakers, the question before and after the talk). It shows the evidence for each listening answer, but it does not explain it.
- `N3sheet.pdf` is the blank bubble sheet. In the listening sheet, the 例 bubbles are pre-filled.

Consequence for the app: no source explanation exists to adapt. We must write our own short explanations. A practical shape per type:

| Type | Short explanation content |
|---|---|
| 漢字読み | The correct reading, and which feature each wrong choice changed (long vowel, voicing, っ). |
| 表記 | The correct kanji and the meaning of the wrong kanji (often the same radical). |
| 文脈規定 | Why the right word collocates; one line on what each wrong word means. |
| 言い換え | The plain-word meaning of the target. |
| 用法 | For each wrong sentence, the swap word that makes it correct. |
| 文法 | The function of the pattern; for a 2×2 grid, name the two features. |
| ★ | The full correct sentence in order. |
| Reading | The line in the text that gives the answer; for each wrong choice, the fact it breaks. |

Answer-position balance: the Vol.1 vocab key is 8 / 9 / 9 / 7 for positions 1 / 2 / 3 / 4. The keys look balanced. Our generator must shuffle positions evenly.

---

## 5. Corrections and additions to the rules file (N3)

1. **Source of these files.** The `JLPT Workbook` N3 folders are official sample papers (inferred), not third-party books. They are safe models for N3 style. The rules file listed them as "not opened, not official".
2. **言い換え header at N3** reads "＿＿に意味が最も近いものを…" (no "の言葉" / "のことば"). The rules file gives "＿＿＿の言葉に意味が最も近いもの" for N1–N3.
3. **N3 reading headers** use "つぎの(1)から(4)の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。" Add this; the rules file shows only the N2 and N4 forms.
4. **漢字読み**: add "kun reading of the second kanji" as a grid feature, and note that same-category noun distractors also appear at N3.
5. **表記**: add the pattern "one kanji fixed, the other slot has 4 kanji with the same radical or phonetic part" (5 of 12 items here). At N3, the full 2×2 grid is a minority (4 of 12).
6. **文脈規定**: official count is 11. The 2012 sample has only 9. Do not use the 2012 sample for counts. Mimetic distractors are sound-alike reduplications.
7. **言い換え**: add the "definition paraphrase in a fixed frame" pattern and the "two antonym pairs" pattern.
8. **用法**: add "speech-act swap" (for words like 命令/指示) and "form confusion with a related word" (急に vs 急いで).
9. **文法形式の判断**: 2×2 grids also appear at N3 (3 of 26). Add the "〜がる third-person desire" set and the "hearsay そうだ vs appearance そうだ" grid.
10. **★**: a printed 問題例 demo precedes the items in every N3 paper. ★ at slot 3 in 9 of 10 items.
11. **文章の文法**: both N3 texts are 留学生の作文 with title and name. Blanks also test an embedded question word (なぜなのか) and benefactive or voice forms.
12. **長文 length at N3**: about 500–700 characters in these volumes, not 800–1,000.
13. **Reading question styles at N3**: the papers say "この文章を書いた人" or "「私」", not "筆者". Add "このメールからわかることは何か", "例えばどんな〜か", "何を指しているか", "テーマは何か", "説明で合っているものはどれか".
14. **Reading distractors**: 2×2 grids of two facts are common at N3 (about 5 of 32). Add "reversed condition" as a distractor.
15. **情報検索 at N3**: combination choices (Aだけ / AとB / …) also occur at N3. Date-arithmetic items occur; each wrong date matches another rule on the page.
16. **Furigana convention (N3)**: in vocab items the target word has no furigana; other kanji above N3 have it, and all kanji in 文脈規定 choices have it. In grammar and reading, many kanji have furigana. Our UI must support ruby text.
17. **Times**: 30 min (vocab), 70 min (grammar and reading), 40 min (listening) in both volumes.
18. **Misplaced N2 file**: `N3 Vol.1\N2V.pdf` is the N2 vocab part (6 問題: 5 / 5 / 5 / 7 / 5 / 5 = 32 items). Its 語形成 section has **5** items, not 3 as the rules file says for N2 (2019). The N2 owner must check this. One mimetic 文脈規定 item appears word-for-word in both the N2 and the N3 Vol.1 papers, so the organizers reuse items across levels.
