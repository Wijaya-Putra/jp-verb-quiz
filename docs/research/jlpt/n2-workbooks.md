# N2 workbooks (JLPT Workbook, N2 Vol.1 and N2 Vol.2): full read

Scope: every file under `JLPT Workbook\N2 Vol.1` and `JLPT Workbook\N2 Vol.2` (with the `Answer` subfolders). Base folder: `C:\Users\Jaya\Documents\01. Studies\Japanese\JLPT\Example Tests\JLPT Workbook`.

This file adds to `docs/research/jlpt-question-rules.md` (the "rules file"). All examples here are paraphrased or invented. No item or passage is copied.

## What these workbooks are

- Both volumes are full mock tests in the official layout. The booklet covers say "N2 言語知識（文字・語彙・文法）・読解（105分）" and "聴解（50分）". The answer sheets are the official 日本語能力試験 解答用紙 design.
- Vol.1 files are dated 2012. Vol.2 files are dated 2018. The page style and the 正答表 match the official sample-question books from the test organizers (inferred from layout; the files have no title page with a publisher name).
- Consequence: these workbooks are close to official papers in quality and format. They are not third-party drill books.

## 1. File ledger

Text layer: `pdftotext` (no Japanese CMap installed) gave only numbers and garbage. The Read tool rendered every page as an image and also gave a usable text layer. Files over 10 pages were split with `pdf-lib` into chunks in the scratchpad. "Read fully" means every page was viewed.

| Relative path | Kind | Text or scan | Status |
|---|---|---|---|
| N2 Vol.1/N2G.pdf | grammar (問題7–9; book pages 11–17) | scan (image pages) | read fully, 7/7 pages (page 5 is a blank pattern page) |
| N2 Vol.1/N2R.pdf | reading (問題10–14; book pages 18–35) | scan | read fully, 18/18 pages (page 6 is a blank pattern page) |
| N2 Vol.1/N2L.pdf | listening question booklet | scan | listening: opened, pages 1–4 viewed (cover, blank, 問題1 例 and 1–2番); content skipped by instruction |
| N2 Vol.1/N2Q1.mp3 … N2Q5.mp3 (5 files) | listening audio | audio | listening: header checked (valid MP3, ID3 tag); not played |
| N2 Vol.1/Answer/N2answer.pdf | answer key (正答表) | text + image | read fully, 2/2 pages |
| N2 Vol.1/Answer/N2script.pdf | listening transcript | text + image | listening: opened, pages 1–3 viewed; transcript only, no explanations; rest skipped |
| N2 Vol.1/Answer/N2sheet.pdf | answer sheet (解答用紙) | text + image | read fully, 2/2 pages |
| N2 Vol.2/N2V.pdf | vocabulary (cover + 問題1–6) | text + image | read fully, 9/9 pages (pages 2 and 9 are blank pattern pages) |
| N2 Vol.2/N2G.pdf | grammar (問題7–9) | text + image | read fully, 6/6 pages |
| N2 Vol.2/N2R.pdf | reading (問題10–14) | text + image | read fully, 20/20 pages |
| N2 Vol.2/N2L.pdf | listening question booklet | text + image | listening: opened, pages 1–4 viewed; content skipped by instruction |
| N2 Vol.2/N2Q1.mp3 … N2Q4.mp3 (4 files) | listening audio | audio | listening: header checked (valid MPEG frames); not played |
| N2 Vol.2/Answer/N2answer.pdf | answer key (正答表) | text + image | read fully, 2/2 pages |
| N2 Vol.2/Answer/N2script.pdf | listening transcript | text + image | listening: opened, pages 1–3 viewed; transcript only; rest skipped |
| N2 Vol.2/Answer/N2sheet.pdf | answer sheet | text + image | read fully, 2/2 pages |

Totals: 22 files (13 PDF + 9 MP3).

- Vocabulary, grammar, reading, answer-key and answer-sheet PDFs: 9 files, all read fully.
- Listening PDFs: 4 files, opened and partly read (by instruction).
- MP3: 9 files, header checked only (by instruction).
- Unreadable: 0.

