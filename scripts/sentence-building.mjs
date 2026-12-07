// Generates the JLPT Drill 文の組み立て ★ questions (issue #126) for N5–N1, from native Tatoeba sentences that contain a Grammar Pattern.
//   node scripts/sentence-building.mjs   (npm run build-jlpt runs it; needs the cached Tatoeba export of build-grammar-sentences.mjs)
// 4 pieces of the sentence around the pattern become 4 slots; one is the ★ slot (docs/research/jlpt-question-rules.md 5.2).
// The choices are the pieces in a shuffled order, and the answer is the piece in the ★ slot. Writes data/jlpt/<level>/sentence-building.json.

import { fileURLToPath } from 'node:url'
import { hash, joinParts, kana, tokenParts } from './build-jlpt.mjs'
import { buildFromPatterns } from './jlpt-patterns.mjs'
import { MISREAD } from './reading.mjs'

const KANJI = /[\p{Script=Han}々]/u
/** A longer piece is a whole clause: the drill keeps pieces short. N1–N2 pieces can be 2 文節. */
const MAX_PIECE = 12
const MAX_LONG_PIECE = 16

const LONG_LEVELS = ['N1', 'N2']
/** The share of each ★ slot but slot 3 (research 5.2): slot 2 for 12% at N3–N5; at N1–N2 slot 2 for 10%, slots 1 and 4 for 2% each. */
const STAR_SHARES = { short: [[2, 0.12]], long: [[1, 0.02], [4, 0.02], [2, 0.1]] }

/**
 * The ★ slot (1–4) of each question of one level, by its ID: the shares of STAR_SHARES, as near as the count allows, and slot 3
 * for the rest. A seeded order picks the questions of each slot, so the same build gives the same slots.
 */
export function starSlots(ids, level) {
  const slots = ids.map(() => 3)
  const ranked = ids.map((id, k) => [hash(id + '#star'), k]).sort((a, b) => a[0] - b[0]).map(([, k]) => k)
  for (const [slot, share] of STAR_SHARES[LONG_LEVELS.includes(level) ? 'long' : 'short']) for (let n = Math.round(ids.length * share); n > 0; n--) slots[ranked.shift()] = slot
  return slots
}

/** The question with its ★ in slot `star` (1–4): the slots of the stem, the answer and the explanation. */
export function withStar(q, star) {
  const pieces = q.order.map((i) => q.choices[i])
  let k = 0
  const stem = q.stem.map((p) => (p.slot ? (++k === star ? { text: '＿★＿', slot: 'star' } : { text: '＿＿＿', slot: 'blank' }) : p))
  const rest = q.explanation.slice(q.explanation.indexOf('The sentence: '))
  return { ...q, stem, answer: q.order[star - 1], explanation: `In order: ${pieces.join(' / ')}, so ${pieces[star - 1]} goes in the ★ slot. ${rest}` }
}

/** The instruction in the wording style of each level (research 5.2). */
const INSTRUCTIONS = {
  N5: '＿★＿に 入る ものは どれですか。1・2・3・4から いちばん いい ものを 一つ えらんで ください。',
  N3: 'つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。',
  N1: '次の文の ＿★＿ に入る最もよいものを、1・2・3・4から一つ選びなさい。',
}
INSTRUCTIONS.N4 = INSTRUCTIONS.N5
INSTRUCTIONS.N2 = INSTRUCTIONS.N1

/** Why a sentence gives no 文の組み立て question. */
export const DROP = {
  match: 'the sentence has no match of the pattern',
  unknown: 'kuromoji does not know a word of the sentence',
  misread: 'kuromoji reads the sentence wrongly',
  punctuation: 'every 4 pieces around the pattern hold punctuation',
  outside: 'every 4 pieces around the pattern are the whole sentence',
  long: 'every 4 pieces around the pattern hold a piece that is too long',
  same: 'every 4 pieces around the pattern hold 2 same pieces',
  free: 'every 4 pieces around the pattern hold 2 pieces that can trade places',
  native: 'every 4 pieces around the pattern hold 2 pieces that native sentences put the other way round',
}

