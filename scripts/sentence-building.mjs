// Generates the JLPT Drill 文の組み立て ★ questions (issue #126) for N5–N1, from native Tatoeba sentences that contain a Grammar Pattern.
//   node scripts/sentence-building.mjs   (npm run build-jlpt runs it; needs the cached Tatoeba export of build-grammar-sentences.mjs)
// 4 pieces of the sentence around the pattern become 4 slots; one is the ★ slot (docs/research/jlpt-question-rules.md 5.2).
// The choices are the pieces in a shuffled order, and the answer is the piece in the ★ slot. Writes data/jlpt/<level>/sentence-building.json.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readDir, readTatoeba } from './build-grammar-sentences.mjs'
import { hash, joinParts, kana, tokenParts } from './build-jlpt.mjs'
import { download } from './build-sentences.mjs'
import { QUESTIONS_MIN, readPatterns } from './grammar-form.mjs'
import { makeTokenizer, MISREAD } from './reading.mjs'

const KANJI = /[\p{Script=Han}々]/u
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1']
/** A longer piece is a whole clause: the drill keeps pieces short. */
const MAX_PIECE = 12

/**
 * The ★ slot (1–4) of a question (research 5.2): slot 3 for about 86–88% of items, slot 2 for the rest;
 * slots 1 and 4 only at N1–N2, in about 2% of items each.
 */
export function starSlot(id, level) {
  const h = hash(id + '#star') % 100
  if (level === 'N1' || level === 'N2') return h < 2 ? 1 : h < 4 ? 4 : h < 14 ? 2 : 3
  return h < 12 ? 2 : 3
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
  const last = piece.tokens.at(-1)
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
  const last = piece.tokens.at(-1)
  return last.pos_detail_1 === '連体化' || last.pos === '連体詞' || (['動詞', '形容詞', '助動詞'].includes(last.pos) && ['基本形', '体言接続'].includes(last.conjugated_form))
}

/** Every order of 4 pieces but the original one. */
const SHUFFLES = [...Array(256).keys()].map((n) => [(n >> 6) & 3, (n >> 4) & 3, (n >> 2) & 3, n & 3]).filter((o) => new Set(o).size === 4 && o.join('') !== '0123')

/**
 * A 文の組み立て question for one Grammar Pattern in one Tatoeba sentence, or { reason } from DROP.
 * pattern: { slug, pattern, meaning, re }; sentence: { id, ja, en }; tokens: kuromoji tokens of the sentence;
 * easyKanji: the kanji without furigana. Only one order of the 4 pieces must be right, so 2 pieces that can trade places
 * (2 phrases that end in a particle, or 2 modifiers of one noun) give no question.
 */
