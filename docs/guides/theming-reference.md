---
title: "Theming / 見た目の設定"
section: how-to
order: 32
description: "The board's CSS variables and their values. / 盤面の CSS 変数と値です。"
---

## Theming / 見た目の設定

Every colour of the board is a CSS variable on `.kt-root`. Set them in your
stylesheet, on the game's element or any ancestor, or pass them as `theme`, which
sets them on the game itself.

盤面の色はすべて `.kt-root` の CSS 変数です。スタイルシートでゲームの要素かその祖先に指定するか、`theme` に渡してゲーム自体に設定します。

| Variable / 変数 | What it sets / 設定する所 | Value / 値 |
| --- | --- | --- |
| `--kt-board` | The board behind the guesses and the keys<br>推測とキーの後ろの盤 | `#2f5d4a` |
| `--kt-ink` | Text on the board<br>盤の上の文字 | `#f3efe4` |
| `--kt-cell` | A cell, and a key<br>マスとキー | `#fbf8ee` |
| `--kt-cell-ink` | The letter on a cell or a key<br>マスやキーの文字 | `#1b1b1b` |
| `--kt-hit` | A letter in its place<br>正しい位置の文字 | `#2f7a4f` |
| `--kt-near` | A letter elsewhere in the word<br>単語の別の位置にある文字 | `#d9822b` |
| `--kt-kin` | A kana of the same row of the kana table<br>五十音の同じ行のかな | `#d9b83b` |
| `--kt-miss` | A letter not in the word<br>単語にない文字 | `#5a5f5a` |
| `--kt-typed` | The edge of a cell being typed in<br>入力中のマスの縁 | `#e0b43b` |
| `--kt-radius` | The board's corners<br>盤の角 | `14px` |
| `--kt-cell-size` | The side a cell grows to<br>マスの最大の辺の長さ | `60px` |

The board looks the same in light and in dark: it carries its own background.
To sit on a page's own background, set `--kt-board` to `transparent` and `--kt-ink`
to the page's text colour:

盤面は明暗どちらでも同じ見た目で、自分の背景を持ちます。ページの背景に合わせるには、`--kt-board` を `transparent`、`--kt-ink` をページの文字色にします。

```js no-check
mountKotoba(element, { theme: { "--kt-board": "transparent", "--kt-ink": "#222", "--kt-hit": "#1a7f37" } });
```
