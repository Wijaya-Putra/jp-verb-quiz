// Words are stored as e.g. "突[とっ]出[しゅつ]する" — kanji immediately followed
// by its reading in brackets, repeated for each annotated segment. All three
// helpers below walk the same split/splice pattern so multi-segment words
// (more than one bracket pair) are handled correctly, not just the first pair.

function walkBrackets(word: string, keep: (kanji: string, reading: string) => string): string {
  const bits = word.split(/(.)\[([^\]]*)\]/)
  let result = ''

  while (bits.length > 1) {
    result += bits[0] + keep(bits[1], bits[2])
    bits.splice(0, 3)
  }

  return result + bits[0]
}

export function kanjiForm(word: string): string {
  return walkBrackets(word, (kanji) => kanji)
}

export function kanaForm(word: string): string {
  return walkBrackets(word, (_kanji, reading) => reading)
}

export function kanjiForms(words: string[]): string[] {
  return words.map(kanjiForm)
}

export function kanaForms(words: string[]): string[] {
  return words.map(kanaForm)
}

/**
 * Renders "kanji(reading)" inline (e.g. "食(た)べます"), trimming the reading
 * down to just the part that differs from the kanji form's trailing kana
 * (okurigana) so the parenthetical only covers the actual kanji, not text
 * that's already phonetic. Falls back to per-segment bracket data when
 * present (more precise than the whole-word heuristic below).
 */
export function wordWithParenReading(kanjiText: string, kanaText: string): string {
  if (kanjiText.includes('[')) {
    return walkBrackets(kanjiText, (kanji, reading) => `${kanji}(${reading})`)
  }

  if (kanjiText === kanaText) return kanjiText // already pure kana; nothing to annotate

  let commonSuffixLength = 0
  while (
    commonSuffixLength < kanjiText.length &&
    commonSuffixLength < kanaText.length &&
    kanjiText[kanjiText.length - 1 - commonSuffixLength] === kanaText[kanaText.length - 1 - commonSuffixLength]
  ) {
    commonSuffixLength++
  }

  const suffix = commonSuffixLength > 0 ? kanjiText.slice(kanjiText.length - commonSuffixLength) : ''
  const kanjiPrefix = kanjiText.slice(0, kanjiText.length - commonSuffixLength)
  const kanaPrefix = kanaText.slice(0, kanaText.length - commonSuffixLength)

  return `${kanjiPrefix}(${kanaPrefix})${suffix}`
}
