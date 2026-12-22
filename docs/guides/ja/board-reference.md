---
title: "ページの盤面"
section: how-to
order: 30
description: "オプション、判定の印、単語の意味、ゲームの言葉、埋め込みビルダーです。"
---

## ページで遊ぶ

`mountKotoba(element, options)` は推測の盤、その下の言語のキーボード、判定の色の説明を1つの要素に描き、タッチか端末のキーボードで遊びます。上のルールに画面を付けたものです。言語、長さ、やさしい単語などの設定は自分で選び、`play.newGame({ … })` を呼びます。

```ts no-check
const play = mountKotoba(element, { words: "ja", size: 4, locale: "ja", onFinish: (round) => save(round.score) });
await play.ready;        // the list is fetched, and the round dealt
play.game;               // the round, as plain data, or null while a list loads
await play.newGame({ words: "fr", size: 5, easy: true });
play.setLocale("en");    // the game's own words, at once
play.destroy();          // off the page, and the keyboard let go
```

| オプション | 内容 | 指定しない場合 |
| --- | --- | --- |
| `words` | 単語リスト：`en`、`fr`、`de`、`ja` | `en` |
| `size` | 単語の文字数やかなの数 | 5, or 4 for `ja` |
| `easy` | やさしい答えだけを隠します | `false` |
| `rows` | 推測の回数 | 6 |
| `seed` | 同じシードは同じリストから同じ単語を選びます | one is drawn |
| `daily` | 今日の単語：`true` は UTC の今日、または `YYYY-MM-DD` の日 |  |
| `hidden` | リストにかかわらず当てる単語 |  |
| `locale` | ゲームの言葉の言語：`en` か `ja` | `en` |
| `strings` | 言語の言葉を上書きする独自の言葉：`KOTOBA_STRINGS` のどの名前でも |  |
| `theme` | ゲームに設定する CSS 変数 |  |
| `keyboard` | 端末のキーボードを画面のキーとして使います | `true` |
| `keyboardTarget` | キーボード入力を受ける、フォーカスする要素（任意）。なければ document |  |
| `onFinish` | 回が終わると、その回を渡して一度呼びます |  |
| `onChange` | 変化のたびに呼びます。リストの読み込み中は null です |  |
| `load` | リストの読み込み元 | `loadWordList` |
| `now` | 得点の時計に使うミリ秒の時刻 | `Date.now` |
| `meanings` | 自分の情報源から単語の意味を返します：`(word, words) => Promise<string \| null>` | none, and nothing about meanings is drawn |

盤面は `kt-` のクラスを持つ普通の要素と、ページに足す1つの `<style id="kotoba-play-style">` なので、色と大きさは CSS 変数です。判定は色だけでは伝えません。それぞれに形（● 正しい位置、◐ 別の位置、≈ 五十音の同じ行、○ 単語にない）があり、かなの大小（↓）や濁点（↑）が違うときは矢印が付きます。どの位置にも同じ内容の読み上げ用ラベルがあります。画面のキーはフォーカスを取らないので、端末のキーボードでそのまま打て、Enter で送れます。

### 単語の意味

リストが示すのは、どれが単語かだけです。辞書を持つホストは、ゲームに `meanings` 関数を渡します（`mountKotoba(element, { words: "en", meanings: async (word, words) => … })`）。推測をタップ、ポインターを重ねる、フォーカスすると状況の行に、回の終了後はタイルの下に、返された1行を表示します。`null`、空の行、失敗の場合は何も表示しません。英語は `@johnmorrisdotca/kotoba/meanings-en` の `englishMeaning` で、Open English WordNet のものです（CC BY 4.0。表示するページは [NOTICE.md](../../../NOTICE.md) の表示が必要です）。`meanings: englishMeaning` だけで使えます。フランス語、ドイツ語、かなは `null` を返します。デモはフランス語とドイツ語の独自の表を使い、かなは Jisho で調べます。出どころと読み込みの時点は[単語の意味](../../MEANINGS.md)にあります。

## ゲームの言葉

盤面とコマンドラインの言葉は英語と日本語で、`KOTOBA_STRINGS.en` と `KOTOBA_STRINGS.ja` の1つの表にまとめて並べています。`kotobaSay` は波かっこ（`{n}`、`{word}`）を埋め、`kotobaLanguage` は `ja_JP.UTF-8` のようなタグを読みます。ほかの言語は、同じ名前の独自の表を `strings` に渡します。

## 開発者向け

### 開発者にとっての利点

- 判定、得点、キーボードの行、かなの判定、ローマ字入力を、テスト済みの普通の関数として使えます。
- 単語ゲームの1回分が普通のデータなので、どのフレームワークの状態にも保てて、推測から再現でき、プログラムに遊ばせることもできます。
- 各言語のキーボード、判定の色の説明、読み上げ用のラベルがある盤面で、CSS 変数で見た目を変えられます。
- 単語リストは実際の辞書から機械的に作り、それぞれ別のファイルです。
- 状態も時計も持たない今日の単語です。

The cookbook, with the output of each example, is under [Examples](../../../README.md#examples--使用例).

出力付きの使い方の例は[使用例](../../../README.md#examples--使用例)にあります。

### 埋め込みビルダー

デモの「Put it in your page」は、選んだゲームのコードを書き、横にそのゲームを表示します。[単語ゲームを作り](https://johnmorrisdotca.github.io/kotoba/builder.html)、確認して、要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL のコードをコピーできます。選んだ内容は URL に残り、埋め込みはブラウザーの保存領域を読みません。`<kotoba-game words="en" letters="5" daily="2026-10-09" size="medium">` は、UTC の今日の単語を使います。`letters` は単語の長さ、`size` は常に表示の幅です（small 320px、medium 480px、large 640px）。[埋め込みガイド](../../embeds.md)をご覧ください。
