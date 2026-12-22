---
title: "Browser and runtime support / 対応ブラウザーと実行環境"
section: explanation
order: 36
description: "Where the lists, the rules and the board run. / 単語リスト、ルール、盤面が動く環境です。"
---

## Where it runs / 動く環境

The lists, marking, round rules, daily words and command line use ES2022
and dynamic `import()` for the lists. The board needs a
DOM and is tested in Chromium and in WebKit, Safari's engine, at phone size with
touch and on a desktop. The package declares Node 22 and later (`engines`), and CI
runs it on Node 22 and 24 and, for the packed package and the command line, on
Linux, macOS and Windows. A time zone other than UTC for a day uses
`Intl.DateTimeFormat`.

単語リスト、判定、回のルール、今日の単語、コマンドラインは、ES2022 と、リスト用の動的 `import()` を使います。盤面には DOM が必要で、Chromium と、Safari のエンジンである WebKit で、タッチのあるスマートフォン幅とパソコンで確認しています。パッケージは Node 22 以降を指定し（`engines`）、CI は Node 22 と24で、パックしたパッケージとコマンドラインは Linux、macOS、Windows でも確認します。UTC 以外のタイムゾーンの日付には `Intl.DateTimeFormat` を使います。