export function buildSentenceQuestion({ pattern, sentence, level, tokens, easyKanji }) {
  const { ja } = sentence
  const match = pattern.re.exec(ja)
  if (!match) return { reason: DROP.match }
  if (MISREAD.test(ja)) return { reason: DROP.misread }
  if (tokens.some((t) => t.word_type === 'UNKNOWN' && KANJI.test(t.surface_form))) return { reason: DROP.unknown }

  const all = piecesOf(ja, tokens)
  const words = all.filter((p) => p.tokens[0].pos !== '記号')
  const start = match.index
  const end = start + match[0].length
  // A window with punctuation is no candidate, so its reason is the last resort.
  let reason = DROP.punctuation
  for (let i = 0; i + 4 <= all.length; i++) {
    const window = all.slice(i, i + 4)
    if (window[0].start > start || window[3].end < end || window.some((p) => p.tokens[0].pos === '記号')) continue
    reason =
      words.length === 4
        ? DROP.outside
        : window.some((p) => p.text.length > MAX_PIECE)
          ? DROP.long
          : new Set(window.map((p) => p.text)).size < 4
            ? DROP.same
            : // 2 〜の phrases trade places too (ドイツ語の授業の後で / 授業のドイツ語の後で).
              window.filter(free).length > 1 || window.filter((p, k) => modifier(p, all[i + k + 1])).length > 1 || window.filter((p) => p.tokens.at(-1).pos_detail_1 === '連体化').length > 1
              ? DROP.free
              : null
    if (reason) continue

    const id = `${level.toLowerCase()}-sentence-building-${sentence.id}-${pattern.slug}`
    const star = starSlot(id, level)
    const parts = (pieces) => pieces.flatMap((p) => p.tokens.flatMap((t) => tokenParts(t.surface_form, kana(t), easyKanji)))
    const slots = window.map((_, k) => (k + 1 === star ? { text: '＿★＿', slot: 'star' } : { text: '＿＿＿', slot: 'blank' }))
    const stem = [...parts(all.slice(0, i)), ...slots, ...parts(all.slice(i + 4))]

    const pieces = window.map((p) => p.text)
    const shuffle = SHUFFLES[hash(id + '#order') % SHUFFLES.length]
    const choices = shuffle.map((k) => pieces[k])
    const order = pieces.map((_, k) => shuffle.indexOf(k))
    const explanation = [`In order: ${pieces.join(' / ')}, so ${pieces[star - 1]} goes in the ★ slot.`, `The sentence: ${ja} ("${sentence.en}")`, `${pattern.pattern} means "${pattern.meaning}".`].join(' ')
    // shortcut: the choices are plain text, so a kanji above the level has no furigana there; add ruby to choices when the screen supports it.
    return { id, level, type: 'sentence-building', instruction: INSTRUCTIONS[level], stem: joinParts(stem), choices, answer: order[star - 1], order, explanation, source: 'generated', tatoeba: sentence.id }
  }
  return { reason }
}

// ---- The build ----

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
/** As in grammar-form.mjs: one pattern gives at most this many questions. */
const PER_PATTERN = 3

async function main() {
  download(false)
  const patterns = readPatterns(readDir(join(root, 'content', 'grammar')))
  const { sentences } = await readTatoeba()
  const words = JSON.parse(readFileSync(join(root, 'data', 'words.json'), 'utf8'))
  const tokenize = await makeTokenizer()
  const easyKanji = new Set()
  for (const level of LEVELS) {
    // shortcut: as in build-jlpt.mjs, the kanji of the Words of the level stand for the kanji of the level; use a kanji list by level when one is in the data.
    for (const w of Object.values(words)) if (w.level === level) for (const ch of w.dictionary) if (KANJI.test(ch)) easyKanji.add(ch)
    const questions = []
    const drops = {}
    // One sentence gives one question of the level.
    const used = new Set()
    for (const pattern of patterns.filter((p) => p.level === level && p.re)) {
      let made = 0
      for (const sentence of sentences) {
        if (made === PER_PATTERN) break
        if (used.has(sentence.id) || pattern.exclude.includes(sentence.id) || pattern.known.includes(sentence.ja) || !pattern.re.test(sentence.ja)) continue
        const q = buildSentenceQuestion({ pattern, sentence, level, tokens: tokenize(sentence.ja), easyKanji })
        if (q.reason) drops[q.reason] = (drops[q.reason] ?? 0) + 1
        else {
          questions.push(q)
          used.add(sentence.id)
          made++
        }
      }
    }
    const file = join(root, 'data', 'jlpt', level.toLowerCase(), 'sentence-building.json')
    if (questions.length < QUESTIONS_MIN) {
      console.log(`${level}: only ${questions.length} questions, not written; dropped:`, drops)
      continue
    }
    mkdirSync(dirname(file), { recursive: true })
    // One question per line: a rebuild gives a readable diff.
    writeFileSync(file, `[\n${questions.map((q) => JSON.stringify(q)).join(',\n')}\n]\n`)
    const stars = [0, 1, 2, 3].map((k) => questions.filter((q) => q.stem.filter((p) => p.slot)[k].slot === 'star').length)
    console.log(`${level}: ${questions.length} questions, ★ in slots 1–4: ${stars.join(' / ')}; dropped:`, drops)
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
