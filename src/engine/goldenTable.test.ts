// Golden Table: hand-written Accepted Answers from standard textbook conjugation tables.
// Never generate these rows from rules.json - then the test would only compare the rules with themselves.
import { describe, expect, it } from 'vitest'
import rulesData from '@/data/rules.json'
import wordsData from '@/data/words.json'
import { calculateAllConjugations, calculateAllReadingConjugations, getVerbForms } from './conjugate'
import { DEFAULT_OPTIONS, FORM_OPTION_KEYS, GROUP_OPTION_KEYS } from './options'
import { calculateTransformations } from './transformations'
import { validQuestion } from './validQuestion'
import type { Rules, VerbFormSet, WordsMap } from './types'

const words = wordsData as unknown as WordsMap
const rules = rulesData as unknown as Rules

/** "form = answer, answer" per line. Every Form that a Verb Group has must be listed. */
function table(text: string): Record<string, string[]> {
  return Object.fromEntries(
    text
      .trim()
      .split('\n')
      .map((line) => {
        const [form, answers] = line.split('=').map((s) => s.trim())
        return [form, answers.split(',').map((s) => s.trim())]
      }),
  )
}

function formsOf(key: string): VerbFormSet {
  const one = { [key]: words[key] }
  return getVerbForms(calculateAllConjugations(one, rules)[key], calculateAllReadingConjugations(one, rules)[key])
}

const sorted = (xs: string[]) => [...xs].sort()

