---
title: "Word lists / 単語リスト"
section: explanation
order: 30
description: "Every list, how many words it holds, and search by kind or topic. / すべてのリストと語数、種類や話題での検索です。"
---

## The lists / 単語リスト

Each language has its own entry point, so a page fetches only the language it
plays. English, French and German each bundle four, five and six letters.
Japanese uses separate files for three, four and five kana. In
each, the easy answers are inside the answers, which are inside every word that
may be guessed.

言語ごとにエントリーポイントがあり、ページは遊ぶ言語だけを取得します。英語、フランス語、ドイツ語は4、5、6文字をまとめ、日本語は3、4、5かなが別のファイルです。どれも、やさしい答えは答えの中に、答えは推測できる単語の中にあります。

| Entry point / エントリーポイント | Export / エクスポート | What it holds / 内容 |
| --- | --- | --- |
| `@johnmorrisdotca/kotoba/words-en` | `EN_WORDS` | English, by length: easy answers, answers, and every word that may be guessed<br>長さ別の英語：やさしい答え、答え、推測できるすべての単語 |
| `@johnmorrisdotca/kotoba/words-fr` | `FR_WORDS` | French, the same shape<br>フランス語。同じ形です |
| `@johnmorrisdotca/kotoba/words-de` | `DE_WORDS` | German, the same shape, with Ä, Ö and Ü<br>ドイツ語。同じ形で、Ä、Ö、Ü を含みます |
| `@johnmorrisdotca/kotoba/pop-answers` | `POP_ANSWERS`, `POP_CATEGORIES` | Pop-culture answers, each with its category as a clue<br>ポップカルチャーの答え。それぞれにヒントの分類が付きます |
| `@johnmorrisdotca/kotoba/pop-guesses` | `POP_GUESSES` | Dictionary guesses at three and seven letters for the pop list<br>ポップのリスト用の、3文字と7文字の辞書の推測語 |
| `@johnmorrisdotca/kotoba/kana-3`, `/kana-4`, `/kana-5` | `JA_WORDS_3`, `JA_WORDS_4`, `JA_WORDS_5` | Japanese words of three, four and five kana, packed; read with `unpack`<br>3、4、5かなの日本語の単語を圧縮して収録。`unpack` で読みます |
| `@johnmorrisdotca/kotoba/idioms-ja` | `JA_IDIOMS` | 2,011 Japanese set phrases: written form, reading, English meanings, and whose judgement put each there; read with `readIdioms`<br>日本語の慣用句2,011件：表記、読み、英語の意味と、収録の根拠。`readIdioms` で読みます |
| `@johnmorrisdotca/kotoba/shiritori-ja` | `JA_SHIRITORI` | 6,390 everyday Japanese nouns, one a reading, commonest first, for a word chain; read with `readShiritoriWords`<br>しりとり用の日常の日本語の名詞6,390語。読みごとに1語で、よく使う順です。`readShiritoriWords` で読みます |
| `@johnmorrisdotca/kotoba/meanings-en` | `englishMeaning`, `readMeanings` | What an English word means, one short line, from Open English WordNet: `englishMeaning(word, words)` fetches the file for the word's length<br>Open English WordNet による、英単語の意味の短い1行。`englishMeaning(word, words)` は単語の長さのファイルを取得します |
| `@johnmorrisdotca/kotoba/meanings-en-4`, `/meanings-en-5`, `/meanings-en-6` | `EN_MEANINGS_4`, `EN_MEANINGS_5`, `EN_MEANINGS_6` | 2,617, 5,369 and 8,854 words, each with a short definition. Read with `readMeanings`.<br>2,617語、5,369語、8,854語と、それぞれの短い定義。`readMeanings` で読みます |
| `@johnmorrisdotca/kotoba/proverbs-ja`, `/yojijukugo-ja` | `JA_PROVERBS`, `JA_YOJIJUKUGO` | 931 proverbs and 1,837 four-character compounds, each with its reading and English meanings; read with `readSayings`<br>ことわざ931件と四字熟語1,837件。読みと英語の意味付きで、`readSayings` で読みます |
| `@johnmorrisdotca/kotoba/children-filter` | `checkText`, `isClean` | A check for names children type ([guide](children-filter.md))<br>子どもが入力する名前の確認（[ガイド](children-filter.md)） |

`readWordLists(data, size)` reads one length of an alphabet list; `unpack(packed,
size)` reads a kana list; `loadWordList(language, size)` (`/load`) does either by
name. How many words each holds, as `kotoba lists` prints it (and a test holds to
the lists):

`readWordLists(data, size)` はアルファベットのリストの1つの長さを、`unpack(packed, size)` はかなのリストを読み、`loadWordList(language, size)`（`/load`）はどちらも名前で読みます。各リストの語数は `kotoba lists` の表示のとおりです（テストでリストと照合しています）。

| List / 言語 | Size / 長さ | Easy / やさしい | Answers / 答え | Allowed / 推測可 |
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

### Search by kind or topic / 種類や話題で探す

`TAGS` gives the names and search words in English, Japanese, French and
German. `searchIdioms` and `searchSayings` match these as well as the written
form, reading and English gloss. Try `四字熟語` on the compounds or
`perseverance sayings` on the proverbs.

`TAGS` には英語、日本語、フランス語、ドイツ語の名前と検索語があります。`searchIdioms` と `searchSayings` は、表記、読み、英語の意味に加えてこれらにも一致します。四字熟語で `四字熟語`、ことわざで `perseverance sayings` を試してください。

[The shiritori and idioms guide](shiritori-idioms.md#search-by-kind-or-topic) has an example.

[しりとりと慣用句のガイド](shiritori-idioms.md#search-by-kind-or-topic)に例があります。

Use `searchWords(rows, "food words")` with `readShiritoriWords`,
`readMeaningWords` from `/meanings-en`, or `readPopWords`. Each reader takes
the list you import. Rows carry sorted `tags`, including broader tags such as
`nature` for an `animal`. Pass one or more tag ids in the optional `tag`
filter to match any of those ids alongside the text. `catalogueFacets(rows).tags`
counts tags across the rows you pass in. The game loaders still use their own
guess and answer pools.

`readShiritoriWords`、`/meanings-en` の `readMeaningWords`、`readPopWords` の結果に `searchWords(rows, "food words")` を使えます。各関数は読み込んだリストを受け取ります。行には並べた `tags` があり、`animal` に対する `nature` のような上位のタグも含みます。`tag` の指定にタグ ID を渡すと、文字の検索に加えて、そのいずれかに一致するものを選びます。`catalogueFacets(rows).tags` は渡した行のタグを数えます。ゲームは引き続き独自の推測語と答えの一覧を使います。
