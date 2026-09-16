// Wraps the answer blank in a short context sentence, built by randomly combining a handful of
// reusable fragments (subject/time/manner/reason/frequency) rather than authoring a sentence per
// word or per word-per-form. Every fragment is generic enough to fit any verb or adjective, so the
// same ~40 fragments recombine into thousands of felt-different sentences.
//
// Each fragment carries its own kanji/kana/English forms directly (rather than the words.json
// bracket notation) since that notation only supports one reading per single kanji character -
// several fragments here (彼女, 昨日, 一昨日, ...) have irregular or compound readings that don't
// split cleanly per character.

import { wordWithParenReading } from './furigana'
import type { DisplayMode } from './types'

interface Fragment {
  kanji: string
  kana: string
  en: string
}

const SUBJECTS: Fragment[] = [
  { kanji: '私は', kana: 'わたしは', en: 'I' },
  { kanji: '彼は', kana: 'かれは', en: 'He' },
  { kanji: '彼女は', kana: 'かのじょは', en: 'She' },
  { kanji: '友達は', kana: 'ともだちは', en: 'My friend' },
  { kanji: 'みんなが', kana: 'みんなが', en: 'Everyone' },
  { kanji: '先生は', kana: 'せんせいは', en: 'The teacher' },
  { kanji: '母は', kana: 'ははは', en: 'My mother' },
  { kanji: '兄は', kana: 'あには', en: 'My older brother' },
  { kanji: '子供たちは', kana: 'こどもたちは', en: 'The children' },
  { kanji: '田中さんは', kana: 'たなかさんは', en: 'Mr./Ms. Tanaka' },
]

const TIMES: Fragment[] = [
  { kanji: '昨日', kana: 'きのう', en: 'Yesterday' },
  { kanji: '先週', kana: 'せんしゅう', en: 'Last week' },
  { kanji: '先月', kana: 'せんげつ', en: 'Last month' },
  { kanji: '子供の頃', kana: 'こどものころ', en: 'As a child' },
  { kanji: '久しぶりに', kana: 'ひさしぶりに', en: 'For the first time in a while' },
  { kanji: '今朝', kana: 'けさ', en: 'This morning' },
  { kanji: '去年', kana: 'きょねん', en: 'Last year' },
  { kanji: '一昨日', kana: 'おととい', en: 'The day before yesterday' },
  { kanji: '若い頃', kana: 'わかいころ', en: 'When young' },
  { kanji: 'さっき', kana: 'さっき', en: 'Just now' },
]

const MANNERS: Fragment[] = [
  { kanji: '一人で', kana: 'ひとりで', en: 'alone' },
  { kanji: '友達と', kana: 'ともだちと', en: 'with a friend' },
  { kanji: '家族と', kana: 'かぞくと', en: 'with family' },
  { kanji: '静かに', kana: 'しずかに', en: 'quietly' },
  { kanji: '一緒に', kana: 'いっしょに', en: 'together' },
  { kanji: '楽しく', kana: 'たのしく', en: 'happily' },
  { kanji: '急いで', kana: 'いそいで', en: 'in a hurry' },
  { kanji: 'ゆっくり', kana: 'ゆっくり', en: 'slowly' },
]

const REASONS: Fragment[] = [
  { kanji: '疲れたから', kana: 'つかれたから', en: 'because I was tired,' },
  { kanji: '忙しかったから', kana: 'いそがしかったから', en: 'because I was busy,' },
  { kanji: '眠かったから', kana: 'ねむかったから', en: 'because I was sleepy,' },
  { kanji: '暑かったから', kana: 'あつかったから', en: 'because it was hot,' },
  { kanji: '寒かったから', kana: 'さむかったから', en: 'because it was cold,' },
  { kanji: '時間がなかったから', kana: 'じかんがなかったから', en: "because there wasn't time," },
  { kanji: 'お腹が空いたから', kana: 'おなかがすいたから', en: 'because I got hungry,' },
  { kanji: '嬉しかったから', kana: 'うれしかったから', en: 'because I was happy,' },
]