Gap: **Vol.1 has no vocabulary booklet.** N2G.pdf starts at book page 11 (問題7). Book pages 1–10 (問題1–6) are not in the folder. For Vol.1 問題1–6, only the answer key and the answer sheet exist. Item counts for Vol.1 問題1–6 come from those two files.

## 2. Structure per workbook

Both volumes have the same structure: 75 items in the 言語知識・読解 paper. Items are numbered 1–75 without a restart.

| 問題 | Type | Vol.1 items | Vol.2 items | Rules file (N2 2019.12) | Difference |
|---|---|---|---|---|---|
| 1 | 漢字読み | 5 (1–5) | 5 (1–5) | 5 | same |
| 2 | 表記 | 5 (6–10) | 5 (6–10) | 5 | same |
| 3 | 語形成 | **5** (11–15) | **5** (11–15) | 3 | **+2** |
| 4 | 文脈規定 | 7 (16–22) | 7 (16–22) | 7 | same |
| 5 | 言い換え類義 | 5 (23–27) | 5 (23–27) | 5 | same |
| 6 | 用法 | 5 (28–32) | 5 (28–32) | 5 | same |
| 7 | 文法形式の判断 | 12 (33–44) | 12 (33–44) | 12 | same count; numbers shift by +2 |
| 8 | 文の組み立て ★ | 5 (45–49) | 5 (45–49) | 5 | same |
| 9 | 文章の文法 | 5 (50–54) | 5 (50–54) | 5 (48–52) | same count; numbers shift by +2 |
| 10 | 内容理解（短文） | 5 passages × 1 (55–59) | 5 × 1 (55–59) | 5 | same |
| 11 | 内容理解（中文） | **3 × 3 = 9** (60–68) | **3 × 3 = 9** (60–68) | 8 (3+3+2) | **+1** |
| 12 | 統合理解 | 2 (69–70) | 2 (69–70) | 2 | same |
| 13 | 主張理解（長文） | 3 (71–73) | 3 (71–73) | 3 | same |
| 14 | 情報検索 | 2 (74–75) | 2 (74–75) | 2 | same |
| | **Total** | **75** | **75** | 72 | **+3** |

Notes:

- Vocabulary has 32 items here (語形成 5). Grammar starts at item 33. The rules file has 30 vocabulary items (語形成 3) and grammar from item 31.
- The 75-item layout is the older official N2 layout. The 72-item layout in the rules file is a later layout (inferred: the test organizers reduced 語形成 and 中文 at some point). Check the official JLPT site for the change date. Use 72 if the app copies the current test. Do not mix the two layouts in one mock test.
- Listening (both volumes): 問題1 5 items, 問題2 6, 問題3 5, 問題4 11 (Vol.1) or 12 (Vol.2), 問題5 3 (the last one has 2 questions). Each 問題1–4 starts with a 例. Vol.1 has 31 listening answers. Vol.2 has 32.
- Answer positions are balanced. Vol.1: 1=19, 2=18, 3=20, 4=18. Vol.2: 1=18, 2=19, 3=20, 4=18. Runs of the same answer go up to 3 (for example items 38–40 in Vol.1).

### Headers (seen, both volumes)

All 問題 headers match the rules file, with these additions:

- 問題3 (語形成) header is the same as 問題4: "（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。" The two sections have the same header. Only the item shape differs.
- 問題8 has a full worked example (問題例 and 解答のしかた) before item 45. The example has 4 pieces, the correct order, and a marked answer sheet row.
- 問題12, Vol.1: "次のAとBはそれぞれ、[topic]について書かれた文章である。二つの文章を読んで、…" The topic goes into the header. Vol.2 uses the short header from the rules file.
- 問題13, Vol.2 adds an intro line: "以下は、あるデザイナーの書いた文章である。" Vol.1 has no intro line.
- 問題14 header: "右のページは、[document]である。下の問いに対する答えとして最もよいものを、…" Vol.1 has 2 companies' service guides. Vol.2 has a hotel home page.
- Short passages use intro lines for real-world texts: "以下は、ある会社が出したメールの内容である。" / "以下は、ある会社の社内文書である。" / "以下は、…から届いたはがきである。"
- Every essay passage ends with a source line: （著者『書名』出版社による）. One Vol.1 passage cites a newspaper with a date.

## 3. Distractor patterns and question styles per type

