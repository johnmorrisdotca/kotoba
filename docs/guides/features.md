---
title: "Features / 特長"
section: explanation
order: 34
description: "What the package does, point by point. / パッケージでできることの一覧です。"
---

## What is in the package / パッケージの内容

- **Four dictionaries, cleaned.** English, French, German and Japanese kana,
  each a real dictionary's words with names, brands, slurs and subtitle noise
  left out, in an easy tier inside the answers inside the words that may be
  guessed.
  <br>**整理した4つの辞書。**英語、フランス語、ドイツ語、日本語のかなです。実際の辞書の単語から固有名詞、商標名、差別語、字幕のノイズを除き、やさしい単語、答え、推測に使える単語の順に広がります。
- **Separate list imports**, so a page loads only the language it plays.
  Each kana length has its own import.
  <br>**リストを別々に読み込めます。**ページは遊ぶ言語だけを読みます。かなは長さごとに読み込みます。
- **Guess marking** that counts a letter only as often as the word holds it, and
  kana marks where a voiced or small kana counts as its family.
  <br>**推測の判定。**単語に含まれる回数だけ文字を数えます。かなでは濁点付きや小書きの字を同じ仲間として扱います。
- **Scoring** for a solved or lost game: letters placed, rows to spare, speed.
  <br>解けたゲームや負けたゲームの**得点**：正しい位置の文字、残った行、速さ。
- **A round as plain data** (`game.ts`): typing, erasing, sending a guess,
  romaji into kana, the size and mark of a kana, and the score.
  <br>**普通のデータとして扱える1回のゲーム**（`game.ts`）：入力、消去、推測の送信、ローマ字からかなへの変換、かなの大小や濁点の切り替え、得点。
- **A word of the day** (`dailyWord`), the same for everybody, every word once
  per shuffle.
  <br>**今日の単語**（`dailyWord`）：全員に同じ単語を出し、1巡で各単語が1回出ます。
- **Shiritori**, the Japanese word chain: what a word starts and ends on, house
  rules, a judge for each word, and a list of 6,390 everyday nouns to play from.
  <br>**しりとり：**単語の最初と最後の音、ハウスルール、単語ごとの判定と、遊びに使える日常の名詞6,390語があります。
- **Japanese idioms, proverbs and four-character compounds**: 2,011 set phrases, 931 proverbs and 1,837 compounds from JMdict with their readings and English meanings, nothing vulgar, derogatory or about sex.
  <br>**日本語の慣用句、ことわざ、四字熟語：**JMdict から慣用句2,011件、ことわざ931件、四字熟語1,837件を、読みと英語の意味付きで収録します。下品な言葉、差別的な言葉、性に関する言葉は含みません。
- **A board you can put on a page** (`/play`), with the keyboards of English,
  French (AZERTY), German (QWERTZ, with ä ö ü) and kana typed in romaji; marks that never rely on colour alone; and CSS variables to theme it.
  <br>**ページに置ける盤面**（`/play`）：英語、フランス語（AZERTY）、ドイツ語（QWERTZ、ä ö ü 付き）のキーボードと、ローマ字で打つかながあります。判定は色だけに頼らず、CSS 変数で見た目を変えられます。
- **A command line**: look a word up, list a list, mark a guess, give the word
  of the day.
  <br>**コマンドライン：**単語を調べる、リストを一覧する、推測を判定する、今日の単語を表示する。
- **English, Japanese, French and German words** for the game and the command line.
  <br>ゲームとコマンドラインの言葉は**英語、日本語、フランス語、ドイツ語**です。
