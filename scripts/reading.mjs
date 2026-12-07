// The kana and the romaji of a Japanese sentence, for the Example Sentences of the Particles (issue #97).
// kuromoji splits the sentence into words, reads each word and marks the Particles, so は reads "wa" and the romaji has spaces.
// A dev dependency only: the sentence script stores the result, so the site never loads the dictionary.
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)

const BASE = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu',
}
const SMALL_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' }
const PUNCTUATION = { '。': '.', '、': ',', '？': '?', '！': '!', '「': '"', '」': '"', '・': ' ', '　': ' ' }

// The dictionary reads 七時 as ななじ; a clock time is しちじ.
const fixReading = (kana) => kana.replace(/ななじ/g, 'しちじ')

// kuromoji reads a number digit by digit (30 → さんぜろ) and 一人, 二人 as いちにん, ににん.
// shortcut: the scripts drop these sentences instead of fixing the reading; upgrade when a Particle or a JLPT level runs short of sentences.
export const MISREAD = /[0-9０-９]{2}|[一二12１２]人/

export const toHiragana = (text) => text.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
const isKatakana = (text) => /^[゠-ヿ]+$/.test(text)

/** Hepburn romaji of hiragana or katakana: しゃしん → shashin, ちょっと → chotto, きんえん → kin'en, ー repeats the vowel. */
export function kanaToRomaji(kana) {
  const chars = [...toHiragana(kana)]
  let out = ''
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i]
    const next = chars[i + 1]
    if (c === 'っ') {
      const following = kanaToRomaji(chars.slice(i + 1, i + 3).join(''))
      out += following.startsWith('ch') ? 't' : (following[0] ?? '')
      continue
    }
    if (c === 'ー') {
      out += out.match(/[aeiou](?=[^aeiou]*$)/)?.[0] ?? ''
      continue
    }
    if (next in SMALL_Y && BASE[c]) {
      const stem = BASE[c].slice(0, -1)
      out += (/^(sh|ch|j)$/.test(stem) ? stem : stem + 'y') + SMALL_Y[next]
      i++
      continue
    }
    const romaji = BASE[c] ?? PUNCTUATION[c] ?? c
    // ん before a vowel or y needs an apostrophe: きんえん → kin'en.
    if (c === 'ん' && next && /^[aiueoy]/.test(BASE[next] ?? '')) out += "n'"
    else out += romaji
  }
  return out
}

/** The kana of one word as it sounds: the Particle は sounds わ, the Particle へ sounds え. */
function soundKana(token) {
  if (token.pos === '助詞' && token.surface_form === 'は') return 'わ'
  if (token.pos === '助詞' && token.surface_form === 'へ') return 'え'
  return token.reading ?? token.surface_form
}

/** A word that the romaji joins to the word before it: a verb ending (た, ます, ない), the て or ば after a verb, a counter or a punctuation mark. */
function joins(token) {
  if (token.pos === '記号') return true
  // The copula です or だ is its own word: hidarikiki desu.
  if (token.pos === '助動詞') return !['です', 'だ'].includes(token.basic_form)
  if (token.pos === '助詞' && token.pos_detail_1 === '接続助詞' && /^(て|で|ば)$/.test(token.surface_form)) return true
  if (token.pos === '名詞' && token.pos_detail_1 === '接尾') return true
  if (token.pos === '動詞' && token.pos_detail_1 === '接尾') return true
  return false
}

/** A function that splits a Japanese sentence into kuromoji tokens. */
export async function makeTokenizer() {
  const kuromoji = require('kuromoji')
  const dicPath = join(dirname(require.resolve('kuromoji/package.json')), 'dict')
  const tokenizer = await new Promise((resolve, reject) => kuromoji.builder({ dicPath }).build((error, t) => (error ? reject(error) : resolve(t))))
  // The dictionary reads a full-width digit (８ → はち) but not a half-width one; both are one character, so positions stay.
  return (ja) => tokenizer.tokenize(ja.replace(/[0-9]/g, (d) => String.fromCharCode(d.charCodeAt(0) + 0xfee0)))
}

/** The kana of one token as it is written: a katakana word stays in katakana. */
export const tokenKana = (t) => (isKatakana(t.surface_form) || !t.reading ? t.surface_form : toHiragana(t.reading))

/** The kana reading of a sentence's tokens. fixReading keeps the length, so a token's place in the reading stays. */
export const tokensKana = (tokens) => fixReading(tokens.map(tokenKana).join(''))

/** A function that gives { kana, romaji } for a Japanese sentence. */
export async function makeReader() {
  const tokenize = await makeTokenizer()
  return (ja) => {
    const tokens = tokenize(ja)
    const kana = tokensKana(tokens)
    // Join the kana of a word and its endings first, so a っ at the end of one token doubles the next sound: 降っ + て → futte.
    const words = []
    for (const t of tokens) {
      if (words.length && joins(t)) words[words.length - 1] += soundKana(t)
      else words.push(soundKana(t))
    }
    const romaji = words.map((w) => kanaToRomaji(fixReading(toHiragana(w)))).join(' ').replace(/ +/g, ' ').trim()
    return { kana, romaji: romaji.charAt(0).toUpperCase() + romaji.slice(1) }
  }
}
