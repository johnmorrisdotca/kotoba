---
title: "The board on a page / ページの盤面"
section: how-to
order: 30
description: "Options, marks, word meanings, the game's own words and the embed builder. / オプション、判定の印、単語の意味、ゲームの言葉、埋め込みビルダーです。"
---

## Play it on a page / ページで遊ぶ

`mountKotoba(element, options)` draws a board of guesses, the keyboard of the
language under it and the colour guide for the marks into one element, and plays by touch
or by the device's keyboard. It is the rules above with a face on them. Setting up
(which language, how long, easy words) is yours: call `play.newGame({ … })`.

`mountKotoba(element, options)` は推測の盤、その下の言語のキーボード、判定の色の説明を1つの要素に描き、タッチか端末のキーボードで遊びます。上のルールに画面を付けたものです。言語、長さ、やさしい単語などの設定は自分で選び、`play.newGame({ … })` を呼びます。

```ts no-check
const play = mountKotoba(element, { words: "ja", size: 4, locale: "ja", onFinish: (round) => save(round.score) });
await play.ready;        // the list is fetched, and the round dealt
play.game;               // the round, as plain data, or null while a list loads
await play.newGame({ words: "fr", size: 5, easy: true });
play.setLocale("en");    // the game's own words, at once
play.destroy();          // off the page, and the keyboard let go
```

| Option / オプション | What it is / 内容 | Unless said / 指定しない場合 |
| --- | --- | --- |
| `words` | the list: `en`, `fr`, `de` or `ja`<br>単語リスト：`en`、`fr`、`de`、`ja` | `en` |
| `size` | letters, or kana, in the word<br>単語の文字数やかなの数 | 5, or 4 for `ja` |
| `easy` | hide only one of the easy answers<br>やさしい答えだけを隠します | `false` |
| `rows` | how many guesses the round gives<br>推測の回数 | 6 |
| `seed` | the same seed picks the same word from the same list<br>同じシードは同じリストから同じ単語を選びます | one is drawn |
| `daily` | the word of the day: `true` for today in UTC, or a day `YYYY-MM-DD`<br>今日の単語：`true` は UTC の今日、または `YYYY-MM-DD` の日 |  |
| `hidden` | the word to find, whatever the lists say; it must have the round's length and be typeable on the board's keys, or it is refused<br>リストにかかわらず当てる単語。回の文字数と同じ長さで、盤面のキーで打てる単語にします。そうでないとエラーになります |  |
| `locale` | the language of the game's own words: `en`, `ja`, `fr` or `de`<br>ゲームの言葉の言語：`en`、`ja`、`fr`、`de` | `en` |
| `strings` | words of your own, over the locale's: any name of `KOTOBA_STRINGS`<br>言語の言葉を上書きする独自の言葉：`KOTOBA_STRINGS` のどの名前でも |  |
| `theme` | CSS variables set on the game<br>ゲームに設定する CSS 変数 |  |
| `keyboard` | take the device's keyboard as the keys on the screen<br>端末のキーボードを画面のキーとして使います | `true` |
| `keyboardTarget` | optional focused host for keyboard input; otherwise the document<br>キーボード入力を受ける、フォーカスする要素（任意）。なければ document |  |
| `onFinish` | called once when a round ends, with the round<br>回が終わると、その回を渡して一度呼びます |  |
| `onChange` | called after every change, and with null while a list loads<br>変化のたびに呼びます。リストの読み込み中は null です |  |
| `load` | where a list comes from<br>リストの読み込み元 | `loadWordList` |
| `now` | the time in milliseconds, for the clock a score reads<br>得点の時計に使うミリ秒の時刻 | `Date.now` |
| `meanings` | what a word means, from your own source: `(word, words) => Promise<string \| null>`<br>自分の情報源から単語の意味を返します：`(word, words) => Promise<string \| null>` | none, and nothing about meanings is drawn |

The board is plain elements with `kt-` classes and one `<style id="kotoba-play-style">`
it adds to the page, so its colours and size are CSS variables. A mark is never
told by colour alone: each carries a shape (● right place, ◐ elsewhere, ≈ the same
row of the kana table, ○ not in the word) and an arrow when a kana's size (↓) or
mark (↑) is wrong, and every place has an accessible label that says the same.
The keys never take the focus, so the device's keyboard still types and Enter
still sends.

盤面は `kt-` のクラスを持つ普通の要素と、ページに足す1つの `<style id="kotoba-play-style">` なので、色と大きさは CSS 変数です。判定は色だけでは伝えません。それぞれに形（● 正しい位置、◐ 別の位置、≈ 五十音の同じ行、○ 単語にない）があり、かなの大小（↓）や濁点（↑）が違うときは矢印が付きます。どの位置にも同じ内容の読み上げ用ラベルがあります。画面のキーはフォーカスを取らないので、端末のキーボードでそのまま打て、Enter で送れます。

