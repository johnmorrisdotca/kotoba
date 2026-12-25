---
title: "Python"
section: how-to
order: 35
description: "Python で Kotoba を使う方法です。単語リスト、判定、得点計算、ローマ字入力、今日の単語は JavaScript版と同じで、依存パッケージはありません。"
---

## インストール

```sh
pip install kotoba-words   # Python 3.10 以降
```

インポートする名前は `kotoba_words` です。依存パッケージはありません。Linux、macOS、Windows のどれでも同じ wheel が使えます。kotoba という名前のほかのプロジェクトとは別のものです。

## 使い方

```text
import kotoba_words

words = kotoba_words.word_list("en", 5)
hidden = kotoba_words.daily_word(words.answers, "2026-10-01")
print(kotoba_words.mark_guess("crane", hidden))
print(kotoba_words.finish_romaji("shiritori"))
```

関数の名前はスネークケースです。返されるデータの各行は、変更できない（frozen の）dataclass です。単語リストは、最初に呼び出したときに読み込まれます。

## JavaScript版との違い

ウェブ版のゲーム、その要素、画面の文言、子ども向けの名前フィルターは JavaScript版だけにあります。`loadWordList` に当たるのは `word_list` です。`await` は不要で、存在しないリストを指定すると `ValueError` が発生します。`searchIdioms`、`searchSayings`、`searchWords` は、`search` 1つにまとめました。しりとりの関数は `kotoba_words.shiritori` にあります。型が違うと `TypeError`、存在しないタグやつづりを間違えたルールのような値には `ValueError` が発生します。JavaScript版はこのような値を無視します。

ほかのパッケージとの比較とデータのライセンスは [python/README.md](https://github.com/johnmorrisdotca/kotoba/tree/main/python#readme)（英語と日本語）をご覧ください。
