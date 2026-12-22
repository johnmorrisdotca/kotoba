---
title: "見た目の設定"
section: how-to
order: 32
description: "盤面の CSS 変数と値です。"
---

## 見た目の設定

盤面の色はすべて `.kt-root` の CSS 変数です。スタイルシートでゲームの要素かその祖先に指定するか、`theme` に渡してゲーム自体に設定します。

| 変数 | 設定する所 | 値 |
| --- | --- | --- |
| `--kt-board` | 推測とキーの後ろの盤 | `#2f5d4a` |
| `--kt-ink` | 盤の上の文字 | `#f3efe4` |
| `--kt-cell` | マスとキー | `#fbf8ee` |
| `--kt-cell-ink` | マスやキーの文字 | `#1b1b1b` |
| `--kt-hit` | 正しい位置の文字 | `#2f7a4f` |
| `--kt-near` | 単語の別の位置にある文字 | `#d9822b` |
| `--kt-kin` | 五十音の同じ行のかな | `#d9b83b` |
| `--kt-miss` | 単語にない文字 | `#5a5f5a` |
| `--kt-typed` | 入力中のマスの縁 | `#e0b43b` |
| `--kt-radius` | 盤の角 | `14px` |
| `--kt-cell-size` | マスの最大の辺の長さ | `60px` |

盤面は明暗どちらでも同じ見た目で、自分の背景を持ちます。ページの背景に合わせるには、`--kt-board` を `transparent`、`--kt-ink` をページの文字色にします。

```js no-check
mountKotoba(element, { theme: { "--kt-board": "transparent", "--kt-ink": "#222", "--kt-hit": "#1a7f37" } });
```