const FREQUENCIES: Fragment[] = [
  { kanji: '毎日', kana: 'まいにち', en: 'Every day' },
  { kanji: 'たまに', kana: 'たまに', en: 'Occasionally' },
  { kanji: 'よく', kana: 'よく', en: 'Often' },
  { kanji: 'いつも', kana: 'いつも', en: 'Always' },
  { kanji: '時々', kana: 'ときどき', en: 'Sometimes' },
  { kanji: '週に一度', kana: 'しゅうにいちど', en: 'Once a week' },
  { kanji: '普段', kana: 'ふだん', en: 'Normally' },
  { kanji: '常に', kana: 'つねに', en: 'Constantly' },
]

// Most forms need no extra wording - the conjugated blank itself already carries the meaning
// (past tense, negative, ...). A few forms read more naturally with a short fixed tail after the
// blank, so only those get an entry here; everything else falls back to a bare "。".
const TAIL_BY_TYPE: Record<string, string> = {
  desire: 'と思っている',
  progressive: 'ところです',
}

export interface SentenceContext {
  /** Japanese text before the blank, e.g. "私は昨日、一人で" - never empty, rendered per displayMode. */
  before: string
  /** Japanese text after the blank, e.g. "と思っている。" or just "。". */
  after: string
  /** English gloss of the whole sentence (blank shown as "___"), independent of the word's own meaning. */
  translation: string
}

// time/reason/frequency all answer the same question - "when/why does this happen" - so only one
// of them is ever picked per sentence. Stacking more than one (e.g. "because I got hungry, Last
// month, Always, ...") reads as a nonsensical list, not a sentence, in both languages at once
// since they share this same selection step.
const LEAD_POOLS = [TIMES, REASONS, FREQUENCIES]

const INCLUDE_CHANCE = 0.4

function renderFragment(fragment: Fragment, mode: DisplayMode): string {
  if (mode === 'kana') return fragment.kana
  if (mode === 'kanji-paren') return wordWithParenReading(fragment.kanji, fragment.kana)
  return fragment.kanji
}

function pick(pool: Fragment[], rng: () => number): Fragment {
  return pool[Math.floor(rng() * pool.length)]
}

function maybePick(pool: Fragment[], rng: () => number): Fragment | undefined {
  return rng() < INCLUDE_CHANCE ? pick(pool, rng) : undefined
}

/** Picks at most one fragment from the union of time/reason/frequency - never more than one. */
function maybePickLead(rng: () => number): Fragment | undefined {
  if (rng() >= INCLUDE_CHANCE) return undefined
  return pick(LEAD_POOLS[Math.floor(rng() * LEAD_POOLS.length)], rng)
}

/** Builds a random context sentence around the blank, rendered for the given display mode. */
export function buildSentenceContext(transformationType: string, mode: DisplayMode, rng: () => number = Math.random): SentenceContext {
  const subject = maybePick(SUBJECTS, rng)
  const lead = maybePickLead(rng)
  const manner = maybePick(MANNERS, rng)

  // Never leave the blank with zero context - fall back to a random time fragment.
  const effectiveLead = lead ?? (!subject && !manner ? pick(TIMES, rng) : undefined)

  const others = [effectiveLead, manner].filter((f): f is Fragment => Boolean(f))
  const before = (subject ? renderFragment(subject, mode) : '') + others.map((f) => renderFragment(f, mode)).join('、') + '、'
  const after = (TAIL_BY_TYPE[transformationType] ?? '') + '。'

  // Reason fragments already carry a trailing comma of their own ("because I was tired,") - strip
  // it before re-adding one, so time/frequency (which have none) and reason both end up the same.
  const leadEn = effectiveLead?.en.replace(/,$/, '')
  const mannerEn = manner ? ` ${manner.en}` : ''
  const subjectEn = subject?.en ?? 'I'
  // Subject fragments are capitalized for sentence-initial use ("Everyone", "The teacher") - once
  // a lead clause pushes them mid-sentence, lower-case them again ("I" is the one exception).
  const subjectText = leadEn && subjectEn !== 'I' ? subjectEn.charAt(0).toLowerCase() + subjectEn.slice(1) : subjectEn
  const rawTranslation = `${leadEn ? leadEn + ', ' : ''}${subjectText} ___${mannerEn}.`
  const translation = rawTranslation.charAt(0).toUpperCase() + rawTranslation.slice(1)

  return { before, after, translation }
}
