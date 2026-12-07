# N1 workbooks (JLPT Workbook N1 Vol.1 and Vol.2): full read

Purpose: this file records the structure, distractor patterns and answer-key content of the two N1 workbooks. It adds to `docs/research/jlpt-question-rules.md` (the "rules file"). We write our own questions. This file does not copy items. All examples marked "invented" are new items in the same shape.

Source folder: `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests\JLPT Workbook\`

Method: the PDFs have Japanese text layers, but `pdftotext` in this environment has no Japanese CMap data, so the text came out empty. The author read every PDF page as an image with the Read tool. No Python was available. No temporary file holds item content.

What the workbooks are (inferred): both books use the exact booklet design of the official test (cover with 110分 and 31ページ, the same 注意 notes, the same ★ 問題例 "あそこで … は山田さんです", the same mark sheet). Page dates are 2012 (Vol.1) and 2018 (Vol.2). These match the two official JLPT practice books (公式問題集 N1 and 公式問題集 第二集 N1). The author did not see a title page that names the publisher, so this is inferred. Treat both books as near-official models.

---

## 1. File ledger

Paths are relative to `JLPT Workbook\`.

| # | Relative path | Kind | Text or scan | Status |
|---|---|---|---|---|
| 1 | `N1 Vol.1\N1V.pdf` | vocab (問題1–4) | scan (image pages, no usable text) | read fully, 7 pages (p.1 cover, p.2 blank pattern) |
| 2 | `N1 Vol.1\N1G.pdf` | grammar (問題5–7) | scan | read fully, 6 pages |
| 3 | `N1 Vol.1\N1R.pdf` | reading (問題8–13) | scan | read fully, 20 pages (p.4 and p.18 blank pattern pages) |
| 4 | `N1 Vol.1\N1L.pdf` | listening booklet | scan | opened, all 15 pages seen; recorded as listening, content skipped |
| 5 | `N1 Vol.1\Answer\N1answer.pdf` | answer key | text + image | read fully, 2 pages |
| 6 | `N1 Vol.1\Answer\N1sheet.pdf` | other (blank mark sheet) | text + image | read fully, 2 pages |
| 7 | `N1 Vol.1\Answer\N1script.pdf` | listening script | text + image | opened, all 17 pages seen; transcript only, content skipped |
| 8 | `N1 Vol.1\N1Q1.mp3` | listening audio | audio | not played (no audio tool); listed only |
| 9 | `N1 Vol.1\N1Q2.mp3` | listening audio | audio | not played; listed only |
| 10 | `N1 Vol.1\N1Q3.mp3` | listening audio | audio | not played; listed only |
| 11 | `N1 Vol.1\N1Q4.mp3` | listening audio | audio | not played; listed only |
| 12 | `N1 Vol.1\N1Q5.mp3` | listening audio | audio | not played; listed only |
| 13 | `N1 Vol.2\N1V.pdf` | vocab (問題1–4) | text layer + image | read fully, 7 pages |
| 14 | `N1 Vol.2\N1G.pdf` | grammar (問題5–7) | text layer + image | read fully, 6 pages |
| 15 | `N1 Vol.2\N1R.pdf` | reading (問題8–13) | text layer + image | read fully, 20 pages (p.18 blank pattern page) |
| 16 | `N1 Vol.2\N1L.pdf` | listening booklet | text layer + image | opened, all 15 pages seen; recorded as listening, content skipped |
| 17 | `N1 Vol.2\Answer\N1answer.pdf` | answer key | text + image | read fully, 2 pages |
| 18 | `N1 Vol.2\Answer\N1sheet.pdf` | other (blank mark sheet) | image | read fully, 2 pages |
| 19 | `N1 Vol.2\Answer\N1script.pdf` | listening script | text + image | opened, all 19 pages seen; transcript only, content skipped |
| 20 | `N1 Vol.2\N1Q1.mp3` | listening audio | audio | not played; listed only |
| 21 | `N1 Vol.2\N1Q2.mp3` | listening audio | audio | not played; listed only |
| 22 | `N1 Vol.2\N1Q3.mp3` | listening audio | audio | not played; listed only |
| 23 | `N1 Vol.2\N1Q4.mp3` | listening audio | audio | not played; listed only |
| 24 | `N1 Vol.2\N1Q5.mp3` | listening audio | audio | not played; listed only |

Totals: 24 files. 14 PDFs: 10 read fully, 4 listening PDFs opened in full and skipped by instruction. 10 mp3 files: not played (no audio tool, and listening is out of scope). Unreadable: 0.

---

## 2. Structure per workbook

Official reference = the rules file, section 6 (N1 2017.12 and 2019.12).

### 2.1 言語知識（文字・語彙・文法）・読解 (110 min, 31 pages in both books)

| 問題 | Type | Vol.1 items | Vol.2 items | Official (rules file) | Difference |
|---|---|---|---|---|---|
| 1 | 漢字読み | 6 (1–6) | 6 (1–6) | 6 | same |
| 2 | 文脈規定 | 7 (7–13) | 7 (7–13) | 7 | same |
| 3 | 言い換え類義 | 6 (14–19) | 6 (14–19) | 6 | same |
| 4 | 用法 | 6 (20–25) | 6 (20–25) | 6 | same |
| 5 | 文法形式の判断 | 10 (26–35) | 10 (26–35) | 10 | same |
| 6 | 文の組み立て ★ | 5 (36–40) | 5 (36–40) | 5 | same |
| 7 | 文章の文法 | 5 (41–45) | 5 (41–45) | 5 | same count; Vol.1 has split blanks (see 3.7) |
| 8 | 内容理解（短文） | **3** passages × 1 (46–48) | 4 passages × 1 (46–49) | 4 | **Vol.1 has 3, not 4** |
| 9 | 内容理解（中文） | 3 passages × 3 = 9 (49–57) | 3 × 3 = 9 (50–58) | 8–9 | both 9 |
| 10 | 内容理解（長文） | 1 × 4 (58–61) | 1 × 4 (59–62) | 4 | same |
| 11 | 統合理解 (A/B) | 2 (62–63) | 2 (63–64) | 2 | same |
| 12 | 主張理解（長文） | 4 (64–67) | 4 (65–68) | 4 | same |
| 13 | 情報検索 | 2 (68–69) | 2 (69–70) | 2 | same |
| | **Total** | **69** | **70** | 69–70 | Vol.1 is 1 short in 問題8 |

Headers: every 問題 header matches the exact wording in the rules file, with these notes:

- 問題7 header in both books: "次の文章を読んで、文章全体の趣旨を踏まえて、[41]から[45]の中に入る最もよいものを…". So "趣旨を踏まえて" is the normal N1 wording. 2019.12 "内容を考えて" is the exception.
- 問題8 header names the passage count: "次の(1)から(3)の文章…" (Vol.1), "(1)から(4)" (Vol.2).
- 問題11 header in Vol.1 names the topic: "次のAとBは、[topic]についての専門家の意見である。" Vol.2 uses the generic "次のAとBの文章を読んで…".
- 問題13 header gives the page genre and, in Vol.1, the person: "右のページは、[organizer]の[notice]である。[name]さんは…しようと思っている。下の問いに…".

### 2.2 聴解 (60 min, 13 pages; out of scope, counts only)

| 問題 | Vol.1 | Vol.2 |
|---|---|---|
| 1 課題理解 | 例 + 6 | 例 + 6 |
| 2 ポイント理解 | 例 + 7 | 例 + 7 |
| 3 概要理解 | 例 + 6 | 例 + 6 |
| 4 即時応答 (3 choices) | 例 + 13 | 例 + 14 |
| 5 統合理解 | 3 (No.3 has 質問1・2) | 3 (No.3 has (1)・(2)) |

---

## 3. Distractor patterns and question styles per type

Counts cover both books (12 items per vocab type, 20 grammar items).

### 3.1 漢字読み (12 items)

| Pattern | Count | Notes |
|---|---|---|
| 2×2 grid on two sound features | 7 | Features seen: long vowel × small ょ (こうろ/こうりょ/こうろう/こうりょう shape); consonant × dakuten (しょ/じょ/きょ/ぎょ); first-mora consonant × dakuten (たん/かん × しん/じん); じん/にん × みゃく/まく; voicing × ちょ/しょ; き/し × voicing |
| 2×2 grid on-reading × kun-reading | 1 | A mixed-reading compound (湯桶読み type): on/kun for kanji 1 × on/kun for kanji 2 |
| Real words with the same okurigana and a related meaning | 4 | Two -れた/-れて verbs; one -る verb of "blocking"; one -い adjective of "clever/great". All 4 choices are real words. One distractor is often a near-synonym of the answer |
| Same first syllable, wrong second reading | 1 | り + 4 different second readings |

Invented examples:

- 2×2: 謙虚 → けんきょ / けんぎょ / げんきょ / げんぎょ.
- Real-word set: 阻む → はばむ / こばむ / いどむ / からむ (all -む verbs; こばむ is close in meaning).

New for N1 (compare rules file 1.1 rule 4): the real-word distractors share **meaning field and okurigana**, not the same kanji. The reader must know the exact kanji–word link.

### 3.2 文脈規定 (14 items)

| Pattern | Count | Invented example |
|---|---|---|
| Shared kanji or shared morpheme in all 4 choices | 6 | 不備 / 不当 / 不穏 / 不順; 強み / 深み / 高み / 重み; 見かける / 見過ごす / 見違える / 見合わせる |
| 2×2 grid of kanji | 1 | 基盤 / 基地 / 根拠 / 根源 (基・根 × 盤/地・拠/源) |
| Same meaning field, only one collocates | 5 | 不安を（一掃）する vs 追放 / 削除 / 排出; 会話が（弾む）vs other "bounce/move" verbs |
| Mimetic word set | 1 | すんなり / うっとり / ふんわり / こっそり |
| Katakana loanword set | 1 | ノウハウ / ベテラン / データベース / ライフワーク |
| **Suffix set (affix item)** | 1 | 汗（まみれ）: まみれ / ずくめ / ぐるみ / がらみ |

The affix item is important: N1 has no separate 語形成 問題, but an affix item can appear inside 問題2.

### 3.3 言い換え類義 (12 items)

| Style | Count | Notes |
|---|---|---|
| Single word → single plain word | 6 | Formal or literary target, plain answer (adverb, verb, noun) |
| Word → definition phrase | 2 | Target compound; choices are 4 short descriptive phrases (〜している / 今までになく〜) |
| Katakana ↔ native word | 2 | Katakana target with native choices, or native target with katakana choices |
| Verb → verb phrase | 1 | 4 phrases with the same frame (〜を言った ×2, 断った, 謝った) |
| Mimetic choices | 1 | 4 words of the shape Xっとした; only one matches the target emotion |

Distractor notes: one choice is often a near-opposite (deliberately ↔ carelessly; plan ↔ give up). Noun sets often share one kanji with the target (意-words).

### 3.4 用法 (12 items)

All 12 items follow rule 1.6 in the rules file: each wrong sentence becomes natural if one swaps in a specific other word. Extra sub-patterns seen:

| Sub-pattern | Count | Invented example |
|---|---|---|
| Literal kanji trap | 4 | 目覚ましい used for "woke up refreshed"; 過密 used for "flowers bloom densely" (needs 密集) |
| Near-synonym slot | 6 | 閑静 used where 安静 or 暇 belongs; 察する used where 予測 or 考案 belongs |
| Wrong subject for a verb | 2 | かなう with "hard work" (needs 報われる) or "forecast" (needs 当たる) |
| Sound-alike swap | 1 | ほどける used for ice (needs とける) |

### 3.5 文法形式の判断 (20 items)

| Pattern | Count | Invented example |
|---|---|---|
| 2×2 grid | 9 | に/と × して/あって; voice × tense of させる; の × か in ではないか; お〜になる/お〜する × 以上/うえ |
| Pattern family (same frame word) | 4 | をよそに / をもとに / を除いて / を含めて; modality endings: にすぎない / ことは否めない / に越したことはない / といっても過言ではない |
| **Same pattern with particle variants** | 1 | 次第 / 次第に / 次第では / 次第には |
| **Morpheme permutation** | 1 | 4 choices use the same pieces (で・しか・ない・こと・に) in different orders |
| Keigo direction | 2 | おいでになる / 差し上げる / まいる / 申し上げる |
| Conjunction set | 1 | もっとも / 要するに / あるいは / ついては |
| Verb form set | 1 | 読み / 読まない / 読もう / 読んで before もしない |
| Request or giving form in dialogue | 1 | 〜させてもらおうかと思って vs other forms |

Stem styles: 9 of 20 items have a scene label or a dialogue: （インタビューで）, （電話で）, （お知らせで）, （求人サイトの「よくある質問」で）, （パソコンを使いながら）. Some stems are 2–3 sentences long, and the blank depends on the sentence before.

### 3.6 文の組み立て ★ (10 items)

- ★ position: Vol.1 slot 3 in all 5 items. Vol.2: slot 1 (1 item), slot 3 (3 items), slot 4 (1 item).
- Blanks can start the sentence (no text before slot 1) or end it (only "。" after slot 4).
- Pieces range from single particles (で, の, ほど, だけ) to full clauses of 10+ characters.

### 3.7 文章の文法 (10 items)

- Vol.1 has **split blanks**: one item number covers two blanks in the text, labelled 43-a and 43-b. Each choice is a pair "a ○○ ／ b ○○". 2 of the 5 items use this form.
- Paired blanks test **adverb–ending agreement** (呼応): いったい … のか, といっても … わけでもない, たしかに … ことは間違いない.
- Other blanks test: particle variants before いい(のか); sentence-end modality; voice and causative (2×2); referent (who: ぼく / 広告主 / みんな); a one-word connective sentence (ところがである / もっともである type); demonstratives (そういう / あの).
- Genre: newspaper column (Vol.1, no intro line); novelist's essay (Vol.2, intro line "以下は、小説家が書いたエッセイである。"). Both have （注） glosses.

### 3.8 Reading (問題8–13)

Genres and layout:

- 問題8: short essays, one city-office notice from a home page (date and department at the top), one academic text. One passage per book is **vertical text (縦書き)**. Some passages have an intro line "以下は、…である。"
- 問題9–12: book extracts and one newspaper web column. Every source is credited. Many （注） glosses (up to 5).

Question styles seen (new compared with the rules file are marked NEW):

- 筆者の考えに合うのはどれか / この文章で筆者が最も言いたいことは何か.
- 筆者は、〜をどのようにとらえているか.
- ①〜とはどういう意味か / ②〜とあるが、なぜか / ②これとは何を指すか.
- ここでの〜とは何か (a term the writer defines).
- NEW: この文章では、〜をどのような例を使って説明しているか (find the analogy).
- NEW: 〜とあるが、[noun]に合うのはどれか (pick an instance of the underlined noun).
- NEW (統合理解): 〜について、AとBの観点はどのようなものか. Choices describe the stance type (raises a problem, warns, reports the present state, proposes a task).
- 統合理解 choices of the form "AもBも、〜と述べている" (Vol.2) besides "Aは〜と述べ、Bは〜と述べている".
- 主張理解 can have 4 one-word noun choices.

Distractor patterns seen (adds to rules file section 4):

- A/B role swap built from 4 descriptions: the 4 choices recombine the same 4 phrases with A and B swapped.
- "Too strong" claim: the text says X is one factor; a distractor says only X matters.
- Right concept, wrong direction: the text says the reader must keep a "normal" view to make special things; a distractor says only a strange view makes special things.
- Detail true but not the asked part (before vs after a change).

情報検索 (問題13):

- Vol.1: city art contest call. Q1 asks which entry is eligible; each wrong entry breaks one rule (theme season, prior award, number per category). Q2 asks how to learn the result; choices are a 2×2 of time (mid-January / late February) × channel (home page / phone / counter / letter).
- Vol.2: university library service page with a table (閲覧 可/不可, 貸出 可/不可). Q1 adds **a second data source inside the stem** (the student's memo table). The reader must combine the memo, the table and a time rule (a letter takes about 5 days). Q2 asks which caution is correct; each wrong rule statement changes one number or scope (full fee → half fee, 5 requests → 2 requests).

---

## 4. Explanations in the answer keys

- `N1answer.pdf` (both books): a table of 問題 → item number → correct choice number. Listening 例 answers are included. **No explanations of any kind.**
- `N1script.pdf` (both books): the full listening transcript with furigana, the question text and (for 問題3–5) the spoken choices. **No explanations.** It does not mark the key sentence.
- `N1sheet.pdf` (both books): blank mark sheets. No answers.

Consequence for the app: the workbooks give no model for explanations. We must write our own. The distractor logic above gives a natural short explanation for each type:

| Type | Explanation template (one or two lines) |
|---|---|
| 漢字読み | Name the correct reading and the trap feature (long vowel, dakuten, small ょ) or the real word that the distractor is |
| 文脈規定 | Give the collocation ("不安を一掃する") and one line on why the nearest distractor fails |
| 言い換え | Give the meaning of the target in plain Japanese or English |
| 用法 | For each wrong sentence, give the word that belongs there (record it when we write the item) |
| 文法形式 | Name the pattern and its meaning; for a 2×2 grid, name the feature that decides (voice, tense, keigo direction) |
| ★ | Show the full correct order |
| 文章の文法 | Quote the clue from the sentence before or after |
| Reading | Quote or point to the sentence that proves the answer; name the trap of the nearest distractor (too strong, reversed, wrong person) |

---

## 5. Corrections and additions to the rules file (N1)

1. **Total and 問題8 count.** N1 can have 3 short passages (Vol.1: 問題8 = 3 items, total 69) or 4 (Vol.2: total 70). Keep "4" as the default and allow 3.
2. **中文 count.** Both books have 3 passages × 3 questions = 9. The 8–9 range in the rules file stays correct.
3. **問題7 header.** "文章全体の趣旨を踏まえて" is the standard N1 wording (both books and 2017.12). Use it as the default.
4. **Split blanks in 文章の文法.** Add the form "43-a / 43-b" with paired choices "a ○○ ／ b ○○". Use it for adverb–ending agreement.
5. **Affix item inside 文脈規定.** Section 1.3 says N1 has no 語形成. Add: N1 問題2 can contain one suffix item (まみれ / ずくめ / ぐるみ / がらみ type).
6. **漢字読み distractors (rule 4).** Widen the rule: distractors are real words with the same okurigana and a related meaning, not only readings of the same kanji. Add the on/kun 2×2 grid for mixed-reading compounds. In the 12 items, the 2×2 grid covered 8 of 12 (7 sound grids + 1 on/kun grid).
7. **文脈規定 kanji grid.** Add a 2×2 kanji grid as a distractor method (2 first kanji × 2 second kanji), not only "shared kanji".
8. **言い換え choices.** Add: definition phrases, katakana ↔ native swaps and mimetic sets (Xっとした).
9. **文法形式 patterns.** Add "same pattern with particle variants" (次第 / 次第に / 次第では / 次第には), "morpheme permutation", and the に/と × して/あって grid for compound particles. Add new scene labels: （お知らせで）, （求人サイトの「よくある質問」で）, （パソコンを使いながら）.
10. **★ position.** Confirmed at N1: slot 1, 3 and 4 occur. Slot 3 is the most common (8 of 10). Blanks can be at the start or the end of the sentence.
11. **Reading question styles.** Add "どのような例を使って説明しているか", "[noun]に合うのはどれか", and the 統合理解 "観点" question with stance-type choices. Add "AもBも〜" choices.
12. **Vertical text.** One short passage per book is vertical. The app can render it horizontally; the test content does not depend on direction.
13. **情報検索.** Add: the stem can contain a second data source (a memo table). Add the "time × channel" 2×2 for action choices, and "change one number" for rule-statement distractors.
14. **Reading intro lines.** Intro lines ("以下は、…") also appear in 問題8, not only in 文章の文法.

Skipped or not checked: the 10 mp3 files were not played (no audio tool; listening is out of scope). The identification of the books as the official 公式問題集 is inferred from design and dates; no title page was in the folder.
