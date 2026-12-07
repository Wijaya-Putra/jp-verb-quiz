# JLPT question rules (post-2010 format), for writing our own questions

Purpose: this file gives the rules of each JLPT question type for the app's "JLPT" practice mode. A generator follows these rules to write **original** questions. We never copy test items. All examples are invented items or short labels in the same shape.

Scope: 言語知識 (文字・語彙, 文法) and 読解 only. This file skips 聴解 (listening).

Evidence: this version merges a first pass (about 10 sampled papers) with 10 full-read reports in `docs/research/jlpt/`. The reports read every file in `01. Studies\Japanese\JLPT\Example Tests`. See `docs/research/jlpt/coverage.md` for what each report read.

Conventions:

- "Seen" means a report saw the fact in a source.
- "(inferred)" means no report saw the fact directly.
- "(confirm on official JLPT site)" means the evidence is weak (recalled papers, reprint covers, or general knowledge). Check the official site before the app shows the fact as "the real test".
- Counts like "12 of 15" are observed counts from the reports.
- "OB1" is the official sample book 日本語能力試験 公式問題集 (2012). "OB2" is 公式問題集 第二集 (2018). The folders `JLPT Workbook\Nx Vol.1` and `Vol.2` are these books (see section 9).

---

## 0. Universal rules

1. Every item has exactly 4 choices, numbered 1・2・3・4. Exactly one choice is correct. All 5 levels, all types, every post-2010 paper. (Old pre-2010 papers sometimes used A・B・C・D.)
2. Every header uses the frame 「…最もよいものを、1・2・3・4から一つ選びなさい」 (N1–N2), 「…一つえらびなさい」 (N3), or 「…いちばん いい ものを 一つ えらんで ください」 (N4–N5).
3. Answer positions are balanced in the official books (for example N2 Vol.1: 19/18/20/18 for positions 1–4; runs of the same answer go up to 3). The generator must shuffle the correct position evenly.
4. The official answer keys (正答表) have **no explanations**. We write our own. Section 8 gives a model.
5. Our own rule (not a test fact): distractor kanji must be real kanji. Old papers (pre-2010) used invented kanji shapes. We do not, because the app cannot show them reliably.
6. Furigana: in N3 vocabulary items, the target word has no furigana. Other kanji above the level carry furigana. All kanji in N3 文脈規定 choices carry furigana. N4–N5 文法・読解 booklets put furigana on kanji. The UI must support ruby text.

---

## 1. Current layout: item counts by level and type

"Current" means the latest layout in the sources: N1 2021.7, N2 2019.12–2021.7, N3 2020.12–2021.7, N4 OB2 (2018), N5 OB2 (2018). Item numbers run on through each paper.

| Type | N5 | N4 | N3 | N2 | N1 |
|---|---|---|---|---|---|
| 漢字読み | 12 | 9 | 8 | 5 | 6 |
| 表記 | 8 | 6 | 6 | 5 | — |
| 語形成 | — | — | — | 3 | — |
| 文脈規定 | 10 | 10 | 11 | 7 | 7 |
| 言い換え類義 | 5 | 5 | 5 | 5 | 6 |
| 用法 | — | 5 | 5 | 5 | 6 |
| 文法形式の判断 | 16 | 15 | 13 | 12 | 10 |
| 文の組み立て ★ | 5 | 5 | 5 | 5 | 5 |
| 文章の文法 | 5 (2 texts) | 5 | **4** ¹ | 5 | **4** ¹ |
| 内容理解（短文） | 3 | 4 | 4 | 5 | 4 |
| 内容理解（中文） | 2 | 4 | 6 | 8 | 9 |
| 内容理解（長文） | — | — | 4 | — | 4 ² |
| 統合理解 | — | — | — | 2 | 2 |
| 主張理解（長文） | — | — | — | 3 | 4 |
| 情報検索 | 1 | 2 | 2 | 2 | 2 |
| **Total** | **67** | **70** | **73** | **72** | **69** |

Notes:

1. N3 and N1 文章の文法 have 4 blanks from 2020.12 (N3: 2020.12 recalled key and 2021.7 compiled paper; N1: 2020.12 key and 2021.7 page). All sources are recalled or reprinted. (confirm on official JLPT site)
2. N1 長文 had 3 questions in 2020.12 (total 68). All other N1 papers have 4.

### 1.1 Variation inside one layout (a generator must allow it)

| Level | Type | Normal | Variant seen |
|---|---|---|---|
| N5 | 漢字読み | 12 | 10 in OB1 (vocabulary total 33) |
| N4 | 文脈規定 | 10 | 9 in OB1 (answer key 16–24; vocabulary total 34) |
| N4 | 短文 | 4 passages × 1 Q | 3 passages, one with 2 Q (3 of 6 papers). The header can still say (1)から(4). Always 4 questions. |
| N3 | 文脈規定 | 11 | 9 in OB1 (a short sample; do not copy) |
| N2 | 中文 split | 3+3+2 (2019.12) | 3+2+3 (2021.7). The 2-question passage can be the 2nd or the 3rd. |
| N1 | 短文 | 4 | 3 in OB1 (total 69) |
| N1 | 中文 | 9 (3+3+3) | 8 (3+3+2) in 2019.12 |

### 1.2 Past layouts (short)

- **N2:** 75 items (語形成 5, 中文 9; 2010.7–2018.7, and both official books) → 73 items (語形成 3, 中文 9; 2018.12, 2019.7) → 72 items (語形成 3, 中文 8; from 2019.12). Seen in the answer keys. Do not mix layouts in one mock test.
- **N1:** 71 (2010.7, 2010.12: 統合理解 had 3 Q) → 70 (2011.7–2019.7) → 69 (2019.12: 中文 8) → 68 (2020.12: 文章の文法 4, 長文 3) → 69 (2021.7: 文章の文法 4). There was no July 2020 test.
- **N3:** 74 (35 + 39) from 2010.7 to 2019.12, in all 19 papers. 73 from 2020.12 (文章の文法 4). (confirm on official JLPT site)
- **N4:** 69–70 in all post-2010 sources. No change seen.
- **N5:** 65–67 in all post-2010 sources. No change seen.

Caution: the folder has no N4 or N5 test-day paper after 2014. Counts after 2020 for N4 and N5 are not verified. (confirm on official JLPT site)

---

## 2. Papers, times and numbering

| Level | Papers (言語知識 + 読解) | Time | 問題 labels |
|---|---|---|---|
| N1 | 1 paper: 言語知識（文字・語彙・文法）・読解 | 110 min (OB1, OB2 covers) | 問題1–13 |
| N2 | 1 paper: same title | 105 min (OB1, OB2 covers; time guide image) | 問題1–14 |
| N3 | 2 papers: 文字・語彙 / 文法・読解 | 30 / 70 min (OB1, OB2; 2018.12 and 2019.7 info pages) | 問題1–5, then 問題1–7 |
| N4 | 2 papers | Official books: **30 / 60 min**. Chinese reprints: 25 / 55 min. | もんだい1–5, then もんだい1–6 |
| N5 | 2 papers | Official books: **25 / 50 min**. A reprint table: 20 / 40 min. | もんだい1–4, then もんだい1–6 |

Time note: the official books (2012, 2018) print 30/60 (N4) and 25/50 (N5). The shorter times (N4 25/55, N5 20/40) are the times after the 2020 change (inferred; confirm on official JLPT site). The first version of this file called 25/55 and 20/40 "seen". They came from reprint covers, not from official booklets.