/** One representative Word per Verb Group (kanji answers), keyed by Word key. */
const GOLDEN: Record<string, { group: string; answers: Record<string, string[]> }> = {
  書く: {
    group: 'godan',
    answers: table(`
dictionary = 書く
negative = 書かない
polite = 書きます
polite negative = 書きません
past = 書いた
past negative = 書かなかった
polite past = 書きました
polite past negative = 書きませんでした
te-form = 書いて
te-form negative = 書かなくて, 書かないで
conditional = 書いたら
conditional negative = 書かなかったら
provisional = 書けば
provisional negative = 書かなければ
potential = 書ける
potential negative = 書けない
polite potential = 書けます
polite potential negative = 書けません
passive = 書かれる
passive negative = 書かれない
passive past = 書かれた
passive past negative = 書かれなかった
passive te-form = 書かれて
polite passive = 書かれます
polite passive negative = 書かれません
polite passive past = 書かれました
polite passive past negative = 書かれませんでした
causative = 書かせる
causative negative = 書かせない
causative past = 書かせた
causative past negative = 書かせなかった
causative passive = 書かせられる, 書かされる
causative passive negative = 書かせられない, 書かされない
causative passive past = 書かせられた, 書かされた
causative passive past negative = 書かせられなかった, 書かされなかった
imperative = 書け
imperative negative = 書くな
progressive = 書いている
progressive negative = 書いていない
polite progressive = 書いています
polite progressive negative = 書いていません
progressive past = 書いていた
progressive past negative = 書いていなかった
polite progressive past = 書いていました
polite progressive past negative = 書いていませんでした
desire = 書きたい
desire negative = 書きたくない
desire past = 書きたかった
desire past negative = 書きたくなかった
desire te-form = 書きたくて
desire te-form negative = 書きたくなくて
desire polite = 書きたいです
desire polite negative = 書きたくないです
desire polite past = 書きたかったです
desire polite past negative = 書きたくなかったです
volitional = 書こう
polite volitional = 書きましょう
`),
  },
  食べる: {
    group: 'ichidan',
    answers: table(`
dictionary = 食べる
negative = 食べない
polite = 食べます
polite negative = 食べません
past = 食べた
past negative = 食べなかった
polite past = 食べました
polite past negative = 食べませんでした
te-form = 食べて
te-form negative = 食べなくて, 食べないで
conditional = 食べたら
conditional negative = 食べなかったら
provisional = 食べれば
provisional negative = 食べなければ
potential = 食べられる, 食べれる
potential negative = 食べられない
polite potential = 食べられます
polite potential negative = 食べられません
passive = 食べられる
passive negative = 食べられない
passive past = 食べられた
passive past negative = 食べられなかった
passive te-form = 食べられて
polite passive = 食べられます
polite passive negative = 食べられません
polite passive past = 食べられました
polite passive past negative = 食べられませんでした
causative = 食べさせる
causative negative = 食べさせない
causative past = 食べさせた
causative past negative = 食べさせなかった
causative passive = 食べさせられる
causative passive negative = 食べさせられない
causative passive past = 食べさせられた
causative passive past negative = 食べさせられなかった
imperative = 食べろ
imperative negative = 食べるな
progressive = 食べている
progressive negative = 食べていない
polite progressive = 食べています
polite progressive negative = 食べていません
progressive past = 食べていた
progressive past negative = 食べていなかった
polite progressive past = 食べていました
polite progressive past negative = 食べていませんでした
desire = 食べたい
desire negative = 食べたくない
desire past = 食べたかった
desire past negative = 食べたくなかった
desire te-form = 食べたくて
desire te-form negative = 食べたくなくて
desire polite = 食べたいです
desire polite negative = 食べたくないです
desire polite past = 食べたかったです
desire polite past negative = 食べたくなかったです
volitional = 食べよう
polite volitional = 食べましょう
`),
  },
  勉強: {
    group: 'suru',
    answers: table(`
dictionary = 勉強する
negative = 勉強しない
polite = 勉強します
polite negative = 勉強しません
past = 勉強した
past negative = 勉強しなかった
polite past = 勉強しました
polite past negative = 勉強しませんでした
te-form = 勉強して
te-form negative = 勉強しなくて, 勉強しないで
conditional = 勉強したら
conditional negative = 勉強しなかったら
provisional = 勉強すれば
provisional negative = 勉強しなければ
potential = 勉強できる
potential negative = 勉強できない
polite potential = 勉強できます
polite potential negative = 勉強できません
passive = 勉強される
passive negative = 勉強されない
passive past = 勉強された
passive past negative = 勉強されなかった
passive te-form = 勉強されて
polite passive = 勉強されます
polite passive negative = 勉強されません
polite passive past = 勉強されました
polite passive past negative = 勉強されませんでした
causative = 勉強させる
causative negative = 勉強させない
causative past = 勉強させた
causative past negative = 勉強させなかった
causative passive = 勉強させられる
causative passive negative = 勉強させられない
causative passive past = 勉強させられた
causative passive past negative = 勉強させられなかった
imperative = 勉強しろ
imperative negative = 勉強するな
progressive = 勉強している
progressive negative = 勉強していない
polite progressive = 勉強しています
polite progressive negative = 勉強していません
progressive past = 勉強していた
progressive past negative = 勉強していなかった
polite progressive past = 勉強していました
polite progressive past negative = 勉強していませんでした
desire = 勉強したい
desire negative = 勉強したくない
desire past = 勉強したかった
desire past negative = 勉強したくなかった
desire te-form = 勉強したくて
desire te-form negative = 勉強したくなくて
desire polite = 勉強したいです
desire polite negative = 勉強したくないです
desire polite past = 勉強したかったです
desire polite past negative = 勉強したくなかったです
volitional = 勉強しよう
polite volitional = 勉強しましょう
`),
  },
  来る: {
    group: 'kuru',
    answers: table(`
dictionary = 来る
negative = 来ない
polite = 来ます
polite negative = 来ません
past = 来た
past negative = 来なかった
polite past = 来ました
polite past negative = 来ませんでした
te-form = 来て
te-form negative = 来なくて, 来ないで
conditional = 来たら
conditional negative = 来なかったら
provisional = 来れば
provisional negative = 来なければ
potential = 来られる
potential negative = 来られない
polite potential = 来られます
polite potential negative = 来られません
passive = 来られる
passive negative = 来られない
passive past = 来られた
passive past negative = 来られなかった
passive te-form = 来られて
polite passive = 来られます
polite passive negative = 来られません
polite passive past = 来られました
polite passive past negative = 来られませんでした
causative = 来させる
causative negative = 来させない
causative past = 来させた
causative past negative = 来させなかった
causative passive = 来させられる
causative passive negative = 来させられない
causative passive past = 来させられた
causative passive past negative = 来させられなかった
imperative = 来い
imperative negative = 来るな
progressive = 来ている
progressive negative = 来ていない
polite progressive = 来ています
polite progressive negative = 来ていません
progressive past = 来ていた
progressive past negative = 来ていなかった
polite progressive past = 来ていました
polite progressive past negative = 来ていませんでした
desire = 来たい
desire negative = 来たくない
desire past = 来たかった
desire past negative = 来たくなかった
desire te-form = 来たくて
desire te-form negative = 来たくなくて
desire polite = 来たいです
desire polite negative = 来たくないです
desire polite past = 来たかったです
desire polite past negative = 来たくなかったです
volitional = 来よう
polite volitional = 来ましょう
`),
  },
  行く: {
    group: 'iku',
    answers: table(`
dictionary = 行く
negative = 行かない
polite = 行きます
polite negative = 行きません
past = 行った
past negative = 行かなかった
polite past = 行きました
polite past negative = 行きませんでした
te-form = 行って
te-form negative = 行かなくて, 行かないで
conditional = 行ったら
conditional negative = 行かなかったら
provisional = 行けば
provisional negative = 行かなければ
potential = 行ける
potential negative = 行けない
polite potential = 行けます
polite potential negative = 行けません
passive = 行かれる
passive negative = 行かれない
passive past = 行かれた
passive past negative = 行かれなかった
passive te-form = 行かれて
polite passive = 行かれます
polite passive negative = 行かれません
polite passive past = 行かれました
polite passive past negative = 行かれませんでした
causative = 行かせる
causative negative = 行かせない
causative past = 行かせた
causative past negative = 行かせなかった
causative passive = 行かせられる, 行かされる
causative passive negative = 行かせられない, 行かされない
causative passive past = 行かせられた, 行かされた
causative passive past negative = 行かせられなかった, 行かされなかった
imperative = 行け
imperative negative = 行くな
progressive = 行っている
progressive negative = 行っていない
polite progressive = 行っています
polite progressive negative = 行っていません
progressive past = 行っていた
progressive past negative = 行っていなかった
polite progressive past = 行っていました
polite progressive past negative = 行っていませんでした
desire = 行きたい
desire negative = 行きたくない
desire past = 行きたかった
desire past negative = 行きたくなかった
desire te-form = 行きたくて
desire te-form negative = 行きたくなくて
desire polite = 行きたいです
desire polite negative = 行きたくないです
desire polite past = 行きたかったです
desire polite past negative = 行きたくなかったです
volitional = 行こう
polite volitional = 行きましょう
`),
  },
  ある: {
    group: 'aru',
    answers: table(`
dictionary = ある
negative = ない
polite = あります
polite negative = ありません
past = あった
past negative = なかった
polite past = ありました
polite past negative = ありませんでした
te-form = あって
te-form negative = なくて, ないで
conditional = あったら
conditional negative = なかったら
provisional = あれば
provisional negative = なければ
imperative = あれ
imperative negative = あるな
volitional = あろう
polite volitional = ありましょう
`),
  },
  いる: {
    group: 'iru',
    answers: table(`
dictionary = いる
negative = いない
polite = います
polite negative = いません
past = いた
past negative = いなかった
polite past = いました
polite past negative = いませんでした
te-form = いて
te-form negative = いなくて, いないで
conditional = いたら
conditional negative = いなかったら
provisional = いれば
provisional negative = いなければ
potential = いられる
potential negative = いられない
polite potential = いられます
polite potential negative = いられません
imperative = いろ, いよ
imperative negative = いるな
passive = いられる
passive negative = いられない
passive past = いられた
passive past negative = いられなかった
passive te-form = いられて
polite passive = いられます
polite passive negative = いられません
polite passive past = いられました
polite passive past negative = いられませんでした
causative = いさせる
causative negative = いさせない
causative past = いさせた
causative past negative = いさせなかった
causative passive = いさせられる
causative passive negative = いさせられない
causative passive past = いさせられた
causative passive past negative = いさせられなかった
volitional = いよう
polite volitional = いましょう
`),
  },
  高い: {
    group: 'i-adjective',
    answers: table(`
dictionary = 高い
negative = 高くない
polite = 高いです
polite negative = 高くないです, 高くありません
past = 高かった
past negative = 高くなかった
polite past = 高かったです
polite past negative = 高くなかったです, 高くありませんでした
provisional = 高ければ
provisional negative = 高くなければ
`),
  },
  いい: {
    group: 'ii',
    answers: table(`
dictionary = いい
negative = 良くない
polite = いいです
polite negative = 良くないです, 良くありません
past = 良かった
past negative = 良くなかった
polite past = 良かったです
polite past negative = 良くなかったです, 良くありませんでした
provisional = 良ければ
provisional negative = 良くなければ
`),
  },
  静かだ: {
    group: 'na-adjective',
    answers: table(`
dictionary = 静かだ
negative = 静かではない, 静かじゃない
polite = 静かです
polite negative = 静かではないです, 静かじゃないです, 静かではありません, 静かじゃありません
past = 静かだった
past negative = 静かではなかった, 静かじゃなかった
polite past = 静かでした
polite past negative = 静かではなかったです, 静かじゃなかったです, 静かではありませんでした, 静かじゃありませんでした
provisional = 静かなら, 静かならば, 静かであれば
provisional negative = 静かでなければ, 静かじゃなければ
`),
  },
  学生だ: {
    group: 'copula',
    answers: table(`
dictionary = 学生だ
negative = 学生ではない, 学生じゃない
polite = 学生です
polite negative = 学生ではないです, 学生じゃないです, 学生ではありません, 学生じゃありません
past = 学生だった
past negative = 学生ではなかった, 学生じゃなかった
polite past = 学生でした
polite past negative = 学生ではなかったです, 学生じゃなかったです, 学生ではありませんでした, 学生じゃありませんでした
te-form = 学生で
te-form negative = 学生ではなくて, 学生じゃなくて
conditional = 学生だったら, 学生なら
conditional negative = 学生ではなかったら, 学生じゃなかったら
provisional = 学生であれば
provisional negative = 学生でなければ, 学生ではなければ, 学生じゃなければ
`),
  },
  信ずる: {
    group: 'zuru',
    answers: table(`
dictionary = 信ずる
negative = 信じない
polite = 信じます
polite negative = 信じません
past = 信じた
past negative = 信じなかった
polite past = 信じました
polite past negative = 信じませんでした
te-form = 信じて
te-form negative = 信じなくて, 信じないで
conditional = 信じたら
conditional negative = 信じなかったら
provisional = 信じれば
provisional negative = 信じなければ
potential = 信じられる, 信じれる
potential negative = 信じられない
polite potential = 信じられます
polite potential negative = 信じられません
passive = 信じられる
passive negative = 信じられない
passive past = 信じられた
passive past negative = 信じられなかった
passive te-form = 信じられて
polite passive = 信じられます
polite passive negative = 信じられません
polite passive past = 信じられました
polite passive past negative = 信じられませんでした
causative = 信じさせる
causative negative = 信じさせない
causative past = 信じさせた
causative past negative = 信じさせなかった
causative passive = 信じさせられる
causative passive negative = 信じさせられない
causative passive past = 信じさせられた
causative passive past negative = 信じさせられなかった
imperative = 信じろ
imperative negative = 信じるな
progressive = 信じている
progressive negative = 信じていない
polite progressive = 信じています
polite progressive negative = 信じていません
progressive past = 信じていた
progressive past negative = 信じていなかった
polite progressive past = 信じていました
polite progressive past negative = 信じていませんでした
desire = 信じたい
desire negative = 信じたくない
desire past = 信じたかった
desire past negative = 信じたくなかった
desire te-form = 信じたくて
desire te-form negative = 信じたくなくて
desire polite = 信じたいです
desire polite negative = 信じたくないです
desire polite past = 信じたかったです
desire polite past negative = 信じたくなかったです
volitional = 信じよう
polite volitional = 信じましょう
`),
  },
  いらっしゃる: {
    group: 'honorific',
    answers: table(`
dictionary = いらっしゃる
negative = いらっしゃらない
polite = いらっしゃいます
polite negative = いらっしゃいません
past = いらっしゃった
past negative = いらっしゃらなかった
polite past = いらっしゃいました
polite past negative = いらっしゃいませんでした
te-form = いらっしゃって
te-form negative = いらっしゃらなくて, いらっしゃらないで
conditional = いらっしゃったら
conditional negative = いらっしゃらなかったら
provisional = いらっしゃれば
provisional negative = いらっしゃらなければ
potential = いらっしゃれる
potential negative = いらっしゃれない
polite potential = いらっしゃれます
polite potential negative = いらっしゃれません
passive = いらっしゃられる
passive negative = いらっしゃられない
passive past = いらっしゃられた
passive past negative = いらっしゃられなかった
passive te-form = いらっしゃられて
polite passive = いらっしゃられます
polite passive negative = いらっしゃられません
polite passive past = いらっしゃられました
polite passive past negative = いらっしゃられませんでした
causative = いらっしゃらせる
causative negative = いらっしゃらせない
causative past = いらっしゃらせた
causative past negative = いらっしゃらせなかった
causative passive = いらっしゃらせられる, いらっしゃらされる
causative passive negative = いらっしゃらせられない, いらっしゃらされない
causative passive past = いらっしゃらせられた, いらっしゃらされた
causative passive past negative = いらっしゃらせられなかった, いらっしゃらされなかった
imperative = いらっしゃい
imperative negative = いらっしゃるな
progressive = いらっしゃっている
progressive negative = いらっしゃっていない
polite progressive = いらっしゃっています
polite progressive negative = いらっしゃっていません
progressive past = いらっしゃっていた
progressive past negative = いらっしゃっていなかった
polite progressive past = いらっしゃっていました
polite progressive past negative = いらっしゃっていませんでした
desire = いらっしゃりたい
desire negative = いらっしゃりたくない
desire past = いらっしゃりたかった
desire past negative = いらっしゃりたくなかった
desire te-form = いらっしゃりたくて
desire te-form negative = いらっしゃりたくなくて
desire polite = いらっしゃりたいです
desire polite negative = いらっしゃりたくないです
desire polite past = いらっしゃりたかったです
desire polite past negative = いらっしゃりたくなかったです
volitional = いらっしゃろう
polite volitional = いらっしゃいましょう
`),
  },
  問う: {
    group: 'tou',
    answers: table(`
dictionary = 問う
negative = 問わない
polite = 問います
polite negative = 問いません
past = 問うた
past negative = 問わなかった
polite past = 問いました
polite past negative = 問いませんでした
te-form = 問うて
te-form negative = 問わなくて, 問わないで
conditional = 問うたら
conditional negative = 問わなかったら
provisional = 問えば
provisional negative = 問わなければ
potential = 問える
potential negative = 問えない
polite potential = 問えます
polite potential negative = 問えません
passive = 問われる
passive negative = 問われない
passive past = 問われた
passive past negative = 問われなかった
passive te-form = 問われて
polite passive = 問われます
polite passive negative = 問われません
polite passive past = 問われました
polite passive past negative = 問われませんでした
causative = 問わせる
causative negative = 問わせない
causative past = 問わせた
causative past negative = 問わせなかった
causative passive = 問わせられる, 問わされる
causative passive negative = 問わせられない, 問わされない
causative passive past = 問わせられた, 問わされた
causative passive past negative = 問わせられなかった, 問わされなかった
imperative = 問え
imperative negative = 問うな
progressive = 問うている
progressive negative = 問うていない
polite progressive = 問うています
polite progressive negative = 問うていません
progressive past = 問うていた
progressive past negative = 問うていなかった
polite progressive past = 問うていました
polite progressive past negative = 問うていませんでした
desire = 問いたい
desire negative = 問いたくない
desire past = 問いたかった
desire past negative = 問いたくなかった
desire te-form = 問いたくて
desire te-form negative = 問いたくなくて
desire polite = 問いたいです
desire polite negative = 問いたくないです
desire polite past = 問いたかったです
desire polite past negative = 問いたくなかったです
volitional = 問おう
polite volitional = 問いましょう
`),
  },
}