### 3.1 漢字読み (Vol.2 only, 5 items)

- 2×2 grid: 3 of 5 items. Features seen: small っ × じゅう/ちょう; よう/よ × し/す (long vowel × vowel); がん/げん × ぼう/ぼ. This confirms rule 1 of the rules file.
- Same okurigana, other real word: 2 of 5 items. An い-adjective in しい gets 3 other しい-adjectives. A verb in う gets 3 other う-verbs. This confirms rule 2.
- New detail: in the grid items, all 4 strings are real-sounding but only one is a word. The grid can include a non-existent reading with っ (for example "きっちょう"-type strings).

### 3.2 表記 (Vol.2 only, 5 items)

- 2×2 grid of **same-reading** kanji: 3 of 5 items. Each half of the compound gets a homophone partner. Invented example in the same shape: ほけん → 保険 / 保検 / 補険 / 補検. This is more "same sound" than "look-alike". Add this to rule 1.
- Shared-component single kanji for a kun verb: 2 of 5 items. Example shape: まねく → 招 vs 3 kanji that share a part with it (one is its own right-hand part, two share 白). Example shape for もよおし: 4 kanji that all contain the 隹 part. The okurigana stays the same in all 4 choices.

### 3.3 語形成 (Vol.2, 5 items)

- 2 prefixes (高～, 未～) and 3 suffixes (～観, ～式, ～漬け).
- Distractors are affixes of the same type: other one-kanji prefixes (頂, 上, 特 / 外, 否, 前), other one-kanji noun suffixes (識, 念, 察 / 状, 類, 則).
- New: one item uses a **kun-reading suffix in kanji with furigana**: 勉強（　）の毎日 → 漬け / 浸し / 溶け / 満ち. All 4 relate to liquid. This is a "meaning-field" set, not a "sound" set.
- Generator rule: pick 3 affixes that attach to other words in the same position, so the learner cannot reject them by form.

### 3.4 文脈規定 (Vol.2, 7 items)

- The 7 items use 7 different word classes: する-noun (提供), onomatopoeia (ぐったり), katakana loanword (ショック), plain noun (邪魔), adjective in past form, な-adverb in に-form (活発に), compound verb in て-form (割り込んで). This spread looks intentional. Use it as a quota for a 7-item set.
- Onomatopoeia set: all 4 have the same shape (Xっ Yり): ぐったり / しっかり / すっきり / ぎっしり. Same shape is a distractor rule.
- Adjective item mixes い- and な-adjectives. All 4 are in the same past form (～かった / ～だった). So "same form" means the same inflection, not the same adjective class.
- Noun item: 4 nouns that all mean "trouble" in a broad sense (邪魔 / 面倒 / 被害 / 無理). Only one collocates with "通る人の（　）になる".

### 3.5 言い換え類義 (Vol.2, 5 items)

- Targets are often idioms or colloquial words. The answer is a plain everyday word: ついている → 運がよかった; 息抜きする → 休む; やむをえない → しかたない; つねに → いつも.
- 2×2 grid: 1 of 5 items (気分 / 運 × よかった / 悪かった). The rules file saw this only at N3–N5. It also occurs at N2.
- Same-ending set: やむをえない gets 4 choices that all end in ～ない (もったいない / なさけない / つまらない / しかたない).

### 3.6 用法 (Vol.2, 5 items)

All 15 wrong sentences follow rule 1 of the rules file (the near-synonym slot). The fix word for each wrong sentence (invented paraphrase of the slot, not the sentence):

| Target | Fix words for the 3 wrong sentences |
|---|---|
| 延長 (extend time) | 延期 (postpone a departure), 増築 (add a floor), 乗り越す (ride past a stop) |
| さびる (rust) | 腐る (food), 濁る (river water), 枯れる (flowers) |
| 目上 (senior in rank) | 高級 (expensive goods), トップ / 一番 (top of the class), 立派 (admirable person) |
| 大げさ (exaggerated) | 大量に (leftovers), 大幅に (temperature drop), 大幅に / ぐんと (score rise) |
| 反省 (reflect on a fault) | 思い出す (recall a speech), 振り返る / 懐かしむ (old memories), 復習する (review how to use a machine) |