Numbering:

- N1 and N2 number items continuously from 1 to the end of the paper (69–75, by layout).
- N3–N5 restart at 1 in the 文法・読解 paper. Inside that paper, reading items continue the grammar numbers. The 問題 numbers also continue (N3: grammar 問題1–3, reading 問題4–7).
- When a section loses an item, all later numbers shift down. A generator must not hard-code item numbers (for example N2 文章の文法 is 50–54 in the 75-item layout and 48–52 in the 72-item layout).
- In 文章の文法, the blank label is the item number in a box (＿48＿). The header names the first and last numbers.

Header style:

- N1–N2: 問題, kanji, 選びなさい.
- N3: 問題, kanji with some kana (つぎの, えらびなさい, ことば).
- N4–N5: もんだい, polite form (えらんで ください), and spaces between phrases (分かち書き) in the 言語知識 parts. N5 uses kana for more words (ぶんしょう, しつもん, こたえ).
- Every もんだい in the official N4–N5 books starts with a worked example (れい) and a small answer-sheet image. The ★ section in N1–N5 official books has a printed 問題例 with a 解答のしかた / 答え方 box.

---

## 3. Header source rule

Prefer printed official scans for header wording. Ranking:

1. The official sample books OB1 and OB2 (folders `JLPT Workbook\…`, N4 `2017.7`, N5 `2017.7`). Printed, clean.
2. Scans of printed test papers (N1 2018.7, 2019.7, 2021.7; N2 2021.7).
3. Retyped reprints (N1 typed papers 2010–2017, N2 `N2-2011-07` to `N2-2019-12`, N3 `N3-20xx-xx`, the N4/N5 Chinese 高清打印版 reprints). Use them for counts. Do not trust small wording details.
4. Recalled papers (N1 2018.12, 2020.12; N2 2020.12; N3 2019.12, 2020, 2021.7). Weak evidence for wording.

Known copy errors in retyped or recalled papers (do not treat as variation):

- N1 2016.12 and 2017.7 typed PDFs reuse the 2016.7 問題13 header. N1 2021.7 reuses the 2018.7 問題13 header. N1 2019.12 `阅读.docx` has a museum header over a grant-notice body.
- N2 2011.12 問題14 header names a job seminar over a museum page. N2 2013.12 and 2014.7 reuse the 2013.7 問題12 header.
- N3 2017.7 問題7 header names a zoo poster over a hiking poster. N3 2015.12 prints ★ as ＊.
- Typos: 「意見が最も近い」, 「次の読み方として」, 「次の文書を読んで」, 「次に文章を読んで」, 「後ろの問に」.
- Choice separators 「1、2、3、4」 or 「1．2．3．4」 are typing artifacts. Printed papers use 「1・2・3・4」.

---

## 4. 文字・語彙 types

### 4.1 漢字読み (kanji reading)

Levels: N1–N5. Counts: N1 6, N2 5, N3 8, N4 9, N5 12 (10 in OB1).

Headers (exact, printed sources):

> N1–N2: 問題1 ＿＿＿の言葉の読み方として最もよいものを、1・2・3・4から一つ選びなさい。

> N3: 問題1 ＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。

> N4–N5: もんだい1 ＿＿＿の ことばは ひらがなで どう かきますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。

Item shape:

- Stem: one sentence with one underlined word. The underline can cover a kanji compound, an inflected verb or adjective (映った, 楽しかった, 〜ないで), or a counter phrase (三つ, 八本).
- Choices: 4 hiragana strings.

Two distractor families:

**A. Sound grid (mostly 音読み compounds).** Pick 2 sound features. Make each right or wrong. The 4 combinations are the 4 choices. Features seen:

- dakuten / handakuten (は/ば/ぱ, か/が, た/だ), also on the first mora (く/ぐ, せ/ぜ).
- long vowel vs. short (きゅう/きゅ, こう/こ, しょう/しょ). Both kanji can carry the long/short swap.
- small っ vs. full mora (ふっ/ふく, がっこう/がこう), often with a handakuten change (はっぴゃく/はちひゃく).
- yōon vs. plain (しゅ/しょ, りょ/ろ).
- another on-reading of one kanji (せい/さい, せつ/さつ), or one kanji fixed and 3 other on-readings for the other kanji.
- on vs. kun for a mixed-reading word (湯桶読み type): a 2×2 of on/kun for kanji 1 × on/kun for kanji 2 (seen at N1, N3, N4, N5). Invented: 手紙 → てがみ / しゅがみ / てし / しゅし.
- kun reading of the 2nd kanji inside an on-compound (N3 workbook: ちゃく vs つく).
- numbers and counters (N5): なん/なに × にん/ひと; ろっぽん/ろくぽん.
- 熟字訓 and special readings: use a plausible regular reading and a dakuten swap. Invented: 眼鏡 → めがね / がんきょう / めかね / がんけい.

Invented grid: 計画 → けいかく / けいがく / けかく / けがく.

**B. Real-word set (mostly 訓読み words).** All 4 choices are real words of the same shape. The reader must link kanji and meaning.

- Same okurigana, same inflection, other real verb or adjective. Often near in meaning at N1. Invented: 拒んで → こばんで / うらんで / おがんで / にくんで.
- Same-category nouns (body, weather, family, seasons, directions, places, animals). Seen at N5, N4, N3 and N2. Invented: 肩 → かた / うで / ひざ / こし.
- Same-ending adjectives, often with the antonym. Invented: 重い → おもい / かるい / あつい / ひくい.
- -やか / -らか adjectives with 3 other -やか words (N1, 3 times).

Observed mix:

| Level | Source | Sound grid | Real-word set | Other |
|---|---|---|---|---|
| N1 | 16 papers, 96 items | 60 (63%); every paper has 3–5 | 36 (37%); every paper has 2–3 | 3 of the 36 use non-word kun readings |
| N1 | OB1+OB2, 12 items | 8 (7 sound + 1 on/kun) | 4 | — |
| N2 | papers, per paper of 5 | 2–3 | 2 | 0–1 noun or special reading |
| N2 | OB2, 5 items | 3 | 2 | — |
| N3 | 17 papers, per paper of 8 | about 5 | about 3 | — |
| N3 | OB1+OB2, 16 items | 12 | 4 (3 okurigana + 1 category) | — |
| N4 | 6 sets, 54 items | about 20 | about 32 (20 category + 12 okurigana) | wrong on-reading + voicing |
| N5 | 4 sets, 46 items | 22 (48%) | 24 (20 category + 4 okurigana) | — |

Generator rules:

1. Mix both families in every set. Use the level mix above (N1–N3: grid is the majority; N4–N5: about half and half).
2. **Real-word distractors are allowed and common.** About 1 in 3 grid cells is a real word with other kanji (hujiang analyses, N3). Family B uses only real words. The first version of this file had a rule "a distractor must not be a correct reading in another context". That rule is removed. New rule: a distractor can be a real word, and it can even be another reading of the same kanji (seen: 方 → ほう / かた at old 3級). It must not be a correct reading of the target word **in this sentence**.
3. Non-word kana strings are normal grid cells. A grid can include an impossible reading with っ.
4. Keep the 4 strings within about ±1 mora. This is a guideline. Real-word sets break it.

### 4.2 表記 (writing in kanji or katakana)