/** 来る changes its kanji reading by Form (こ/き/く), so its kana answers get their own rows. */
const KURU_KANA = table(`
dictionary = くる
negative = こない
polite = きます
past = きた
te-form = きて
conditional = きたら
provisional = くれば
potential = こられる
imperative = こい
imperative negative = くるな
causative = こさせる
causative passive = こさせられる
desire past = きたかった
volitional = こよう
polite volitional = きましょう
`)

/** Each godan ending in the Forms whose sound changes differ by ending. */
const GODAN_ENDINGS = table(`
帰る = 帰った, 帰って, 帰ったら, 帰らなければ, 帰らされる
待つ = 待った, 待って, 待ったら, 待たなければ, 待たされる
買う = 買った, 買って, 買ったら, 買わなければ, 買わされる
書く = 書いた, 書いて, 書いたら, 書かなければ, 書かされる
泳ぐ = 泳いだ, 泳いで, 泳いだら, 泳がなければ, 泳がされる
話す = 話した, 話して, 話したら, 話さなければ, -
死ぬ = 死んだ, 死んで, 死んだら, 死ななければ, 死なされる
遊ぶ = 遊んだ, 遊んで, 遊んだら, 遊ばなければ, 遊ばされる
読む = 読んだ, 読んで, 読んだら, 読まなければ, 読まされる
`)
const ENDING_FORMS = ['past', 'te-form', 'conditional', 'provisional negative', 'causative passive']