New pattern: for a verb target, all 3 wrong sentences use verbs of the same meaning field (さびる: 3 kinds of "go bad"). For an adverb-like な-adjective (大げさ), 3 wrong sentences use it as a degree adverb (大げさに = "a lot"). Its correct use is "say something bigger than it is".

### 3.7 文法形式の判断 (24 items in 2 volumes)

Rules-file patterns seen (counts over 24 items):

- Pattern family with a shared tail: 5 (～に after た-form: 末に / さきに / ところに / とおりに; ～た + 以上 / とたん / あげくに / かのようで; compound particles に加えて / において / を基にして / を込めて).
- 2×2 grid on the verb ending: 3 (causative-passive × tense; tense × aspect before だろう; Xたこと/Xてから × を/が/に/は).
- Keigo set: 2. One item needs humble 参る for the speaker's own action in a speech. One item (scene label 内線電話で) needs respectful お越しになる for a visitor. Distractors mix 伺う, お目にかかる, ございます.
- Modality / sentence-end set: 3 (までもあるまい / こともない / はずもない / しかあるまい; そうにない vs ～てもしかたない etc.).
- Adverb set: 2 (まさか / たとえ / むしろ / かりに; 必ずしも / たとえ / そのうち / さっき).
- Particle set: 2. One in a dialogue (を / は / とか / とは). One in a relative clause (の / との / によって / にとって; 母の作った…).

New patterns (not in the rules file for N2):

1. **Same morphemes, different order.** 4 items in Vol.1 (40, 41, 42, 44). The 4 choices use the same pieces in different combinations. Invented example: 使いすぎずに / 使うにすぎず / 使うにすぎなく / 使いすぎもなくて. Invented example: でしかないことに / にしかないことで / … This tests the fixed form of a pattern (～でしかない, ～と言ってもいいぐらいだ). Add as distractor rule 8.
2. **Verb-form set at N2.** 1 item (Vol.2 33): あきらめ / あきらめて / あきらめる / あきらめた before かける. The rules file lists this as N5 only. It also occurs at N2 for patterns that need a specific stem (ます-stem + かける).
3. **Casual contractions in dialogue.** 1 item (Vol.2 44): してるんだって / しててもいい / しちゃえば / しない. Speech contractions (てる, ちゃう, って) appear in choices. Add a note: N2 dialogue items use casual speech.
4. **Hypothesis frame.** 1 item: 仮に～（とします）。すると… The choices are 4 と-verbs (となりました / とします / とされていました / と見られます).

Scene labels seen: （会社で）, （内線電話で）, （説明書で）. Dialogue stems: 4 of 24.

### 3.8 文の組み立て ★ (10 items)

- ★ position: slot 3 in 9 items, slot 4 in 1 item (Vol.2 49). Slots 1–2 were not seen.
- Pieces can be a whole quoted clause in 「」 (Vol.1 45) or a long phrase (山を下りて何日かすると).
- Typical hidden patterns: ～があって初めて, ～上で何が大切かといえば, ～て以来ずっと, ～ながら今にも～そうな, ～かどうかにある.
- Rule for a generator: a piece with a pattern head (上で, 以来, 初めて) and a piece with its tail must be adjacent. This makes the order unique.

### 3.9 文章の文法 (10 blanks, 2 texts)

- Both texts: "以下は、雑誌のコラムである。" with a title. Length about 600–650 characters. Topic: a Japanese social or cultural fact, explained to a general reader.
- Blank types (10 blanks): conjunction 1 (しかし), question word / rhetorical question to the reader 2 (どのように; ご存じだろうか), reference word 3 (forward-pointing こう before a quote; a noun phrase for "these people"; こうして生まれたのが), compound particle 1 (のほか), sentence end 3 (tense/voice 使用されている; modality 結果に違いない; plain さまざまだ vs と言われた / と思われている).
- New: the **rhetorical question to the reader** (～をご存じだろうか / ～のだろうか) at the end of paragraph 1 is a common column blank. Distractors are other sentence ends with the same verb (ご存じなわけだ / ご存じのようだ / ご存じだからだろう).
- New: **cleft sentence** blank: "…考えた。（　）、トイレマークなのだ。" The answer is a summary phrase + が (こうして生まれたのが). Distractors change the actor or the demonstrative.
- New: reference noun blank. The choices are 4 noun phrases from the text (the general group, a subgroup, "彼女たち", another group). Only the subgroup in the previous sentence fits.