Levels: N2–N5. N1 has no 表記 (all 22 papers). Counts: N2 5, N3 6, N4 6, N5 8.

Headers (exact):

> N2: 問題2 ＿＿＿の言葉を漢字で書くとき、最もよいものを1・2・3・4から一つ選びなさい。

> N3: 問題2 ＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。

> N4–N5: もんだい2 ＿＿＿の ことばは どう かきますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。

Item shape: the target word is underlined in hiragana. Choices are 4 written forms in kanji (or katakana at N5).

Distractor patterns:

1. **2×2 kanji grid.** Each kanji of a 2-kanji word gets one partner. At N2 the partner is mainly a **same-reading** kanji (OB2: 3 of 5). Invented: ほけん → 保険 / 保検 / 補険 / 補検. At N3–N5 the partner is a look-alike or a same-reading kanji. Invented: 復習 → 復習 / 複習 / 復週 / 複週. One wrong cell can be a real word.
2. **Shared radical or shared phonetic part.** One kanji is fixed. The other slot has 4 kanji with the same radical or phonetic part. Invented: ゆげ → 湯気 / 渇気 / 温気 / 汁気 (all 氵). Phonetic sets seen: 侖 (輪/論/諭/輸), 莫 (幕/募/暮/墓). For a kun verb, 4 single kanji that share one component, with the same okurigana. Invented: 持って → 持って / 待って / 特って / 侍って. Radicals seen: 氵, 疒, 辶, 糸, 頁, 艹, 火, 囗, 言, 宀, 隹. This is the most common single pattern in the N3 official books (5 of 12).
3. **Meaning-near kanji with the same okurigana.** Invented: おもい → 重い / 厚い / 硬い / 太い.
4. **Same-category kanji.** Seasons, colours, directions, family, numbers, times of day. Invented: きた → 北 / 南 / 東 / 西.
5. **Same first kanji, 4 real compounds** (N2). Invented: いてん → 移転 / 移動 / 移住 / 移行.
6. **Okurigana grid** (N5, old 3級). A 2×2 of kanji × okurigana length. Invented: おおきい → 大きい / 大い / 太きい / 太い. Old papers also used okurigana errors as one feature (考えた / 考がえた).
7. **Katakana look-alikes (N5 only).** ツ/ソ, シ/ン, ワ/ウ, タ/ク in a 2×2 grid. Invented: タクシー → タクシー / クタシー / タクツー / クタツー. No katakana item was seen at N4.

Observed mix:

| Level | Source | Main patterns (count) |
|---|---|---|
| N2 | OB2, 5 | same-reading grid 3, shared-component kun verb 2 |
| N3 | OB1+OB2, 12 | shared radical/phonetic 5, grid 4, meaning okurigana 2, category 1 |
| N3 | 17 papers, per 6 | grid 3–4, single kanji + okurigana (shared radical or field) 2–3 |
| N4 | 6 sets, 36 | look-alike with okurigana about 18, grid about 10, category about 8 |
| N5 | 4 sets, 32 | look-alike single 14, category 6, grid 5, katakana grid 4, okurigana grid 2, meaning set 1 |

Generator rules: use real kanji only. Combinations need not be real words (most are non-words).

### 4.3 語形成 (word formation)

Levels: N2 only as a separate 問題. Count: **3** (from 2018.12); 5 before 2018.12 and in both official books.

Header (exact; the same text as 問題4):

> 問題3 （　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。

Item shape: a sentence with a blank directly before or after a word. The blank takes a prefix or a suffix. Choices are 4 affixes, mostly single kanji.

Distractor rules:

- 3 affixes of the same position and type (prefix with prefixes, suffix with suffixes), so form alone cannot reject them. Each distractor forms real words with other nouns. Invented: （非）公開 → 不 / 未 / 無 / 非. スポーツ（界） → 界 / 圏 / 層 / 帯.
- The 不 / 未 / 無 / 非 set recurs in many papers. It is the most reusable set.
- Prefixes and suffixes mix in one set (OB2: 2 prefixes + 3 suffixes; 2011.7: 4 prefixes + 1 suffix).
- Seen prefixes: 高, 未, 準, 非, 別, 現, 古. Suffixes: 観, 式, 界, 状, 色.
- Kun-reading suffix in kanji with furigana (OB2). 4 meaning-field choices. Invented: 勉強（漬け） → 漬け / 浸し / 溶け / 満ち.
- Kana suffixes occur (かけ / ぬけ / おき / あき shape).

Affix items in other levels: there is no separate 語形成 at N1, N3, N4 or N5. But one affix item can appear inside 文脈規定:

- N1 (OB1 or OB2): one suffix item. Invented: 汗（まみれ） → まみれ / ずくめ / ぐるみ / がらみ.
- N3: about 1 in 3 papers, and 1 in the official books. Sets seen: 製, 差, 料/金/値/賃, 全, 前後, 的, 者, 産/製/作/品.
- Old 3級 (≈N4): one suffix item (日本＿ → せい).

### 4.4 文脈規定 (word in context)

Levels: N1–N5. Counts: N1 7, N2 7, N3 11, N4 10 (9 in OB1), N5 10.

Headers (exact):

> N1–N2: （　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 (問題2 at N1, 問題4 at N2)

> N3: 問題3 （　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。

> N4: もんだい3 （　）に なにを いれますか。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。

> N5: もんだい3 （　　）に なにを いれますか。… (OB1) / （　　）に なにが はいりますか。… (OB2, 2013.7)

Item shape: one sentence (sometimes 2) with one blank. Choices are 4 words of the **same part of speech and the same inflection**. "Same form" means the same inflection, not the same adjective class (an い- and a な-adjective can both appear in past form).

Distractor patterns:

1. **Same field, wrong collocation.** All 4 relate to the topic. Only one collocates. Invented: 不安を（一掃）する vs 追放 / 削除 / 排出.
2. **Shared kanji or morpheme.** Invented: 不備 / 不当 / 不穏 / 不順. 見かける / 見過ごす / 見違える / 見合わせる. 厚み / 丸み / 赤み / 温かみ.
3. **2×2 kanji grid** (N1). Invented: 基盤 / 基地 / 根拠 / 根源.
4. **Mimetic set of one shape.** Sound-alikes, not meaning-alikes. Invented: ぶらぶら / ぐらぐら / がらがら / ばらばら; ぐったり / しっかり / すっきり / ぎっしり.
5. **Katakana set.** Invented: ノウハウ / ベテラン / データベース / ライフワーク. N1 also uses katakana adverbs with に.
6. **Affix item** (see 4.3).
7. **N4–N5: everyday sets.** Tools, places, rooms, wearing verbs (かける / はく / きる / かぶる), counters (ほん / まい / さつ / だい), units (ど / メートル / グラム).
8. **Old N4-level only: お〜 nouns and greeting replies** (おみまい / おいわい / おみやげ; ざんねんですね / おめでとうございます). Seen in old 3級 papers only. (inferred for current N4)

Word-class quota per set (observed):

