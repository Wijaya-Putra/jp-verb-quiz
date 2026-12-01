// Prints every Form of one Word, as the engine conjugates it: npm run forms -- 食べる [form ...]
// The engine is TypeScript with path aliases, so it loads through Vite with the Vitest config.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const [key, ...only] = process.argv.slice(2)
if (!key) {
  console.error('Usage: npm run forms -- <Word key> [form ...]')
  process.exit(1)
}

const readJson = (file) => JSON.parse(readFileSync(join(root, 'data', file), 'utf8'))
const word = ['words.json', 'jmdict-common.json', 'jmdict-uncommon.json'].map(readJson).find((words) => words[key])?.[key]
if (!word) {
  console.error(`No Word "${key}" in data/words.json or the JMdict files.`)
  process.exit(1)
}

const { module: engine } = await runnerImport(join(root, 'src/engine/index.ts'), { configFile: join(root, 'vitest.config.ts'), logLevel: 'error' })
console.log(`${key} (${word.group}): ${word.meaning}`)
for (const row of engine.formTable(word, readJson('rules.json'), key)) {
  if (only.length === 0 || only.includes(row.form)) console.log(`${row.form} = ${row.kanji.join(', ')} | ${row.kana.join(', ')}`)
}
