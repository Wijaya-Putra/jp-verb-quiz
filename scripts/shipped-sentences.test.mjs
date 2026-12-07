// The content check of ADR 0006 over the shipped Example Sentences: fast, no AI, runs in `npm run check`.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { readDir, readMatches, readUseMatches } from './build-grammar-sentences.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const json = (name) => JSON.parse(readFileSync(join(root, 'data', name), 'utf8'))

/** entries: [key, Example Sentences, hasAnswer(sentence, japanese)]. Returns "set key: sentence (why)" for each bad sentence. */
function problems(set, entries) {
  const found = []
  for (const [key, list, hasAnswer] of entries) {
    for (const s of list) {
      const ja = s.jp ?? s.ja
      if (!ja?.trim() || !s.en?.trim()) found.push(`${set} ${key}: ${ja} (no Japanese or no translation)`)
      else if (!hasAnswer(s, ja)) found.push(`${set} ${key}: ${ja} (the answer is not in the sentence)`)
    }
  }
  return found
}

describe('the shipped Example Sentences (issue #119)', () => {
  it('of a Word each have a translation and contain their Blank', () => {
    const entries = Object.entries(json('sentences.json')).map(([word, list]) => [word, list, (s, ja) => !!s.blank && ja.includes(s.blank)])
    expect(problems('Word', entries)).toEqual([])
  })

  it('of a Grammar Pattern each have a translation and contain a match of the Grammar Pattern', () => {
    const matches = readMatches(readDir(join(root, 'content', 'grammar')))
    const entries = Object.entries(json('grammar-sentences.json')).map(([slug, list]) => [slug, list, (_, ja) => !!matches[slug]?.re.test(ja)])
    expect(problems('Grammar Pattern', entries)).toEqual([])
  })

  it('of a Particle each have a translation and contain a match of their use', () => {
    const matches = readUseMatches(readDir(join(root, 'content', 'particles')))
    const entries = Object.entries(json('particle-sentences.json')).flatMap(([slug, uses]) => uses.map((list, i) => [`${slug}#${i}`, list, (_, ja) => !!matches[`${slug}#${i}`]?.re.test(ja)]))
    expect(problems('Particle', entries)).toEqual([])
  })

  it('fail the check when one has no translation or does not contain its answer', () => {
    const entries = [['書く', [{ jp: '手紙を書く。', en: '', blank: '書く' }, { jp: '手紙を読む。', en: 'x', blank: '書く' }, { jp: '手紙を書く。', en: 'x', blank: '書く' }], (s, ja) => ja.includes(s.blank)]]
    expect(problems('Word', entries)).toEqual(['Word 書く: 手紙を書く。 (no Japanese or no translation)', 'Word 書く: 手紙を読む。 (the answer is not in the sentence)'])
  })
})