| Level | Mix per set |
|---|---|
| N1 (7) | about 3 kanji nouns (often する-nouns), 1 katakana, 1–2 verbs, 1 adverb or mimetic, 1 adjective; single-kanji nouns occur |
| N2 (7) | OB2: 7 different classes (する-noun, mimetic, katakana, noun, adjective in past form, な-adverb with に, compound verb in て-form). Papers: 3–4 kanji nouns, 1–2 verbs, 1 adverb or mimetic, 0–1 katakana |
| N3 (11) | 4–5 kanji nouns, 1 katakana (16 of 17 papers), 1–2 adverbs, 1 mimetic (15 of 17), 2–3 verbs (often compound verbs), 1 adjective, affix in about 1 of 3 papers |
| N4 (10) | 4–5 nouns, 2–3 verbs, 1 adverb or な-adjective, 1 katakana, sometimes 1 counter |
| N5 (10) | about 4 nouns, 3 verbs, 2 adjectives, 1 counter or unit (40 items: 15 / 13 / 8 / 4) |

Picture items (N5 OB1, 2 items): count objects in a picture; choose a position word for a picture (うえ / した / よこ / そば). Our app skips these or needs image choices.

Generator rule: each distractor must be grammatical in the blank. It must fail only on meaning or collocation.

### 4.5 言い換え類義 (paraphrase)

Levels: N1–N5. Counts: N1 6, N2 5, N3 5, N4 5, N5 5.

Headers (exact):

> N1–N2: ＿＿＿の言葉に意味が最も近いものを、1・2・3・4から一つ選びなさい。 (問題3 at N1, 問題5 at N2)

> N3: 問題4 ＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。 (no のことば before に; OB1, OB2 and papers)

> N4–N5: もんだい4 ＿＿＿の ぶんと だいたい おなじ いみの ぶんが あります。1・2・3・4から いちばん いい ものを ひとつ えらんで ください。

Item shape:

- N1–N3: one underlined word or phrase. Choices are 4 words or short phrases in the same form.
- N4–N5: the **whole sentence** is underlined. Choices are 4 full sentences. Usually one word differs. A 2×2 item changes 2 words. A definition item changes a phrase.

Distractor patterns:

1. **Same form, different meaning.** All 4 fit grammatically. Often one is a near-opposite. Invented: たちまち → すぐに / ゆっくり / ときどき / やっと.
2. **Plain-word answer.** The target is formal, literary, idiomatic or katakana. The answer is plain. Invented: ついている → 運がよかった; スケジュール → 予定.
3. **Definition phrase in a fixed frame.** All 4 choices keep one frame and swap one word. Invented: 無口な人 → 話す量が少ない / 知識が少ない / 意見が少ない / 話題が少ない.
4. **2×2 grid — seen at all levels.** N1 (2021.7 paper): 予定がずれ込む → 早くなる / 遅くなる / 多くなる / 少なくなる. N2 (OB2): 気分 / 運 × よかった / 悪かった. N3 (about 1 in 4 papers): どなられた → 大声で怒られた / 小声で怒られた / 大声で笑われた / 小声で笑われた. N4–N5: ほんとう / ゆうめい × です / じゃありません. The first version of this file said "N4–N5 only". That was wrong.
5. **Two antonym pairs** (N3). Invented: ふえた → 多くなった / 少なくなった / 高くなった / 低くなった.
6. **Mimetic choices of one shape** (N1): 4 words of the shape Xっとした.
7. **Direction swap (N4–N5).** Giving/receiving, lending/borrowing, import/export, often as a 2×2 (direction × verb). Invented: ゆにゅうして いる → ほかの 国から 買って / ほかの 国に 売って / ほかの 国から もらって / ほかの 国に あげて.
8. **N4–N5 sets.** Same-category sentences (family, time, actions). Definition of a place (〜は 〜する ところです). Quoted-speech paraphrase (ほめる → 「よく できましたね」と 言いました). Negated antonym (うるさくなかった → しずかでした). Time arithmetic (おととい → ふつか まえ).

Phrase or sentence choices at N3: about 1 item per paper. The official N3 books have none. So 0–1 per set.

### 4.6 用法 (usage)

Levels: N1–N4. N5 has none (all 4 N5 sets). Counts: 5 or 6 (N1 6).

Headers (exact):

> N1–N2: 次の言葉の使い方として最もよいものを、1・2・3・4から一つ選びなさい。 (問題4 at N1, 問題6 at N2)

> N3: 問題5 つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。

> N4: もんだい5 つぎの ことばの つかいかたで いちばん いい ものを 1・2・3・4から ひとつ えらんで ください。

Item shape: the stem is the target word only. The 4 choices are full sentences. Each contains the target word (underlined).

**Core rule (seen in every sampled item at every level):** each wrong sentence uses the target where one specific other word belongs. The other word is the "fix word". Swap in the fix word, and the wrong sentence becomes natural.

Sub-patterns (counts from the official books):

| Sub-pattern | Seen | Invented example |
|---|---|---|
| Near-synonym slot | all items (N1 6 of 12 as the main pattern, N2 15 of 15 wrong sentences, N3 10 of 10) | 延長 used for "postpone a trip" (fix: 延期) |
| Literal kanji trap | N1 4 of 12, N3 2 of 10 | 目覚ましい used for "woke up refreshed" |
| One meaning field for all 3 fix words (verb target) | N2 | さびる: fix words 腐る / 濁る / 枯れる |
| Wrong subject for a verb | N1 2 | かなう with "hard work" (fix: 報われる) |
| Sound-alike swap | N1 1 | ほどける used for ice (fix: とける) |
| Speech-act swap | N3 1 | 命令 used for a request, an invitation, a question |
| Form confusion with a related word | N3 1 | 急に used for "hurriedly" (fix: 急いで) |
| Adverb misuse of a な-adjective | N2 1 | 大げさに used as "a lot" |
| Wrong situation (N4) | N4 | さいきん used for a future event; おと used for a voice (fix: こえ) |

Target mix: N1 about 7 kanji nouns, 3 verbs, 2 adverbs, 2 other of 14. N3 5 verbs, 3 する-nouns, 2 な-adjectives of 10. N2 kanji nouns, な-adjectives, compound verbs and kana adverbs.

Old N4-level evidence only: greeting phrases and keigo verbs as targets (かしこまりました, さしあげる). Not seen in post-2010 N4. (inferred)

Generator rule: store the fix word with each wrong sentence. The fix word is the explanation.

---

## 5. 文法 types

### 5.1 文法形式の判断 (grammar form)

Levels: N1–N5. Counts: N1 10, N2 12, N3 13, N4 15, N5 16.

Headers (exact):

> N1–N2: 次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。 (問題5 at N1, 問題7 at N2)

> N3: 問題1 つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。

> N4–N5: もんだい1 （　）に 何を 入れますか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。

Item shape:

- Stem: one sentence, a dialogue A「…」B「…」, or a text with a scene label: （会社で）, （電話で）, （内線電話で）, （インタビューで）, （お知らせで）, （説明書で）, （求人サイトの「よくある質問」で）, （パソコンを使いながら）, （駅のホームで）, （ケーキ屋で）, （タクシーで）, （店で）. Some N1 stems are 2–3 sentences, and the blank depends on the sentence before.
- Dialogue share: N1 9 of 20 (OB), N2 4 of 24 (OB), N3 15 of 26 (OB), N5 about half.
- One blank. Paired blanks (は／は, に／に, verb／verb) occur at N5 and N4.
- Choices: particles, adverbs, patterns, or full verb endings.

Distractor patterns (with official-book counts where known):

