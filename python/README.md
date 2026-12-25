# Kotoba 言葉

```python
import kotoba_words

print(kotoba_words.mark_guess("crane", "react"))  # ['near', 'near', 'hit', 'miss', 'near']
print(kotoba_words.daily_word(kotoba_words.word_list("en", 5).answers, "2026-10-01"))
print(kotoba_words.finish_romaji("konnichiha"))  # ['こ', 'ん', 'に', 'ち', 'は']
```

Word lists and the rules of word-guessing games: English, French, German and Japanese kana lists, marking of guesses, scoring, romaji typed into kana, a word a day, shiritori, and Japanese idioms and proverbs. No dependencies.

単語リストと単語当てゲームのルールをまとめたライブラリです。英語、フランス語、ドイツ語、日本語のかなの単語リスト、推測の判定、得点計算、ローマ字からかなへの変換、今日の単語、しりとり、日本語の慣用句とことわざが使えます。依存パッケージはありません。

```sh
pip install kotoba-words   # Python 3.10+
```

Install `kotoba-words` and import `kotoba_words`. It is the Python version of the npm package [`@johnmorrisdotca/kotoba`](https://github.com/johnmorrisdotca/kotoba), with the same lists and answers. It is not one of the other projects called kotoba.

インストールする名前は `kotoba-words`、インポートする名前は `kotoba_words` です。npm パッケージ [`@johnmorrisdotca/kotoba`](https://github.com/johnmorrisdotca/kotoba) の Python版で、単語リストと結果は同じです。kotoba という名前のほかのプロジェクトとは別のものです。

## Word lists / 単語リスト

`word_list(language, size)` gives the easy words, the words a game may hide, and the words a player may guess. English, French and German have 4, 5 and 6 letters; Japanese (`ja`) has 3, 4 and 5 kana.

`word_list(language, size)` で、やさしい単語、ゲームの答えになる単語、推測として入力できる単語を取得できます。英語、フランス語、ドイツ語は4、5、6文字、日本語（`ja`）は3、4、5文字です。

```python
import kotoba_words

words = kotoba_words.word_list("ja", 3)
print(len(words.answers), "さくら" in words)
print(kotoba_words.english_meaning("crane"))
```

## Marking and scoring / 判定と得点

Each letter of a guess is `hit` (in its place), `near` (elsewhere) or `miss`. A kana guess also has `kin` (the same gojūon row) and says when only the size or the voicing mark is wrong.

推測の各文字は `hit`（位置も一致）、`near`（別の位置にある）、`miss`（含まれない）のどれかになります。かなの場合は `kin`（五十音の同じ行）もあり、大小や濁点だけが違う場合も分かります。

```python
import kotoba_words

for mark in kotoba_words.mark_kana_guess("はつこい", "ばっかり"):
    print(mark.mark, mark.wrong_size, mark.wrong_mark)
print(kotoba_words.word_score("crane", ["react", "crane"], 6, 45_000).total)
```

## A word a day / 今日の単語

The same day gives everybody the same word, and every word comes up once before any comes up again. Pin the package version for a word that stays put. A time zone given by name needs `pip install "kotoba-words[tz]"` on Windows.

同じ日なら、だれが実行しても同じ単語になります。すべての単語が一度ずつ出るまで、同じ単語は出ません。単語を変えたくない場合は、パッケージのバージョンを固定してください。Windows でタイムゾーンを名前で指定する場合は、`pip install "kotoba-words[tz]"` が必要です。

```python
from datetime import datetime, timezone

import kotoba_words

now = datetime.now(timezone.utc)
print(kotoba_words.day_key(now, "Asia/Tokyo"))
print(kotoba_words.daily_word(["ねこ", "いぬ", "とり"], now, zone="Asia/Tokyo"))
```

## Shiritori and sayings / しりとりと慣用句・ことわざ

```python
import kotoba_words
from kotoba_words import shiritori

print(shiritori.play(["しりとり"], "りんご"))
print(shiritori.choices(kotoba_words.shiritori_words(), ["しりとり"])[0].word)
print(kotoba_words.search(kotoba_words.proverbs(), "猿")[0].saying)
```

`idioms()`, `proverbs()`, `yojijukugo()` (four-character compounds) and `pop_words(size)` give the other lists, and `search` looks in them by word, reading, meaning or topic.

ほかのリストは `idioms()`、`proverbs()`、`yojijukugo()`（四字熟語）、`pop_words(size)` で取得できます。これらのリストは、`search` を使って言葉、読み、意味、話題で検索できます。

## Compared with other packages / ほかのパッケージとの比較

Measured on 2026-12-25 with Python 3.13 on an Apple silicon Mac, against [jaconv](https://github.com/ikegami-yukino/jaconv) 0.5.0, [wordfreq](https://github.com/rspeer/wordfreq) 3.1.1 and [english-words](https://github.com/mwiens91/english-words-py) 2.0.2. The script is [compare/compare.py](https://github.com/johnmorrisdotca/kotoba/blob/main/python/compare/compare.py).

2026年12月25日に、Apple シリコン搭載の Mac 上の Python 3.13 で、[jaconv](https://github.com/ikegami-yukino/jaconv) 0.5.0、[wordfreq](https://github.com/rspeer/wordfreq) 3.1.1、[english-words](https://github.com/mwiens91/english-words-py) 2.0.2 と比較しました。スクリプトは [compare/compare.py](https://github.com/johnmorrisdotca/kotoba/blob/main/python/compare/compare.py) です。

| Romaji into kana / ローマ字からかな | Kotoba | jaconv |
|---|---:|---:|
| 6,000 game readings, written by jaconv and read back / ゲーム用の読み6,000語をjaconvでローマ字にして、正しくかなに戻せた数 | 5,902 | 5,862 |
| Nine everyday typed words / よく入力する9語 | 9 | 8 |
| Conversions a second / 1秒あたりの変換回数 | 479,000 | 95,000 |
| Installed size / インストール後のサイズ | 4.6 MB | 0.1 MB |
| Kana to romaji, and character widths / かなからローマ字への変換、全角・半角の変換 | no / なし | yes / あり |

| Word lists / 単語リスト | Kotoba | wordfreq | english-words |
|---|---:|---:|---:|
| English words of 5 letters / 5文字の英単語 | 6,435 | 38,208 | 9,979 |
| All English words / 英単語の総数 | 4, 5, 6 letters only / 4・5・6文字のみ | 319,938 | 234,450 |
| Languages / 言語 | 4 | 42 | 1 |
| How common each word is / 単語ごとの使用頻度 | no / なし | yes / あり | no / なし |
| A short list of answers for a game / ゲーム用に絞った答えのリスト | yes / あり | no / なし | no / なし |
| Kana words of a set length / 文字数別のかなの単語 | yes / あり | no / なし | no / なし |
| Import to first answer / インポートから最初の結果まで | 0.04 s | 0.14 s | 0.06 s |
| Installed size / インストール後のサイズ | 4.6 MB | 70 MB | 17 MB |

For word frequencies, many languages or every word there is, use wordfreq. Kotoba's lists are smaller on purpose: they are for games.

単語の使用頻度、多くの言語、あらゆる単語が必要な場合は wordfreq をお使いください。Kotoba のリストはゲーム用なので、数を絞っています。

## What is not here / 含まれないもの

The web game, its on-screen strings and the children's name filter are in the JavaScript package only.

ウェブ版のゲーム、画面の文言、子どもが入力する名前のフィルターは、JavaScript版にだけあります。

## Licences / ライセンス

The code is MIT. The word lists keep their sources' terms: SCOWL (English), CC BY-SA 4.0 (French, German and Japanese; the Japanese from JMdict and KANJIDIC2 of the [EDRDG](https://www.edrdg.org/), under its conditions too), and Open English WordNet under CC BY 4.0 with the Princeton WordNet licence (meanings). The pop lists are MIT. `NOTICE.md` in the package says what each asks of you.

コードは MIT ライセンスです。単語リストには元データの条件が適用されます。英語のリストには SCOWL の条件が、フランス語、ドイツ語、日本語のリストには CC BY-SA 4.0 が適用されます（日本語の元データは [EDRDG](https://www.edrdg.org/) の JMdict と KANJIDIC2 で、EDRDG の条件も適用されます）。単語の意味（英語）は CC BY 4.0 の Open English WordNet によるもので、Princeton WordNet のライセンスも適用されます。ポップカルチャーのリストは MIT ライセンスです。それぞれの利用条件は、パッケージに含まれる `NOTICE.md` をご覧ください。