### 3.10 内容理解（短文） (10 passages)

- Length about 180–300 characters. Genres: opinion essay 6, company email 1, internal company notice with date and sender 1, postcard from a shop with address 1, diary-based essay 1.
- Question styles: 筆者の考えに合うのはどれか (2); なぜ～と考えているか (1); ～をどうとらえているか (1); ～とはどのようなものか (1); この文書を書いた、一番の目的は何か (1); ～について正しいものはどれか (2, both discount notices); 筆者によると、～とどうなるか (1); 下線部 + なぜか (1).
- New: **discount-notice items use a condition grid.** Both volumes have one. The 4 choices combine (who: current user / new buyer) × (what discount / when). Each wrong choice swaps one condition. Invented example: "Members get 15% off product X if they reserve in May" vs "anyone who reserves in May gets 15% off everything".
- New: **"most important purpose" item.** A notice asks staff to do 3 things. The distractors are: a more extreme version (stop using the heater), the opposite (do not change the setting), and a different speech act (ask for opinions).

### 3.11 内容理解（中文） (6 passages × 3 Q)

- Length about 500–700 characters, with 4–7 （注） glosses. Some passages contain (中略).
- Question styles (18 Q): ①②-underline "どういうことか / とは何か / どんな場合か / なぜか" (6); 筆者によると～は何か / どうすればよいか / どうなってきたか (6); 筆者の考えに合うのはどれか / 筆者の言いたいことは何か (4); "例として近いものはどれか" (1); "以前と比べ、どのように変わったか" (1).
- New: **"closest example" question.** The underlined idea is abstract (lower the bar for happiness). The 4 choices are 4 short everyday stories. Only one story shows the same idea. Invented shape: "I lost the match, but I scored one point, so I am happy."
- New: **2×2 grid in reading choices.** One item uses (function and taste / appearance) × (stopped caring / started caring). The passage says one of the 4 changes.
- Order: questions follow the passage. The last question asks about the whole text (6 of 6 passages). This confirms the rules file.

### 3.12 統合理解 (2 sets × 2 Q)

- A and B: 250–330 characters each. In Vol.1, A and B share a view (both predict change). In Vol.2, A and B disagree (for and against).
- Choice pattern: in 3 of 4 items, the choices are exactly **2 "AもBも…" choices + 2 "Aは…、Bは…" choices.** The 4th item asks "どちらの文章にも触れられている点は何か" with 4 noun phrases.
- Wrong "Aは…、Bは…" choices keep one half true and make the other half false (for example the view of A is right, but the view of B is a claim B does not make).

### 3.13 主張理解 (2 passages × 3 Q)

- About 1,000–1,150 characters. 4–5 （注）. One has (中略). One has an intro line naming the writer's job.
- Question styles: underline + "～とは、どのようなことか" (1); underline + "なぜか" (1); "筆者は、どうして～したのか" (1); "～について、筆者の考えに合うのはどれか" (1); "筆者は～をどのようなものだと考えているか" (2).
- Distractors: an absolute word (しか / すべて), a cause–effect swap, a true detail that does not answer, an overgeneralization of one example.

### 3.14 情報検索 (2 sets × 2 Q)

- Vol.1: 2 companies' guides on one page. Company A has a 2×2 plan table. Company B has a yes/no flowchart (a/b branches to 4 plans). ※ notes carry key rules (only plan ④ can be added to another plan; Japanese-speaking staff for plan ①).
- Vol.2: a hotel buffet page. 2 restaurants, weekday/weekend prices, 3 age groups (child / adult / senior from 65), a table fee per table, time limits per meal.
- Choice formats seen: a 2×2 combination grid ("urgent boxes with plan X, others with plan Y"; "company A plan X and company B plan Y") in 3 of 4 items; a **price breakdown** in 1 item (person 1 amount, person 2 amount, table fee).
- New: **price-breakdown distractors.** Each wrong choice makes one mistake: wrong age group for one person (the 64/65 boundary), the extra fee left out, or the weekday price used for a Saturday.
- New: **time-window condition.** "Between 12:00 and 17:00, on Friday or Saturday, for 2 hours": each wrong option fails one of (day, time window, time limit).