1. **Pattern family** with a shared head or tail. Invented: をよそに / をもとに / を除いて / を含めて. N1 4 of 20, N2 5 of 24, N3 8 of 26.
2. **2×2 grid on the ending.** Tense × voice, potential × negation, hearsay × appearance, に/と × して/あって. N1 9 of 20, N2 3 of 24, N3 3 of 26, N5 about 7 of 64 (tense × polarity).
3. **Same pieces reordered** (morpheme permutation). All 4 choices use the same morphemes in a different order. Invented: でしかないことに / にしかないことで / … ; だけのことに / のことだけに / にだけのこと / のことにだけ. N2 OB1 4 of 12, N1 1 of 20. It tests the fixed form of a pattern.
4. **Same pattern, particle variants.** Invented: 次第 / 次第に / 次第では / 次第には (N1).
5. **Keigo direction.** 4 honorific or humble forms; only one has the right actor. N1 2 of 20, N2 2 of 24, N3 3 of 26; in all 17 N3 papers.
6. **Modality or sentence-end set.** Invented: にすぎない / ことは否めない / に越したことはない / といっても過言ではない. N2 3, N3 6.
7. **Adverb set.** N2 2, N3 2, N5 about 7 (one adverb needs a negative verb, as あまり).
8. **Verb forms of one verb** before a fixed ending. Seen at N5 (飲む / 飲み / 飲んで / 飲んだ + ながら), N4, N3, N2 (あきらめ / あきらめて / あきらめる / あきらめた + かける) and N1. Not N5-only.
9. **Particle set.** N5 about 26 of 64, N4 5–6 per paper (compound: までに / までは / までも), N2 2 of 24.
10. **Question words and demonstratives** (N5, about 9 of 64).
11. **Casual contractions in dialogue** (N2, N3): てる / ちゃう / とく / なきゃ / って.
12. **Set phrase in a scene** (N5): ください / どうぞ / ありますか.
13. **Others seen:** voice set (N3), third-person desire 〜がる (N3), giving/receiving set (N4, N5), conjunction set (N1), hypothesis frame 仮に〜とします (N2), time-order words (N5: まえに / のまえに / あとに / のあとに).

Generator rule: all 4 choices must be real, well-formed grammar. The context must rule out 3 of them.

### 5.2 文の組み立て (★ sentence building)

Levels: N1–N5. Count: 5 at every level.

Headers (exact):

> N1–N2: 次の文の ＿★＿ に入る最もよいものを、1・2・3・4から一つ選びなさい。 (問題6 at N1, 問題8 at N2)

> N3: 問題2 つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。

> N4–N5: もんだい2 ＿★＿に 入る ものは どれですか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。

A printed (問題例) and a 解答のしかた / 答え方 box follow the header in the official books (N4: 1. 正しい 文を 作ります。 2. ★ に 入る 番号を 黒く 塗ります。).

Item shape: a sentence or dialogue with 4 slots ＿ ＿ ★ ＿. The choices are the 4 pieces in shuffled order. The answer is the piece in the ★ slot. Pieces range from single particles (N5: に, を, の) to clauses of 10+ characters (N1). A piece can be a quoted clause in 「」. The slots can start the sentence or end it.

**★ position (observed counts):**

| Source | Slot 1 | Slot 2 | Slot 3 | Slot 4 |
|---|---|---|---|---|
| N1 papers with full keys (2013.12, 2019.7, 2020.12; 15 items) | 0 | 3 | 12 | 0 |
| N1 OB1 + OB2 (10 items) | 1 | 0 | 8 | 1 |
| N2 2011.7 paper (5 items) | 0 | 0 | 5 | 0 |
| N2 OB1 + OB2 (10 items) | 0 | 0 | 9 | 1 |
| N3 OB1 + OB2 (10 items) | 0 | 1 | 9 | 0 |
| N4 (6 sets) | 0 | 1 (OB2 item 16) | almost all | 0 |
| N5 (4 sets, 20 items) | 0 | 1 | 19 | 0 |

Resolution of a conflict between reports: the N1 papers report says slot 1 and slot 4 are "not confirmed" at N1. That is true for the keyed past papers. But the N1 official books show slot 1 once and slot 4 once (seen on the page), and the N2 official book shows slot 4 once. So slot 1 and slot 4 exist, but only in official sample books, only at N1–N2, and in 3 of about 100 counted items. Generator rule: slot 3 in about 85–90% of items, slot 2 in about 10%. Use slot 1 or 4 rarely, and only at N1–N2. Never use slot 1 or 4 at N3–N5.

Note: a Chinese reprint moved the ★ of OB2 N4 item 16 from slot 2 to slot 3. Reprints are not evidence for ★ position.

Generator steps:

1. Write one correct sentence.
2. Cut a span into exactly 4 pieces.
3. Check that only one order is grammatical. Put a pattern head (上で, 以来, 初めて) and its tail in different pieces that must be adjacent. This makes the order unique.
4. Choose the ★ slot (rule above).
5. Shuffle the pieces as choices 1–4. Do not reuse one answer pattern across items.

There are no separate distractors. Difficulty comes from pieces that can attach in more than one way, or that look like duplicates (タクシーに / タクシーで).

### 5.3 文章の文法 (grammar in a text)

Levels: N1–N5. Counts: N1 4 (5 until 2019.12), N2 5, N3 4 (5 until 2019.12), N4 5, N5 5. (N1 and N3 4-blank counts: confirm on official JLPT site.)

Headers (exact):

> N1: 問題7 次の文章を読んで、文章全体の趣旨を踏まえて、[41]から[45]の中に入る最もよいものを、1・2・3・4から一つ選びなさい。 (OB1, OB2, most papers 2010.12–2018.7, and 2021.7 with "41から44")

> N2: 問題9 次の文章を読んで、文章全体の内容を考えて、[48]から[52]の中に入る最もよいものを、1・2・3・4から一つ選びなさい。

> N3: 問題3 つぎの文章を読んで、文章全体の内容を考えて、[19]から[23]の中に入る最もよいものを、1・2・3・4から一つえらびなさい。 (from 2020.12: 19から22)

> N4: もんだい3 [21]から[25]に 何を 入れますか。文章の 意味を 考えて、1・2・3・4から いちばん いい ものを 一つ えらんで ください。

> N5: もんだい3 [22]から[26]に 何を 入れますか。ぶんしょうの いみを かんがえて、1・2・3・4から いちばん いい ものを 一つ えらんで ください。

Header variation: the N1 2019.12 paper uses 「内容を考えて」. Early papers (N1 2010.7, 2012.12; N2 2010.7, 2011.7; N3 2010.7, 2012.7) have no middle phrase. Use the form above for each level.

Intro line and genre:

| Level | Genre | Length per text | Intro line shape |
|---|---|---|---|
| N1 | writer's essay, book review, newspaper column, newspaper essay | 660–960 | 以下は、作家が書いた文章である。 / 以下は、小説『…』についての書評である。 Some texts have no intro. |
| N2 | magazine column (both OB), student composition (about 6 papers), Q&A column, biography | 550–650 | 以下は、雑誌のコラムである。 / 以下は、留学生が書いた文章である。 |
| N3 | student composition with a title and a name (16 of 17 papers, both OB); a letter once | 400–500 | 以下は、留学生が書いた作文である。 |
| N4 | composition with a title and a name; 2 linked emails once (2013.12) | 260–330 | 下の 文章は、留学生の 作文です。 |
| N5 | **2 short student texts on one topic** in all 4 sets (blanks 22–23 in text 1, 24–26 in text 2) | 105–140 each | 日本で べんきょうして いる 学生が「…」の ぶんしょうを 書いて、クラスの みんなの 前で 読みました。 |

