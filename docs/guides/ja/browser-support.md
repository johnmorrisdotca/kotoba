---
title: "対応ブラウザーと実行環境"
section: explanation
order: 36
description: "単語リスト、ルール、盤面が動く環境です。"
---

## 動く環境

単語リスト、判定、回のルール、今日の単語、コマンドラインは、ES2022 と、リスト用の動的 `import()` を使います。盤面には DOM が必要で、Chromium と、Safari のエンジンである WebKit で、タッチのあるスマートフォン幅とパソコンで確認しています。パッケージは Node 22 以降を指定し（`engines`）、CI は Node 22 と24で、パックしたパッケージとコマンドラインは Linux、macOS、Windows でも確認します。UTC 以外のタイムゾーンの日付には `Intl.DateTimeFormat` を使います。
