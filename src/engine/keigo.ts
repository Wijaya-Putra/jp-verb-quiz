// The irregular keigo Words (issue #30). rules.json gives the regular keigo Forms (お書きになる, お書きする); this table replaces them for the Words below.
import { kanjiForm } from './furigana'

export const KEIGO_FORMS = ['sonkeigo', 'polite sonkeigo', 'kenjougo', 'polite kenjougo'] as const

type KeigoAnswers = Partial<Record<(typeof KEIGO_FORMS)[number], string[]>>

const EAT_DRINK: KeigoAnswers = {
  sonkeigo: ['召[め]し上[あ]がる'],
  'polite sonkeigo': ['召[め]し上[あ]がります'],
  kenjougo: ['いただく'],
  'polite kenjougo': ['いただきます'],
}

const NO_SONKEIGO: KeigoAnswers = { sonkeigo: [], 'polite sonkeigo': [] }

/**
 * The godan and ichidan Words that take the humble お〜する: an action that you do for a respected person.
 * Other Words get no humble Form from the rule (お分かりする, お座りする are wrong); the table below can still give one.
 */
// shortcut: a hand-picked list of common Words, so a JMdict Word never gets the humble Form; add Words when learners ask.
export const HUMBLE_WORDS = new Set([
  '待つ', '持つ', '送る', '書く', '教える', '見せる', '渡す', '貸す', '返す', '届ける', '呼ぶ', '手伝う', '運ぶ', '借りる',
  '知らせる', '話す', '伝える', '頼む', '願う', '尋ねる', '誘う', '調べる', '預かる', '預ける', '取る', '包む', '撮る', '作る',
  '読む', '迎える', '見送る', '祈る', '守る', '助ける', '答える', '祝う', '招く', '勧める', '譲る', '任せる', '示す', '配る',
  '直す', '見舞う', '断る', '詫びる', '開ける', '閉める', '受け取る', '掛ける', '呼び出す',
])

/** Keyed by Word key. An empty list means that the Word has no such Form (お得になる is wrong). */
export const KEIGO_IRREGULARS: Record<string, KeigoAnswers> = {
  食べる: EAT_DRINK,
  飲む: EAT_DRINK,
  言う: {
    sonkeigo: ['おっしゃる'],
    'polite sonkeigo': ['おっしゃいます'],
    kenjougo: ['申[もう]す', '申[もう]し上[あ]げる'],
    'polite kenjougo': ['申[もう]します', '申[もう]し上[あ]げます'],
  },
  見る: {
    sonkeigo: ['ご覧[らん]になる'],
    'polite sonkeigo': ['ご覧[らん]になります'],
    kenjougo: ['拝[はい]見[けん]する'],
    'polite kenjougo': ['拝[はい]見[けん]します'],
  },
  もらう: { kenjougo: ['いただく'], 'polite kenjougo': ['いただきます'] },
  会う: { kenjougo: ['お目[め]にかかる', 'お会[あ]いする'], 'polite kenjougo': ['お目[め]にかかります', 'お会[あ]いします'] },
  聞く: { kenjougo: ['伺[うかが]う', 'お聞[き]きする'], 'polite kenjougo': ['伺[うかが]います', 'お聞[き]きします'] },
  寝る: { sonkeigo: ['お休[やす]みになる'], 'polite sonkeigo': ['お休[やす]みになります'] },
  着る: { sonkeigo: ['お召[め]しになる'], 'polite sonkeigo': ['お召[め]しになります'] },
  思う: { kenjougo: ['存[ぞん]じる'], 'polite kenjougo': ['存[ぞん]じます'] },
  訪ねる: { kenjougo: ['伺[うかが]う', 'お訪[たず]ねする'], 'polite kenjougo': ['伺[うかが]います', 'お訪[たず]ねします'] },
  居る: { sonkeigo: ['いらっしゃる'], 'polite sonkeigo': ['いらっしゃいます'], kenjougo: ['おる'], 'polite kenjougo': ['おります'] },
  死ぬ: { sonkeigo: ['お亡[な]くなりになる'], 'polite sonkeigo': ['お亡[な]くなりになります'] },
  // One-kanji stems: お得になる and お似になる are wrong.
  得る: NO_SONKEIGO,
  似る: NO_SONKEIGO,
  煮る: NO_SONKEIGO,
  経る: NO_SONKEIGO,
  知る: {
    sonkeigo: ['ご存[ぞん]じだ'],
    'polite sonkeigo': ['ご存[ぞん]じです'],
    kenjougo: ['存[ぞん]じる', '存[ぞん]じ上[あ]げる'],
    'polite kenjougo': ['存[ぞん]じます', '存[ぞん]じ上[あ]げます'],
  },
}

/** The irregular answers of a Word in a keigo Form, or undefined when the Word follows the rule. The dictionary form of an irregular keigo Word is its Word key. */
export function keigoIrregular(dictionaryFormRaw: string, form: string): string[] | undefined {
  const answers = KEIGO_IRREGULARS[kanjiForm(dictionaryFormRaw)]?.[form as (typeof KEIGO_FORMS)[number]]
  return answers?.length ? answers : undefined
}