What the blanks test (seen):

- Conjunctions and adverbs (しかし / むしろ / とはいえ / つまり / それに / だから).
- Demonstratives and reference (こういう / そんな / こうして / それら); a reference noun phrase (pick the subgroup named in the sentence before).
- Giving and receiving, voice, benefactive (教えてくれました / 教えてもらいました / 言われて / 言わせて).
- Tense, aspect, change of state (〜てくる / 〜ていく; 泳げるようになりました / 泳げることになりました).
- Sentence-end modality (思うようだ / 思うからだ / 思ったのである; かもしれません / はずがありません).
- Viewpoint (who feels what).
- Particles (も / なら / さえ / だけ; N5 4 of 20).
- N2: a rhetorical question to the reader (〜をご存じだろうか) and a cleft sentence (こうして生まれたのが、…なのだ).
- N3: an embedded question word (なぜなのか / だれなのか).
- N5: 2×2 verb grids (7 of 20), invitation and request endings, a whole-sentence choice.
- **Split blanks (N1 OB1):** one item number covers 2 blanks, 43-a and 43-b. Choices are pairs 「a ○○ ／ b ○○」. They test adverb–ending agreement (いったい … のか; たしかに … ことは間違いない). 2 of 5 items in OB1.

Generator rule: each blank must need information from outside its own sentence. This is the difference from 5.1.

---

## 6. 読解 types

General rules for all reading items:

- 4 choices. Choices are short sentences or noun phrases.
- Questions follow the passage order.
- Passage intro lines 「以下は、…である。」 / 「これは、…である。」 appear in short and mid passages too, not only in 文章の文法.
- Essay passages end with a source line （著者『書名』出版社による）. Hard words get （注） glosses (up to 5–7).
- Some N1 passages are vertical text (縦書き), one per official book. The app can show them horizontally.
- Character counts below are approximate (passage body only).

### 6.1 Reading headers (exact)

| Level | 短文 header | Other reading headers |
|---|---|---|
| N1–N2 | 次の(1)から(4)の文章を読んで、後の問いに対する答えとして最もよいものを、1・2・3・4から一つ選びなさい。 (N2: (1)から(5)) | 中文: 次の(1)から(3)の文章を読んで、… 長文 / 主張: 次の文章を読んで、… 統合: 次のAとBの文章を読んで、… 情報検索: 右のページは、[document]である。下の問いに対する答えとして… |
| N3 | 問題4 つぎの(1)から(4)の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。 | 問題5 つぎの(1)と(2)の文章を読んで、質問に答えなさい。答えは、… 問題6 つぎの文章を読んで、… 問題7 右のページは、[document]である。これを読んで、下の質問に答えなさい。答えは、… |
| N4 (official books, no spaces) | もんだい4 つぎの(1)から(4)の文章を読んで、質問に答えてください。答えは、1・2・3・4から、いちばんいいものを一つえらんでください。 | もんだい5 つぎの文章を読んで、… もんだい6 右のページの[document]を見て、下の質問に答えてください。答えは、… |
| N5 | もんだい4 つぎの (1)から(3)の ぶんしょうを 読んで、しつもんに こたえて ください。こたえは、1・2・3・4から いちばん いい ものを 一つ えらんで ください。 | もんだい5 つぎの ぶんしょうを 読んで、… もんだい6 右の ページを 見て、下の しつもんに こたえて ください。こたえは、… |

Notes: N3 does not use 「後の問いに対する答えとして」. The N4 spaced form (つぎの (1)から (4)の 文章を 読んで、…) is from Chinese reprints. The 情報検索 header can say 右, 左, 下 or 次のページ. N1 and N2 統合 headers can name the topic: 「次のAとBは、[topic]についての専門家の意見である。」 / 「次のAとBはそれぞれ、[topic]について書かれた文章である。二つの文章を読んで、…」.

### 6.2 内容理解（短文） (short passages)

Counts: N1 4 × 1 (3 in OB1), N2 5 × 1, N3 4 × 1, N4 4 Q in 3–4 passages, N5 3 × 1.

| Level | Length | Genres seen |
|---|---|---|
| N1 | 180–430 | essay paragraph; one business email or company notice per paper (often (2)); city notice from a home page; academic text |
| N2 | 150–300 | essay; business letter with 拝啓/敬具; company email; internal notice with date and sender; shop postcard; product notice |
| N3 | 150–250 | usually 2 essays + 2 practical texts (email, letter, memo, wall or web notice, class handout, advert) |
| N4 | 75–130 (1 Q); 200–260 (2 Q) | memo on a desk, wall or door notice, email from a teacher or office, first-person essay, survey summary |
| N5 | 70–110 | diary, memo, email, wall notice, room description |

Question styles seen:

- N1–N2: 筆者の考えに合うのはどれか / このメール（文書）で最も伝えたいことは何か / 筆者によると～とは何か / ～とあるが、なぜか / この文書を書いた、一番の目的は何か / ～について正しいものはどれか.
- N3: このメールで一番知らせたいことは何か / ＿さんがしなければならないことは何か / このメールからわかることは何か / ＿＿とあるが、なぜか / 「私」が最も言いたいことは何か. N3 papers say 「この文章を書いた人」 or 「私」, not 筆者.
- N4: このメモを読んで、〜さんは何をしなければなりませんか / このお知らせから、〜についてわかることは何ですか / 〜の仕事ではないものはどれですか (negative, ない underlined) / ＿＿とありますが、どうしてですか.
- N5: fact questions (けさ「わたし」は 何を 食べましたか), "what does X do first", and one picture-choice item (OB1: which picture shows the room).

Distractor rules: see 6.9. N2 discount notices use a condition grid (who × what or when). N5: 8 of 9 readable items use a 2×2 of 2 facts.

### 6.3 内容理解（中文） (mid-length passages)

Counts: N1 3 × 3 = 9 (8 in 2019.12), N2 8 (3+3+2 or 3+2+3; 9 before 2019.12), N3 2 × 3, N4 1 × 4, N5 1 × 2.

| Level | Length | Genres |
|---|---|---|
| N1 | 600–1,060 | essay, explanatory text, book extract, with （注） |
| N2 | 500–700 | essay, book extract, newspaper column; 4–7 （注）; some (中略) |
| N3 | 350–500 | personal essay or memoir (about 60%), explanatory text about a town plan, a study or a service (about 40%) |
| N4 | 450–560 | first-person essay, student composition with title and name, letter with date and signature |
| N5 | 280–370 | narrative, composition with title and author, letter to a host family |

Question styles: ①＿＿とあるが、なぜか / どういうことか / 何を指しているか / 例えばどんな〜か; 筆者によると…; 以前と比べ、どのように変わったか; 例として近いものはどれか (N2: 4 everyday stories, one matches the abstract idea); この文章で筆者が最も言いたいことは何か; （　）に入れるのに最もよいものはどれか (a blank in the last line; N3, N4 OB2).

Last question: at N1–N2 it asks about the whole text (N2 OB: 6 of 6). At N3 only about 60% (14 opinion + 4 theme of 34); the rest ask a fact, a blank, or an applied example. At N4–N5 it is often a fact or a blank.

### 6.4 内容理解（長文） (long passage)

Levels: N1 and N3 only. N2 has no 長文 in any of 22 papers (主張理解 instead). N4–N5 have none.