## 4. Explanations in the answer keys

- **No explanations.** Both N2answer.pdf files are a 正答表 only: 問題 number, item number, correct choice number. Nothing else.
- N2script.pdf (both volumes) is the listening transcript (話者 M/F, the question line before and after). It has no answer marks and no explanations.
- N2sheet.pdf is a blank official answer sheet.
- Consequence for the app: the workbooks give no model for explanation text. We must write our own. Suggested short explanation per type, from the distractor rules above:
  1. 漢字読み / 表記: name the feature that is wrong in each distractor (no っ, short vowel, homophone kanji).
  2. 語形成: give the full word for the answer (未使用) and one real word for each distractor affix (外国, 否定) to show where it belongs.
  3. 文脈規定 / 言い換え: one line with the collocation or the plain meaning.
  4. 用法: for each wrong sentence, give the fix word (table in 3.6).
  5. 文法: the meaning of the pattern, and one line on why the nearest distractor fails (wrong direction in keigo, wrong order of fixed pieces).
  6. 読解: quote the location in the passage by paragraph number, and name the distractor type (reversed, too strong, other person's view).

## 5. Corrections and additions to the rules file (N2)

1. **Item counts (section 0, 1.3, 3.2, 6).** The workbooks use 語形成 5, 中文 9 (3+3+3), total 75. Grammar starts at item 33, 文章の文法 is 50–54. The rules file has 語形成 3, 中文 8, total 72 (N2 2019.12). Record both layouts. Mark which one the app copies. Check the change date on the official JLPT site.
2. **1.1 漢字読み:** keep. Add: grid strings can include impossible readings with っ.
3. **1.2 表記, rule 1:** the N2 grid is mainly **same-reading (homophone) kanji**, not look-alike kanji. Add rule: for a kun verb, 4 kanji that share one component, with the same okurigana.
4. **1.3 語形成:** add the kun-reading kanji suffix with furigana (～漬け type), with 4 meaning-field distractors. Add: prefixes and suffixes both occur (2 prefixes + 3 suffixes in one set).
5. **1.4 文脈規定:** add a word-class quota for 7 items (1 each of する-noun, onomatopoeia, katakana, noun, adjective, adverb, compound verb). Add: onomatopoeia distractors share one shape (Xっ Yり).
6. **1.5 言い換え:** the 2×2 sentence grid also occurs at N2 (not only N3–N5). Add: targets are often idioms or set phrases; the answer is the plain word.
7. **1.6 用法:** confirmed. Add: for a verb target, use 3 verbs of one meaning field as fix words.
8. **2.1 文法形式:** add rule 8, "same morphemes, different order" (4 of 12 items in Vol.1). Rule 7 (verb forms of one verb) is not N5-only. Add casual contractions in dialogue items.
9. **2.2 ★:** the ★ is in slot 3 in 9 of 10 items, slot 4 in 1. A piece can be a quoted clause.
10. **2.3 文章の文法:** add blank types: rhetorical question to the reader, cleft "こうして～のが", reference noun phrase. Intro line seen: "以下は、雑誌のコラムである。"
11. **3.1 短文:** add the condition-grid question for notices ("～について正しいものはどれか") and "一番の目的は何か".
12. **3.2 中文:** add "例として近いものはどれか" (choose the matching everyday example). Add 2×2 grids in reading choices.
13. **3.4 統合理解:** add the "2 + 2" choice rule (2 "AもBも" + 2 "Aは…、Bは…"). The header can name the topic.
14. **3.6 情報検索:** add price-breakdown choices and the 2×2 plan-combination grid. Add a flowchart page type. Each wrong choice breaks exactly one condition (confirmed).
15. **Sources:** the rules file lists `JLPT Workbook\*` as "not opened; not official papers". The N2 workbooks are in the official format and are a good second source for N2. Update that line.

## Method notes

- Rendering: Read tool on each PDF; `pdf-lib` split for PDFs over 10 pages. Temporary files: `C:\Users\Jaya\AppData\Local\Temp\claude\s\064237782095\scratchpad\wb-n2`.
- Character counts are estimates from the rendered pages, not exact counts.
