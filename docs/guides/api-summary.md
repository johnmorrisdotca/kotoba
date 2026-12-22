---
title: "API summary / API の概要"
section: explanation
order: 32
description: "Each entry point and the calls to learn first. / 各エントリーポイントと、最初に覚える呼び出しです。"
---

## Entry points / エントリーポイント

The [documentation](https://johnmorrisdotca.github.io/kotoba/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/kotoba/api.html) keeps the export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/kotoba/docs/)には2言語のガイド、ローカル検索、確認済みの例があります。[API の索引](https://johnmorrisdotca.github.io/kotoba/api.html)には各エクスポートへのリンクがあります。

The [API reference](https://johnmorrisdotca.github.io/kotoba/api.html) (also kept in the repository as [`docs/api.md`](https://github.com/johnmorrisdotca/kotoba/blob/main/docs/api.md)) lists every export of every entry point, each word list included, with its signature and its doc comment. It is made from the source by `pnpm docs:api`, and a test fails when it falls behind the code.

[API リファレンス](https://johnmorrisdotca.github.io/kotoba/api.html)（リポジトリの [`docs/api.md`](https://github.com/johnmorrisdotca/kotoba/blob/main/docs/api.md) にもあります）には、各単語リストを含む全エントリーの全エクスポートが、シグネチャと説明コメント付きで載ります。`pnpm docs:api` がソースから作り、コードより古くなるとテストが失敗します。

| Entry point / エントリーポイント | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/kotoba` | The rules: marking, scoring, keyboard rows, kana marks, romaji, the round (`game`), the word of the day, the words, and readers for the lists. `VERSION`<br>ルール：判定、得点、キーボードの行、かなの判定、ローマ字、1回のゲーム（`game`）、今日の単語、言葉、リストの読み取り。`VERSION` |
| `@johnmorrisdotca/kotoba/play` | `mountKotoba`, `KOTOBA_PLAY_CSS`, `KOTOBA_PLAY_VARIABLES` |
| `@johnmorrisdotca/kotoba/element` | `KotobaGame`, `defineGame`, host options and coverage keys<br>`KotobaGame`、`defineGame`、ホストの指定と対応するキー |
| `@johnmorrisdotca/kotoba/element/define` | Registers the default tag; reexports the element entry<br>既定のタグを登録し、要素のエントリーを再エクスポートします |
| `@johnmorrisdotca/kotoba/load` | `loadWordList`, `WORD_LIST_NAMES`, `WORD_LIST_SIZES` |
| `@johnmorrisdotca/kotoba/cli` | `runCli`, `cliLanguage` |
| The lists<br>単語リスト | see [The lists](word-list-reference.md)<br>[単語リスト](word-list-reference.md)をご覧ください |

### The calls to learn first / 最初に覚える呼び出し

| Call / 呼び出し | What it does / 内容 |
| --- | --- |
| `markGuess(guess, hidden)` | The marks of a guess: `hit`, `near` or `miss`, a letter counted as often as the word holds it<br>推測の判定：`hit`、`near`、`miss`。単語に含まれる回数だけ文字を数えます |
| `readWordLists(data, size)`, `loadWordList(language, size)` | One list, read from an entry point's data or loaded by its name<br>リストを1つ、エントリーのデータから読むか、名前で読み込みます |
| `startWordGame(language, size, hidden)` and `typeWordGame`, `submitWordGame`, `eraseWordGame`<br>`startWordGame(language, size, hidden)` と `typeWordGame`、`submitWordGame`、`eraseWordGame` | A round of a game as plain data, and the moves on it<br>普通のデータの1回のゲームと、その操作 |
| `dailyWord(answers, day, { salt })` | The word of a day, the same for everybody<br>全員に同じ、その日の単語 |
| `wordScore`, `kanaScore` | Points for a finished round<br>終わった回の点 |
| `playShiritori(played, reading, rules)`, `shiritoriChoices(pool, played, rules)` | A word chain: judge a word, and list what may follow<br>しりとり：単語を判定し、次に使える単語を挙げます |
| `readIdioms(JA_IDIOMS)`, `searchIdioms(idioms, text)` | The Japanese idioms as plain rows, and a search over them<br>日本語の慣用句を普通の行にし、検索します |
| `readSayings(JA_PROVERBS)`, `searchSayings(sayings, text)` | The proverbs or four-character compounds as plain rows, and a search over them<br>ことわざや四字熟語を普通の行にし、検索します |
| `mountKotoba(element, options)` | The board, on a page<br>ページの盤面 |
| `runCli(args)` | The command line as a function<br>コマンドラインを関数として使います |