| Level | Count | Length | Genre |
|---|---|---|---|
| N1 | 1 × 4 (1 × 3 in 2020.12) | 1,030–1,370 | essay by a writer, scholar or critic |
| N3 | 1 × 4 | 500–800 | explanatory essay (town plan, school activity, company service) or personal narrative |

Resolution: the first version guessed N3 長文 at 800–1,000 (inferred). The N3 papers report 650–800. The N3 official books report about 500–700. Use 500–800.

Questions: ①②③ underlines, then one whole-text question (テーマは何か / 「私」は今どう考えているか / 最も言いたいことは何か). The last question asks about the whole text in every N1 and N3 paper read.

### 6.5 統合理解 (A and B)

Levels: N1, N2. Count: 2 questions (N1 2010.7 and 2010.12: 3).

Item shape: 2 texts, A and B, on one topic. They agree in part or disagree. Lengths: N1 280–590 each; N2 200–330 each.

Question styles: ～について、AとBはどのように述べているか (the most common first question) / AとBが共通して述べていることは何か / AとBのどちらの文章にも触れられている点は何か / ～について、AとBの観点はどのようなものか (N1; choices name a stance: raises a problem, warns, reports, proposes).

Choice rules:

- Choices use 「Aは～と述べ、Bは～と述べている」 or 「AもBも、～と述べている」.
- N2 OB rule: in 3 of 4 items, the 4 choices are exactly 2 「AもBも」 + 2 「Aは…、Bは…」.
- Wrong choices swap A and B, give one text's view to both, keep one half true and make the other half false, or state a view that neither text gives.
- The 共通 question has distractors that only one text supports.
- Old special shape (N1 2010.7 only): a summary with 2 blanks and 4 combination choices. Do not use.

### 6.6 主張理解（長文） (the writer's claim)

Levels: N1 (4 Q), N2 (3 Q). One passage.

Lengths: N1 1,070–1,660; N2 900–1,150. Genre: opinion essay or social commentary, with (中略) and many （注）. One N2 OB text has an intro line naming the writer's job.

Question styles: ～について、筆者はどのように述べているか / 筆者は～をどのようなものだと考えているか / ＿＿とあるが、なぜか / 筆者は、どうして～したのか / この文章で筆者が最も言いたいことは何か. Rare: a blank （①） in the text (N2 2010.7). N1 can have 4 one-word noun choices.

### 6.7 情報検索 (information retrieval)

Counts: N1 2, N2 2, N3 2, N4 2, N5 1.

