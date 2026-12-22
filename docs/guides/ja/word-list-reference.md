---
title: "単語リスト"
section: explanation
order: 30
description: "すべてのリストと語数、種類や話題での検索です。"
---

## 単語リスト

言語ごとにエントリーポイントがあり、ページは遊ぶ言語だけを取得します。英語、フランス語、ドイツ語は4、5、6文字をまとめ、日本語は3、4、5かなが別のファイルです。どれも、やさしい答えは答えの中に、答えは推測できる単語の中にあります。

| エントリーポイント | エクスポート | 内容 |
| --- | --- | --- |
| `@johnmorrisdotca/kotoba/words-en` | `EN_WORDS` | 長さ別の英語：やさしい答え、答え、推測できるすべての単語 |
| `@johnmorrisdotca/kotoba/words-fr` | `FR_WORDS` | フランス語。同じ形です |
| `@johnmorrisdotca/kotoba/words-de` | `DE_WORDS` | ドイツ語。同じ形で、Ä、Ö、Ü を含みます |
| `@johnmorrisdotca/kotoba/pop-answers` | `POP_ANSWERS`, `POP_CATEGORIES` | ポップカルチャーの答え。それぞれにヒントの分類が付きます |
| `@johnmorrisdotca/kotoba/pop-guesses` | `POP_GUESSES` | ポップのリスト用の、3文字と7文字の辞書の推測語 |
| `@johnmorrisdotca/kotoba/kana-3`, `/kana-4`, `/kana-5` | `JA_WORDS_3`, `JA_WORDS_4`, `JA_WORDS_5` | 3、4、5かなの日本語の単語を圧縮して収録。`unpack` で読みます |
| `@johnmorrisdotca/kotoba/idioms-ja` | `JA_IDIOMS` | 日本語の慣用句2,011件：表記、読み、英語の意味と、収録の根拠。`readIdioms` で読みます |
| `@johnmorrisdotca/kotoba/shiritori-ja` | `JA_SHIRITORI` | しりとり用の日常の日本語の名詞6,390語。読みごとに1語で、よく使う順です。`readShiritoriWords` で読みます |
| `@johnmorrisdotca/kotoba/meanings-en` | `englishMeaning`, `readMeanings` | Open English WordNet による、英単語の意味の短い1行。`englishMeaning(word, words)` は単語の長さのファイルを取得します |
| `@johnmorrisdotca/kotoba/meanings-en-4`, `/meanings-en-5`, `/meanings-en-6` | `EN_MEANINGS_4`, `EN_MEANINGS_5`, `EN_MEANINGS_6` | 2,617語、5,369語、8,854語と、それぞれの短い定義。`readMeanings` で読みます |
| `@johnmorrisdotca/kotoba/proverbs-ja`, `/yojijukugo-ja` | `JA_PROVERBS`, `JA_YOJIJUKUGO` | ことわざ931件と四字熟語1,837件。読みと英語の意味付きで、`readSayings` で読みます |
| `@johnmorrisdotca/kotoba/children-filter` | `checkText`, `isClean` | 子どもが入力する名前の確認（[ガイド](children-filter.md)） |

`readWordLists(data, size)` はアルファベットのリストの1つの長さを、`unpack(packed, size)` はかなのリストを読み、`loadWordList(language, size)`（`/load`）はどちらも名前で読みます。各リストの語数は `kotoba lists` の表示のとおりです（テストでリストと照合しています）。

| 言語 | 長さ | やさしい | 答え | 推測可 |
| --- | --- | --- | --- | --- |
| English | 4 | 788 | 1470 | 3179 |
| English | 5 | 883 | 2041 | 6435 |
| English | 6 | 1047 | 2978 | 10763 |
| Français | 4 | 306 | 612 | 1731 |
| Français | 5 | 658 | 1317 | 4489 |
| Français | 6 | 903 | 1808 | 8773 |
| Deutsch | 4 | 339 | 677 | 1976 |
| Deutsch | 5 | 569 | 1138 | 5032 |
| Deutsch | 6 | 850 | 1701 | 10608 |
| かな | 3 | 900 | 2000 | 16340 |
| かな | 4 | 900 | 2000 | 38756 |
| かな | 5 | 900 | 2000 | 35258 |

### 種類や話題で探す

`TAGS` gives the names and search words in English, Japanese, French and
German. `searchIdioms` and `searchSayings` match these as well as the written
form, reading and English gloss. Try `四字熟語` on the compounds or
`perseverance sayings` on the proverbs.

`TAGS` には英語、日本語、フランス語、ドイツ語の名前と検索語があります。`searchIdioms` と `searchSayings` は、表記、読み、英語の意味に加えてこれらにも一致します。四字熟語で `四字熟語`、ことわざで `perseverance sayings` を試してください。

[しりとりと慣用句のガイド](shiritori-idioms.md)に例があります。

`readShiritoriWords`、`/meanings-en` の `readMeaningWords`、`readPopWords` の結果に `searchWords(rows, "food words")` を使えます。各関数は読み込んだリストを受け取ります。行には並べた `tags` があり、`animal` に対する `nature` のような上位のタグも含みます。`tag` の指定にタグ ID を渡すと、文字の検索に加えて、そのいずれかに一致するものを選びます。`catalogueFacets(rows).tags` は渡した行のタグを数えます。ゲームは引き続き独自の推測語と答えの一覧を使います。