const INDEPENDENT = ['名詞', '動詞', '形容詞', '副詞', '連体詞', '接続詞', '感動詞', '接頭詞', 'フィラー']

/** True when token t joins the piece of the token p before it: after a prefix, a compound noun, a サ変 verb, a verb stem (読ま + される, なっ + ちゃう). */
const joins = (p, t) =>
  p.pos === '接頭詞' ||
  (t.pos === '名詞' && p.pos === '名詞' && !['副詞可能', '代名詞'].includes(p.pos_detail_1) && !['副詞可能', '代名詞'].includes(t.pos_detail_1)) ||
  (t.pos === '動詞' && p.pos === '名詞' && p.pos_detail_1 === 'サ変接続') ||
  (t.pos === '動詞' && p.pos === '動詞' && p.conjugated_form !== '基本形')

/**
 * The pieces of a sentence: a word with the particles and endings after it (a 文節), cut also before a 副助詞 (ばかり, だけ)
 * and a dependent noun (こと, ため), which are often a pattern head. Punctuation is a piece of its own. { text, start, end, tokens }.
 */
export function piecesOf(ja, tokens) {
  const pieces = []
  let at = 0
  tokens.forEach((t, i) => {
    const p = tokens[i - 1]
    const text = ja.slice(at, at + t.surface_form.length)
    const cut =
      !p ||
      t.pos === '記号' ||
      p.pos === '記号' ||
      (INDEPENDENT.includes(t.pos) && !['非自立', '接尾'].includes(t.pos_detail_1) && !joins(p, t)) ||
      t.pos_detail_1 === '副助詞' ||
      // Not before ん, nor before a dependent noun after な: 人な | んです and 誰な | のか are no pieces.
      (t.pos === '名詞' && t.pos_detail_1 === '非自立' && t.surface_form !== 'ん' && p.surface_form !== 'な')
    if (cut) pieces.push({ text, start: at, end: at + text.length, tokens: [t] })
    else Object.assign(pieces.at(-1), { text: pieces.at(-1).text + text, end: at + text.length, tokens: [...pieces.at(-1).tokens, t] })
    at += text.length
  })
  return pieces
}

/** A piece that can stand in many places: a phrase that ends in a particle (not の), a bare noun (casual speech drops を), or an adverb (もう, 早く). */
function free(piece) {
  const last = piece.tokens.findLast((t) => t.surface_form !== '、')
  return (
    (last.pos === '助詞' && !['連体化', '終助詞'].includes(last.pos_detail_1)) ||
    last.pos === '名詞' ||
    (last.pos === '形容詞' && last.conjugated_form.startsWith('連用')) ||
    piece.tokens.every((t) => ['副詞', '接続詞', '感動詞'].includes(t.pos))
  )
}

/**
 * A piece that modifies a noun after it: 〜の, この, 大好きな, or a verb or adjective. 2 of them can
 * trade places (私の個人的な意見). Before a dependent noun (ユリのような), the order is fixed.
 */
function modifier(piece, next) {
  const head = next?.tokens[0]
  // The next piece is the noun, or another modifier of it (日本の古い大学).
  if (!['名詞', '形容詞', '動詞', '連体詞', '接頭詞'].includes(head?.pos) || head.pos_detail_1 === '非自立') return false
  return modifies(piece)
}

/** A 文節 in the form that modifies a noun: 〜の, この, 大好きな, or a verb or adjective. */
function modifies(piece) {
  const last = piece.tokens.findLast((t) => t.surface_form !== '、')
  return last.pos_detail_1 === '連体化' || last.pos === '連体詞' || (['動詞', '形容詞', '助動詞'].includes(last.pos) && ['基本形', '体言接続'].includes(last.conjugated_form))
}