Item shape: one info page (facing page) with a table, dates, times, prices, ※ rules and contact data. Some pages have 2 documents A and B (N3 2018.7, N4 2013.7). The N1 OB2 stem adds a second data source (the student's memo table).

Genres seen (wide; each paper differs):

- N1: art contest call, scholarship call, part-time job board, English course, theatre friends' club, hospital check-up, allotment garden, credit card, job-support events, museum friends' club, student reporter call, certificate guide, volunteer call, grant notice, concert-hall season tickets, library services.
- N2: moving plans of 2 companies (with a yes/no flowchart), city seminar, refrigerator manual, essay contest, mail order, BBQ site, museum workshop, dormitory, hotel buffet, open course, bicycle parking, culture festival.
- N3: event poster, facility guide, tour table, zoo poster, ticket guide, shop notices, membership offer, hiking poster.
- N4: sports class table, city event list, culture classes, consultation timetable + personal schedule, hotel price table, curry-shop menu sets.
- N5: route table (time, price, legs), sale flyer with 2 sale periods, party table with ※ note, summer tour list.

Question shape: a person and 2–3 conditions → which option / what to do / how much. The 2nd question at N3 is often a rule question (気をつけなければならないことはどれか); its answer depends on a ※ note in 15 of 17 N3 papers.

Choice formats seen:

| Format | Levels |
|---|---|
| Row labels ①–④, option names, plan names | N1–N5 |
| 2×2 grid of 2 page details (date × time, plan X × plan Y, time × channel) | N1, N2, N3 (7 of 17 papers) |
| Combinations (②と③ / ②と③と④; Aだけ / AとB / AとBとC) | N3, N4 |
| Price totals or price breakdowns | N2, N3, N4 |
| Counts (1つ / 2つ / 3つ / 4つ) | N3, N4 |
| Date pairs; dates from date arithmetic (each wrong date matches another rule on the page) | N3, N5 |
| Action sentences with date, time and documents | N1, N2 |
| Rule statements (change one number or scope) | N1 |
| Item names (N5 party table) | N5 |

Distractor rule: each wrong choice breaks exactly one condition (day, time window, price limit, age boundary such as 64/65, a ※ note, a fee left out, weekday price on a weekend).

### 6.8 Reading distractor patterns (all reading types)

Wrong choices copy words from the text but change one relation:

1. Reversed cause or reversed condition (if A then B → if B then A).
2. Partial truth or a true detail that does not answer the question.
3. Overgeneralization or too strong (すべて / only / しか; "one factor" → "the only factor").
4. Wrong person, wrong time, wrong order of actions.
5. Opposite of the writer's conclusion.
6. Right concept, wrong direction.
7. 2×2 grid of 2 facts from the text (common at N3–N5: N3 OB about 5 of 32; N5 8 of 9 short items).
8. Giving/receiving or actor swap (N4–N5, old papers).

Rare question styles: 言っていないことはどれか (N3, once); a 4-level feeling scale (N3, once).

---

## 7. Fit for a 4-choice web app

| Type | 4-choice | Typed answer | Notes |
|---|---|---|---|
| 漢字読み | Yes | Yes (kana) | Best fit. Easy to generate. |
| 表記 | Yes | Hard (IME) | Real kanji only. Katakana items at N5. |
| 語形成 (N2) | Yes | Possible (one kanji) | Small pool. Also usable as an affix item in N1/N3 文脈規定. |
| 文脈規定 | Yes | Hard | Many words fit grammatically. N5 picture items: skip or add image choices. |
| 言い換え類義 | Yes | Hard | N4–N5 need 4 full sentences. |
| 用法 | Yes | No | 4 full sentences per item. Long screen. Store the fix word. |
| 文法形式の判断 | Yes | Particles only | Good fit. Support paired blanks (N4–N5). |
| 文の組み立て ★ | Yes | No | Needs a 4-slot layout with the ★. Drag-to-order is not the real format. Check that only one order is grammatical. |
| 文章の文法 | Yes | No | Passage view with numbered blanks. N5 needs 2 texts. N1 can need split blanks (a/b pairs). |
| 短文 / 中文 / 長文 | Yes | No | Passage view with ①②③ underlines, ruby, （注） glosses. N5 has one picture-choice item. |
| 統合理解 | Yes | No | 2 passages, stacked or side by side. |
| 主張理解 | Yes | No | Long text (up to about 1,650 chars). Scroll is necessary. |
| 情報検索 | Yes | No | Hard. Tables, ※ notes, prices, sometimes 2 documents or a flowchart. Choices can be combinations. |

---

## 8. Explanations (our model)

Facts:

- The official books (OB1, OB2) give a 正答表 only. No explanations at any level. The listening scripts give transcripts but no reasons.
- The old 4級 and 3級 keys and most Chinese paper keys give answer strings only.
- The Chinese reprints (N4, N5 高清打印版) and the N1/N2/N3 analysis files (解析, 详解) give explanations in Chinese. Their shape is a useful model:
  - Vocabulary: a translation of the stem (句意), then a gloss of each choice (kana, kanji, meaning). The sound rule for readings (促音变, voicing). For non-word choices: 「其他选项为干扰项」.
  - 用法: the meaning of the word, and the fix word for each wrong sentence.
  - Grammar: translation plus the grammar point (考察…的用法) and its meaning.
  - ★: the full correct order and the pattern that fixes the order.
  - 文章の文法: the reason from the context.
  - Reading: the key sentence (关键句) and its paragraph. 情報検索 by elimination.
  - The hujiang N3 analyses mark each 漢字読み distractor as 不存在 (non-word) or as a real word with its kanji.

Our explanation template (one or two lines; record the data when we write the item):

| Type | Explanation |
|---|---|
| 漢字読み | The correct reading. For each distractor, the changed feature (long vowel, dakuten, っ) or the real word it is. |
| 表記 | The correct kanji. The meaning or reading of each wrong kanji (often the same radical or a homophone). |
| 語形成 | The full word. One real word for each distractor affix, to show where it belongs. |
| 文脈規定 | The collocation. One line on why the nearest distractor fails. |
| 言い換え | The plain meaning of the target. |
| 用法 | The fix word for each wrong sentence. |
| 文法形式 | The pattern and its meaning. For a 2×2 grid, the deciding feature (voice, tense, keigo direction). |
| ★ | The full correct sentence in order. |
| 文章の文法 | The clue in the sentence before or after. |
| Reading | The sentence that proves the answer. The trap of the nearest distractor (reversed, too strong, wrong person). |

---

## 9. Source identity (read before using any source)

1. **The `JLPT Workbook` folders are the official sample books** (inferred from cover design, answer-sheet design, 問題例 and page dates; no title page names the publisher). Vol.1 = 公式問題集 (2012). Vol.2 = 公式問題集 第二集 (2018). They are near-official models at all levels. The first version of this file called them "not official papers". That was wrong.
2. **"N4 2017.7" = N4 Vol.1.** `N4\N4-2017年7月\N4 2017.7真题\` is byte-identical (MD5) to `JLPT Workbook\N4 Vol.1`. `N4-2017年7月\2017.pdf` is the same book merged into one PDF. `N4-2018年` reprints Vol.2 items. `N4-2010-2014\2012年.pdf` reprints Vol.1 items.
3. **"N5 2017.7" = N5 Vol.1** (same MD5). `N5-2010-2011年` reprints Vol.1 items. `N5-2018年` reprints Vol.2 items. Only `N5-2012年12月` and `N5-2013年7月` are test-day papers (retyped).
4. **`N3\1992`–`N3\2009` is old 3級**, close to today's N4, not N3. Use it as extra N4 evidence only. The new N3 has no pre-2010 equivalent.
5. **`N4\N4-1991-2009年` is old 4級**, close to today's N5. It has no old 3級 paper.
6. **N3 2021.7 is a compilation** that reuses items from 2010.7, 2010.12, 2013.12, 2014.7 and 2014.12. N3 2020.12 also reuses items (2013.7, 2013.12, 2015.12). N1 2020.12 問題12 reuses the 2010.12 passage. Use these papers for counts only.
7. **Retyped reprints:** N2 2011.7–2019.12 `真题.pdf`, N2 2010 `.doc`, N3 `N3-20xx-xx`, N1 typed papers, N4/N5 高清打印版. A reprint can change choice order and ★ position.
8. **Mislabeled files:**
   - `N3\2010.12\2010.12真题及答案\…N3真题+答案.pdf` is the N1 2010.12 paper.
   - `N3\1997\1997年日语能力考试3级真题-听力.pdf` is the 読解・文法 paper, and `…\1997年真题及答案\…读解文法.pdf` is the listening script.
   - `JLPT Workbook\N3 Vol.1\N2V.pdf` is the N2 vocabulary booklet (語形成 5). One mimetic item appears in both the N2 and the N3 Vol.1 papers, so items are reused across levels.
   - `N1\2021.7\2021年7月N1真题(1).pdf` has page headers that say N2. The layout is N1.
   - `N3\2009\…2009年N3真题及答案.pdf` and `N3\2008\2008n3真题.pdf` say N3 in the file name but are old 3級.
9. **Files thought unreadable in the first pass are readable:** N2 2021.7 and N1 2021.7 render with MuPDF (use page images, not the text layer). N3 2021.7 answer JPGs are readable when cut into slices. N1 2019.12 `词汇+语法.doc` was read.
10. **Safety:** the 34 `.htm` files in the old N2 listening folders are ad pages that redirect to an outside site. Do not open them in a browser.
11. **The `Zip` folder adds no source.** All 729 archive files are byte-identical to files in `N1`–`N5`.

---

## 10. Pre-2010 papers (brief)

- Levels were 1級–4級. Old 1級 ≈ N1, 2級 ≈ N2, 3級 ≈ N4, 4級 ≈ N5. N3 did not exist.
- 3 papers: 文字・語彙, 聴解, 読解・文法. In 読解・文法, reading came before grammar at 1級 and 2級; grammar came first at 3級 and 4級.
- Headers used 「最も適当なものを」 and Roman numerals 問題Ⅰ–Ⅵ.
- 漢字読み and 表記 items came in groups under one sentence or short text (several underlines per sentence).
- Counts: 1級 文字・語彙 15/5/15/5/15/5(10)/5 (Ⅶ 用法 from 2000). 2級 文字・語彙 65 items (20/20/10/5/5/5 from 2000). 3級 文字・語彙 55 (20/15/10/10, or 20/15/10/5/5 from 2000); 読解・文法 48–50. 4級 文字・語彙 40 (15/10/10/5); 読解・文法 46–47.
- Types not in the new test: homophone choice and same-kanji choice (1級), definition-to-usage matching (1級, 2級), meaning description (2級).
- No ★ 文の組み立て, no 統合理解, no 主張理解 and no 語形成 section in any old paper. No 情報検索 except one item: 3級 2008 問題Ⅵ (a notice with rules for 3 meeting rooms, 3 condition questions).
- Useful for us: old grammar items (pattern families, particle sets, voice sets, keigo) and old N4/N5-level 言い換え items (full-sentence format, 18 years of examples). Not useful as format models.

---

## Sources

Full-read reports (each has a file ledger and its own corrections):

- `docs/research/jlpt/n1-papers.md` — N1 1992–2021.7 (305 files).
- `docs/research/jlpt/n1-workbooks.md` — N1 OB1, OB2.
- `docs/research/jlpt/n2-papers.md` — N2 1991–2021.7 (173 files).
- `docs/research/jlpt/n2-workbooks.md` — N2 OB1 (no vocabulary booklet), OB2.
- `docs/research/jlpt/n3-papers.md` — N3 2010–2021.7.
- `docs/research/jlpt/n3-pre2010-papers.md` — `N3\1992`–`2009` (old 3級).
- `docs/research/jlpt/n3-workbooks.md` — N3 OB1, OB2.
- `docs/research/jlpt/n4.md` — N4 folder and N4 OB1, OB2.
- `docs/research/jlpt/n5.md` — N5 folder and N5 OB1, OB2.
- `docs/research/jlpt/zip.md` — the 3 archives (all duplicates).
- `docs/research/jlpt/coverage.md` — coverage totals and content gaps.
