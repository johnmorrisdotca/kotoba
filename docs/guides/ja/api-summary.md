---
title: "API の概要"
section: explanation
order: 32
description: "各エントリーポイントと、最初に覚える呼び出しです。"
---

## エントリーポイント

[ドキュメント](https://johnmorrisdotca.github.io/kotoba/docs/)には2言語のガイド、ローカル検索、確認済みの例があります。[API の索引](https://johnmorrisdotca.github.io/kotoba/api.html)には各エクスポートへのリンクがあります。

[API リファレンス](https://johnmorrisdotca.github.io/kotoba/api.html)（リポジトリの [`docs/api.md`](https://github.com/johnmorrisdotca/kotoba/blob/main/docs/api.md) にもあります）には、各単語リストを含む全エントリーの全エクスポートが、シグネチャと説明コメント付きで載ります。`pnpm docs:api` がソースから作り、コードより古くなるとテストが失敗します。

| エントリーポイント | 内容 |
| --- | --- |
| `@johnmorrisdotca/kotoba` | ルール：判定、得点、キーボードの行、かなの判定、ローマ字、1回のゲーム（`game`）、今日の単語、言葉、リストの読み取り。`VERSION` |
| `@johnmorrisdotca/kotoba/play` | `mountKotoba`, `KOTOBA_PLAY_CSS`, `KOTOBA_PLAY_VARIABLES` |
| `@johnmorrisdotca/kotoba/element` | `KotobaGame`、`defineGame`、ホストの指定と対応するキー |
| `@johnmorrisdotca/kotoba/element/define` | 初期のタグを登録し、要素のエントリーを再エクスポートします |
| `@johnmorrisdotca/kotoba/load` | `loadWordList`, `WORD_LIST_NAMES`, `WORD_LIST_SIZES` |
| `@johnmorrisdotca/kotoba/cli` | `runCli`, `cliLanguage` |
| 単語リスト | [単語リスト](word-list-reference.md)をご覧ください |

### 最初に覚える呼び出し

| 呼び出し | 内容 |
| --- | --- |
| `markGuess(guess, hidden)` | 推測の判定：`hit`、`near`、`miss`。単語に含まれる回数だけ文字を数えます |
| `readWordLists(data, size)`, `loadWordList(language, size)` | リストを1つ、エントリーのデータから読むか、名前で読み込みます |
| `startWordGame(language, size, hidden)` と `typeWordGame`、`submitWordGame`、`eraseWordGame` | 普通のデータの1回のゲームと、その操作 |
| `dailyWord(answers, day, { salt })` | 全員に同じ、その日の単語 |
| `wordScore`, `kanaScore` | 終わった回の点 |
| `playShiritori(played, reading, rules)`, `shiritoriChoices(pool, played, rules)` | しりとり：単語を判定し、次に使える単語を挙げます |
| `readIdioms(JA_IDIOMS)`, `searchIdioms(idioms, text)` | 日本語の慣用句を普通の行にし、検索します |
| `readSayings(JA_PROVERBS)`, `searchSayings(sayings, text)` | ことわざや四字熟語を普通の行にし、検索します |
| `mountKotoba(element, options)` | ページの盤面 |
| `runCli(args)` | コマンドラインを関数として使います |