describe('Golden Table', () => {
  it('has one representative Word for every Verb Group in the rules', () => {
    const covered = Object.values(GOLDEN).map((row) => row.group)
    expect(sorted(covered)).toEqual(sorted(Object.keys(rules)))
  })

  for (const [key, { group, answers }] of Object.entries(GOLDEN)) {
    describe(`${key} (${group})`, () => {
      const forms = formsOf(key)

      it('is in the expected Verb Group', () => {
        expect(words[key].group).toBe(group)
      })

      it('lists every Form that the Verb Group has, and no other', () => {
        expect(sorted(Object.keys(forms.kanji))).toEqual(sorted(Object.keys(answers)))
      })

      for (const [form, expected] of Object.entries(answers)) {
        it(`${form} = ${expected.join(', ')}`, () => {
          expect(sorted(forms.kanji[form] ?? [])).toEqual(sorted(expected))
        })
      }
    })
  }

  it('gives 来る the correct kana answer in each Form', () => {
    const forms = formsOf('来る')
    for (const [form, expected] of Object.entries(KURU_KANA)) {
      expect(forms.hiragana[form], form).toEqual(expected)
    }
  })

  it('never asks the copula a Form that does not apply to it', () => {
    const key = '学生だ'
    const conjugations = calculateAllConjugations({ [key]: words[key] }, rules)[key]
    const flags = Object.fromEntries([...FORM_OPTION_KEYS, ...GROUP_OPTION_KEYS, 'trick'].map((k) => [k, true]))
    const options = { ...DEFAULT_OPTIONS, flags }
    const asked = calculateTransformations(calculateAllConjugations(words, rules))
      .filter((t) => validQuestion(words[key], formsOf(key), conjugations, t, options))
      .flatMap((t) => t.tags)
    expect(asked).toContain('te-form')
    for (const form of ['potential', 'passive', 'causative', 'imperative', 'progressive', 'desire', 'volitional']) {
      expect(asked, form).not.toContain(form)
    }
  })

  for (const [key, expected] of Object.entries(GODAN_ENDINGS)) {
    it(`godan ending of ${key}: ${expected.join(', ')}`, () => {
      const forms = formsOf(key)
      ENDING_FORMS.forEach((form, i) => {
        // 話す has only the long causative-passive (話させられる), so its short form must not exist.
        if (expected[i] === '-') expect(forms.kanji[form]).toEqual([key.replace(/す$/, 'させられる')])
        else expect(forms.kanji[form], form).toContain(expected[i])
      })
    })
  }
})