/** Every order of 4 pieces but the original one. */
const SHUFFLES = [...Array(256).keys()].map((n) => [(n >> 6) & 3, (n >> 4) & 3, (n >> 2) & 3, n & 3]).filter((o) => new Set(o).size === 4 && o.join('') !== '0123')

/**
 * The size of each of the 4 pieces, in 文節: one each first; at N1–N2 then also 2 (research 5.2: N1 pieces are up to clauses of
 * 10+ characters). A piece of 2 文節 is a phrase: the first modifies the second (特別な場合を), or a case phrase goes with its
 * verb (車を売り払った); never 限り私は.
 */
const ONE_EACH = [[1, 1, 1, 1]]
const ONE_OR_TWO = [...Array(16).keys()].map((n) => [0, 1, 2, 3].map((bit) => ((n >> bit) & 1) + 1))

const phrase = (a, b) => !a.text.endsWith('、') && (modifies(a) || (a.tokens.at(-1).pos_detail_1 === '格助詞' && b.tokens[0].pos === '動詞'))

/** One piece of some 文節 next to each other. */
const join = (list) => ({ text: list.map((p) => p.text).join(''), start: list[0].start, end: list.at(-1).end, tokens: list.flatMap((p) => p.tokens) })

/**
 * A 文の組み立て question for one Grammar Pattern in one Tatoeba sentence, or { reason } from DROP.
 * pattern: { slug, pattern, meaning, re }; sentence: { id, ja, en }; tokens: kuromoji tokens of the sentence;
 * easyKanji: the kanji without furigana; seen(text): true when a native sentence contains the text.
 */
export function buildSentenceQuestion({ pattern, sentence, level, tokens, easyKanji, seen }) {
  const { ja } = sentence
  const match = pattern.re.exec(ja)
  if (!match) return { reason: DROP.match }
  // 厚かましいったら reads as 厚かまし + 言ったら: an adjective stem before a verb but がる is a misreading.
  if (MISREAD.test(ja) || tokens.some((t, i) => t.conjugated_form === 'ガル接続' && tokens[i + 1]?.pos === '動詞' && tokens[i + 1].basic_form !== 'がる')) return { reason: DROP.misread }
  if (tokens.some((t) => t.word_type === 'UNKNOWN' && KANJI.test(t.surface_form))) return { reason: DROP.unknown }

  const long = LONG_LEVELS.includes(level)
  const all = long ? withCommas(piecesOf(ja, tokens)) : piecesOf(ja, tokens)
  const words = all.filter((p) => !mark(p))
  const start = match.index
  const end = start + match[0].length
  // A window with punctuation is no candidate, so its reason is the last resort.
  let reason = DROP.punctuation
  for (const sizes of long ? ONE_OR_TWO : ONE_EACH) {
    for (let i = 0; i < all.length; i++) {
      const after = i + sizes[0] + sizes[1] + sizes[2] + sizes[3]
      if (after > all.length) break
      let at = i
      const groups = sizes.map((n) => all.slice(at, (at += n)))
      if (groups.some((g) => g.length === 2 && !phrase(g[0], g[1]))) continue
      const window = groups.map(join)
      if (window[0].start > start || window[3].end < end || window.some(mark)) continue
      reason = words.every((w) => w.start >= window[0].start && w.end <= window[3].end) ? DROP.outside : windowProblem(window, all[after], seen, long ? MAX_LONG_PIECE : MAX_PIECE)
      if (reason) continue

      const id = `${level.toLowerCase()}-sentence-building-${sentence.id}-${pattern.slug}`
      const parts = (pieces) => pieces.flatMap((p) => p.tokens.flatMap((t) => tokenParts(t.surface_form, kana(t), easyKanji)))
      const stem = [...parts(all.slice(0, i)), ...window.map(() => ({ text: '＿＿＿', slot: 'blank' })), ...parts(all.slice(after))]

      const pieces = window.map((p) => p.text)
      const shuffle = SHUFFLES[hash(id + '#order') % SHUFFLES.length]
      const choices = shuffle.map((k) => pieces[k])
      const order = pieces.map((_, k) => shuffle.indexOf(k))
      // The furigana of the choices, as in the stem; only when a kanji of a choice is above the level.
      const choiceParts = shuffle.map((k) => joinParts(parts([window[k]])))
      const explanation = `The sentence: ${ja} ("${sentence.en}") The pieces hold ${pattern.pattern}, which means "${pattern.meaning}".`
      // Slot 3 until the build spreads the ★ over the level (starSlots).
      const question = withStar({ id, level, type: 'sentence-building', instruction: INSTRUCTIONS[level], stem: joinParts(stem), choices, answer: 0, order, explanation, source: 'generated', tatoeba: sentence.id }, 3)
      return choiceParts.some((c) => c.some((p) => p.ruby)) ? { ...question, choiceParts } : question
    }
  }
  return { reason }
}