### What a word means / 単語の意味

The lists say which words are words, and nothing more. A host that has a dictionary gives the game a `meanings` function (`mountKotoba(element, { words: "en", meanings: async (word, words) => … })`), and the game draws the line it returns in the status line when a guess is tapped, hovered or focused, and under the tiles once the round is over; a `null`, an empty line or a rejection draws nothing. `englishMeaning` from `@johnmorrisdotca/kotoba/meanings-en` is the English one, from Open English WordNet (CC BY 4.0, see [NOTICE.md](../../NOTICE.md), which a page showing them must carry), and `meanings: englishMeaning` is all it takes; French, German and kana answer `null`. The demo uses its own French and German tables and looks up kana in Jisho. [What a word means](../MEANINGS.md) describes the sources and when they load.

リストが示すのは、どれが単語かだけです。辞書を持つホストは、ゲームに `meanings` 関数を渡します（`mountKotoba(element, { words: "en", meanings: async (word, words) => … })`）。推測をタップ、ポインターを重ねる、フォーカスすると状況の行に、回の終了後はタイルの下に、返された1行を表示します。`null`、空の行、失敗の場合は何も表示しません。英語は `@johnmorrisdotca/kotoba/meanings-en` の `englishMeaning` で、Open English WordNet のものです（CC BY 4.0。表示するページは [NOTICE.md](../../NOTICE.md) の表示が必要です）。`meanings: englishMeaning` だけで使えます。フランス語、ドイツ語、かなは `null` を返します。デモはフランス語とドイツ語の独自の表を使い、かなは Jisho で調べます。出どころと読み込みの時点は[単語の意味](../MEANINGS.md)にあります。

## The words of a game / ゲームの言葉

The words a board and the command line say are English, Japanese, French and
German, all in `KOTOBA_STRINGS` under `en`, `ja`, `fr` and `de`: one table, so
they are kept side by side. `kotobaSay` fills in the braces (`{n}`, `{word}`), and `kotobaLanguage`
reads a tag such as `ja_JP.UTF-8`. Any other language is a table of your own with
the same names, passed as `strings`.

盤面とコマンドラインの言葉は英語、日本語、フランス語、ドイツ語で、`KOTOBA_STRINGS` の1つの表にまとめています。`kotobaSay` は波かっこ（`{n}`、`{word}`）を埋め、`kotobaLanguage` は `ja_JP.UTF-8` のようなタグを読みます。ほかの言語は、同じ名前の独自の表を `strings` に渡します。

## For developers / 開発者向け

### What a developer gets / 開発者にとっての利点

- The marking, the scores, the keyboard rows, kana marks and romaji input as
  plain functions, tested.
  <br>判定、得点、キーボードの行、かなの判定、ローマ字入力を、テスト済みの普通の関数として使えます。
- A round of a word game as plain data, so it can be kept in any framework's
  state, replayed from its guesses or played by a program.
  <br>単語ゲームの1回分が普通のデータなので、どのフレームワークの状態にも保てて、推測から再現でき、プログラムに遊ばせることもできます。
- A board with the keyboard of each language, the colour guide for the marks and
  accessible labels, themed by CSS variables.
  <br>各言語のキーボード、判定の色の説明、読み上げ用のラベルがある盤面で、CSS 変数で見た目を変えられます。
- Lists that are machine output from real dictionaries, each its own file.
  <br>単語リストは実際の辞書から機械的に作り、それぞれ別のファイルです。
- A word of the day with no state and no clock to keep.
  <br>状態も時計も持たない今日の単語です。

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

出力付きの使い方の例は[使用例](../../README.md#examples--使用例)にあります。

### Embed builder / 埋め込みビルダー

The demo's "Put it in your page" writes the code for the game you choose, with the game beside it. [Build a word game](https://johnmorrisdotca.github.io/kotoba/builder.html), preview it and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. Choices stay in the URL; the embed reads no browser storage. `<kotoba-game words="en" letters="5" daily="2026-10-09" size="medium">` plays the existing UTC daily word. `letters` selects word length; `size` always selects the display width (small 320px, medium 480px, large 640px). See [the embed guide](../embeds.md).

デモの「Put it in your page」は、選んだゲームのコードを書き、横にそのゲームを表示します。[単語ゲームを作り](https://johnmorrisdotca.github.io/kotoba/builder.html)、確認して、要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL のコードをコピーできます。選んだ内容は URL に残り、埋め込みはブラウザーの保存領域を読みません。`<kotoba-game words="en" letters="5" daily="2026-10-09" size="medium">` は、UTC の今日の単語を使います。`letters` は単語の長さ、`size` は常に表示の幅です（small 320px、medium 480px、large 640px）。[埋め込みガイド](../embeds.md)をご覧ください。
