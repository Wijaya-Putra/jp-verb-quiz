// Marks the blank of a Particle Question in a Tatoeba sentence (issue #120).
import { tokenKana, tokensKana } from './reading.mjs'

/** Why a sentence gives no Particle Question. */
export const DROP = {
  notParticle: 'kuromoji does not tag the Particle as a particle',
  twice: 'the Particle occurs more than once',
  longer: 'the Particle is part of a longer particle',
  reading: 'kuromoji reads the sentence wrongly',
}

// kuromoji reads a number digit by digit (30 → さんぜろ) and 一人, 二人 as いちにん, ににん.
// shortcut: drops these sentences instead of fixing the reading; upgrade when a Particle runs short of sentences.
export const MISREAD = /[0-9０-９]{2}|[一二12１２]人/

// The て/で of a verb's te-form (読んで) is a connective particle to kuromoji, not the Particle で.
const isParticle = (t, particle) => t.surface_form === particle && t.pos === '助詞' && !(t.pos_detail_1 === '接続助詞' && /^[てで]$/.test(particle))

/**
 * { blank, kanaBlank }: where the one Particle token is, as [start, end] in the sentence and in its reading;
 * or { reason } from DROP. `particles` are all Particle texts: a neighbour token that makes one of them (で + も) is a longer particle.
 */
export function markBlank(tokens, particle, particles) {
  if (MISREAD.test(tokens.map((t) => t.surface_form).join(''))) return { reason: DROP.reading }
  const hits = tokens.flatMap((t, i) => (isParticle(t, particle) ? [i] : []))
  if (hits.length === 0) return { reason: DROP.notParticle }
  if (hits.length > 1) return { reason: DROP.twice }
  const i = hits[0]
  const joined = [tokens[i - 1] && tokens[i - 1].surface_form + particle, tokens[i + 1] && particle + tokens[i + 1].surface_form]
  if (joined.some((text) => text && particles.includes(text))) return { reason: DROP.longer }
  const before = tokens.slice(0, i)
  const start = before.reduce((n, t) => n + t.surface_form.length, 0)
  const kanaStart = before.reduce((n, t) => n + tokenKana(t).length, 0)
  return { blank: [start, start + particle.length], kanaBlank: [kanaStart, kanaStart + tokenKana(tokens[i]).length] }
}

/**
 * slug → { particle, offered, sentences }: up to `want` Particle Questions for each Particle, and drops: slug → { reason → count }.
 * `sentences` come in the order to prefer; a sentence that one of the Particle's uses matches comes first, with the use's title,
 * then any other sentence with the Particle, so a Particle with few use sentences gets more from Tatoeba.
 * A Particle with fewer than `min` sentences is not offered.
 */
export function pickQuestions(sentences, particles, tokenize, { want, min }) {
  const texts = Object.values(particles).map((p) => p.particle)
  const tokensOf = new Map()
  const questions = {}
  const drops = {}
  for (const [slug, { particle, uses, exclude }] of Object.entries(particles)) {
    const candidates = sentences.filter((s) => s.ja.includes(particle) && !exclude.includes(s.id))
    const titleOf = (s) => uses.find(({ re }) => re.test(s.ja))?.title
    const ofUse = (s) => !!titleOf(s)
    const picked = []
    drops[slug] = {}
    for (const s of [...candidates.filter(ofUse), ...candidates.filter((s) => !ofUse(s))]) {
      if (picked.length >= want) break
      if (!tokensOf.has(s.ja)) tokensOf.set(s.ja, tokenize(s.ja))
      const tokens = tokensOf.get(s.ja)
      const mark = markBlank(tokens, particle, texts)
      if (mark.reason) drops[slug][mark.reason] = (drops[slug][mark.reason] ?? 0) + 1
      else picked.push({ ...s, kana: tokensKana(tokens), ...mark, ...(titleOf(s) && { use: titleOf(s) }) })
    }
    questions[slug] = { particle, offered: picked.length >= min, sentences: picked }
  }
  return { questions, drops }
}