/** Punctuation in a piece; a 、 at the end of a piece of N1–N2 is none. */
const mark = (piece) => piece.tokens.some((t, i) => t.pos === '記号' && !(t.surface_form === '、' && i > 0 && i === piece.tokens.length - 1))

/** At N1–N2, a 、 ends the 文節 before it (考えると、), as in some N1 pieces. */
const withCommas = (pieces) => pieces.reduce((list, p) => (p.text === '、' && list.length && !mark(list.at(-1)) ? [...list.slice(0, -1), join([list.at(-1), p])] : [...list, p]), [])

/**
 * Why 4 pieces give no question, or null. Only one order of the pieces must be right, so 2 pieces that can trade places give
 * no question: 2 that can stand in many places, 2 modifiers of one noun, 2 〜の phrases (ドイツ語の授業の / 授業のドイツ語の),
 * or 2 pieces that native sentences put the other way round. next: the piece after the 4; maxPiece: the longest piece.
 */
function windowProblem(window, next, seen, maxPiece) {
  if (window.some((p) => p.text.length > maxPiece)) return DROP.long
  if (new Set(window.map((p) => p.text)).size < 4) return DROP.same
  const modifiers = window.filter((p, k) => modifier(p, window[k + 1] ?? next))
  const noPhrases = window.filter((p) => p.tokens.at(-1).pos_detail_1 === '連体化')
  if (window.filter(free).length > 1 || modifiers.length > 1 || noPhrases.length > 1) return DROP.free
  if (window.some((a, k) => window.slice(k + 1).some((b) => seen(b.text + a.text)))) return DROP.native
  return null
}

// ---- The build ----

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await buildFromPatterns({
    type: 'sentence-building',
    build: buildSentenceQuestion,
    // The patterns of N1–N2 seldom stand in a short sentence.
    maxLength: (level) => (LONG_LEVELS.includes(level) ? 80 : 40),
    // shortcut: at N1–N2 one pattern gives up to 5 questions, as Tatoeba has few long sentences; lower it when more native sentences come in.
    perPattern: (level) => (LONG_LEVELS.includes(level) ? 5 : 3),
    // 2 patterns of one sentence can give the same 4 pieces.
    // Tatoeba has few long native sentences, so a level with any question is offered (N1 has about 15).
    min: 1,
    onePerSentence: true,
    finish: (questions, level) => {
      // 2 sentences with the same 4 pieces (遅かれ早かれ、君は困った) are one question twice.
      const pieceSets = new Set()
      const unique = questions.filter((q) => {
        const key = q.choices.map((c) => c.replace(/、$/, '')).sort().join('|')
        return !pieceSets.has(key) && pieceSets.add(key)
      })
      const stars = starSlots(unique.map((q) => q.id), level)
      return unique.map((q, k) => withStar(q, stars[k]))
    },
    report: (questions) => `, ★ in slots 1–4: ${[0, 1, 2, 3].map((k) => questions.filter((q) => q.stem.filter((p) => p.slot)[k].slot === 'star').length).join(' / ')}`,
  })
}