describe('Verb Group data', () => {
  it('gives every Word a Verb Group that has rules and a filter checkbox (else the Word never appears)', () => {
    const groups = new Set(Object.values(words).map((word) => word.group))
    for (const group of groups) {
      expect(Object.keys(rules), group).toContain(group)
      expect(GROUP_OPTION_KEYS as readonly string[], group).toContain(group)
    }
  })

  it('gives no Word a noun meaning with "to" in front (e.g. "to development"), only real verbs', () => {
    const REAL_VERBS = ['comment', 'lament', 'pity', 'partition', 'sanction', 'question', 'supplement', 'experiment', 'implement', 'function']
    const nounLike = Object.values(words)
      .map((word) => word.meaning)
      .filter((meaning) => /^to \w+(ion|ment|ness|ity)\b/.test(meaning) && !REAL_VERBS.includes(meaning.split(' ')[1]))
    expect(nounLike).toEqual([])
  })

  it('never puts brackets or kanji into a kana answer, for any Word', () => {
    const allConj = calculateAllConjugations(words, rules)
    const allReading = calculateAllReadingConjugations(words, rules)
    const bad: string[] = []
    for (const key of Object.keys(words)) {
      const forms = getVerbForms(allConj[key], allReading[key])
      for (const [form, answers] of Object.entries(forms.hiragana)) {
        for (const answer of answers) if (/[[\]\p{Script=Han}]/u.test(answer)) bad.push(`${key} ${form}: ${answer}`)
      }
    }
    expect(bad.slice(0, 10)).toEqual([])
  })

  it('removes the duplicate 行く Word and puts 行く in the iku Verb Group', () => {
    expect(words['行っていらっしゃい']).toBeUndefined()
    expect(words['行く'].group).toBe('iku')
  })
})
