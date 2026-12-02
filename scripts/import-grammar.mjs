// Creates a Grammar Pattern file from its OpenJLPT entry (docs/adr/0005-grammar-patterns-openjlpt-base.md).
//   node scripts/import-grammar.mjs te-mo-ii desu     (these slugs)
//   node scripts/import-grammar.mjs --level N5        (every N5 pattern)
// Never overwrites a file that exists: the site's edits live in content/grammar/.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stringify } from 'yaml'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1']

/** The text of a Tatoeba search for a pattern: 〜てもいい → てもいい. Empty when no plain text is left. */
export function defaultMatch(pattern) {
  const first = pattern.split(' / ')[0].replace(/（[^）]*）|\([^)]*\)/g, '').replace(/[〜～]/g, '').trim()
  return /^[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー]+$/u.test(first) ? first : ''
}

/** The MDX file of one OpenJLPT entry. */
export function grammarFile(entry) {
  const data = {
    pattern: entry.pattern,
    romaji: entry.romaji,
    level: entry.level,
    meaning: entry.meaning,
    formation: entry.formation,
    match: defaultMatch(entry.pattern),
    related: [],
    examples: entry.examples.map(({ ja, en }) => ({ ja, en, source: 'openjlpt' })),
  }
  return `---\n${stringify(data, { lineWidth: 0 })}---\n\n${entry.notes ?? ''}\n`
}

function main() {
  const args = process.argv.slice(2)
  const entries = LEVELS.flatMap((level) => JSON.parse(readFileSync(join(root, 'data', 'grammar', `openjlpt-${level.toLowerCase()}.json`), 'utf8')))
  const level = args[0] === '--level' ? args[1] : null
  const wanted = level ? entries.filter((e) => e.level === level) : entries.filter((e) => args.includes(e.id))
  const missing = level ? [] : args.filter((slug) => !entries.some((e) => e.id === slug))
  if (missing.length) throw new Error(`No OpenJLPT entry for: ${missing.join(', ')}`)
  let created = 0
  for (const entry of wanted) {
    const file = join(root, 'content', 'grammar', `${entry.id}.mdx`)
    if (existsSync(file)) continue
    writeFileSync(file, grammarFile(entry))
    created++
  }
  console.log(`Created ${created} Grammar Pattern files; ${wanted.length - created} existed already.`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
