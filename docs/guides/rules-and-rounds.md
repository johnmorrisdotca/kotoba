---
title: "Rules, rounds and the word of the day / ルールと今日の単語"
section: explanation
order: 31
description: "The functions for marking, a round and a daily word. / 判定、1回のゲーム、今日の単語の関数です。"
---

## The rules / ルール

| Export / エクスポート | What it does / 内容 |
| --- | --- |
| `markGuess(guess, hidden)` | Each letter `hit`, `near` or `miss`, counting a letter only as often as the word holds it<br>各文字を `hit`、`near`、`miss` に分け、単語に含まれる回数だけ数えます |
| `encodeHidden`, `decodeHidden`, `decodeGuesses`, `ALPHABETS` | A hidden word and guesses written down and read back, checked against the language's alphabet<br>隠す単語と推測を書き出して読み戻し、言語のアルファベットを確かめます |
| `readWordLists`, `unpack`, `KANA_SIZES` | Reading the lists<br>単語リストの読み込み |
| `WORD_SCORE` and the scoring functions<br>`WORD_SCORE` と得点の関数 | Points for a solved game: letters placed, rows to spare, speed<br>解けたゲームの点：正しい位置の文字、残った行、速さ |
| Keyboard rows<br>キーボードの行 | The on-screen keyboard's rows for each language<br>各言語の画面キーボードの行 |
| `markKanaGuess`, `kanaBase`, `kanaFamily`, `kanaTone`, `kanaFound`, `toggleSize`, `cycleMark`, … | Marking a kana guess, where a kana's voiced and small forms count as its family<br>かなの推測の判定。濁点付きや小書きの字は同じ仲間として数えます |
| `readRomaji`, `finishRomaji` | Typing kana with a Latin keyboard<br>ラテン文字のキーボードでかなを打ちます |
| Kana scoring<br>かなの得点 | Points for a solved kana game<br>解けたかなゲームの点 |

## A round / 1回のゲーム

`startWordGame(language, size, hidden)` makes a round; every other function takes a
round and returns a new one, leaving the one it was given alone. Kana are typed in
romaji, which `readRomaji` turns into kana as it can.

`startWordGame(language, size, hidden)` で1回分を作ります。ほかの関数は1回分を受け取り、渡されたものは変えずに新しいものを返します。かなはローマ字で打ち、`readRomaji` ができる所からかなに変えます。

| Function / 関数 | What it does / 内容 |
| --- | --- |
| `startWordGame(language, size, hidden, rows?)` | A new round: nothing guessed, nothing typed; six guesses unless said<br>新しい1回：推測も入力もありません。指定がなければ推測は6回です |
| `typeWordGame(round, key, now?)` | One key typed; the first key starts the clock<br>キーを1つ入力します。最初のキーで時計が始まります |
| `eraseWordGame(round)` | The last thing typed taken back: romaji not yet a kana first<br>最後の入力を消します。かなになっていないローマ字が先です |
| `changeWordGame(round, "size" \| "mark")` | The last kana made small or large, or given its next mark<br>最後のかなを小書きや大きい字にするか、次の濁点などを付けます |
| `submitWordGame(round, words, now?)` | The guess sent in: the round after it, and `refused` (`"too-short"` or `"not-a-word"`) if it was not taken<br>推測を送ります。次の状態を返し、受け付けない場合は `refused`（`"too-short"` か `"not-a-word"`）があります |
| `guessMarks(round, guess)`, `keyMarks(round)` | How each place of a guess did, and the best mark each letter has earned<br>推測の各位置の判定と、各文字の最もよい判定 |
| `wordGameKeys(language)` | The characters a round takes as keys<br>1回のゲームがキーとして受け付ける文字 |

A round ends when the guess is the hidden word (`status: "won"`) or the guesses
run out (`"lost"`), and is then scored.

推測が隠した単語と一致する（`status: "won"`）か、推測を使い切る（`"lost"`）と終わり、得点します。

## A word a day / 今日の単語

```ts
import { dailyWord, dayKey } from "@johnmorrisdotca/kotoba";
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const five = (await loadWordList("en", 5))!;

dailyWord(five.answers, "2026-10-01", { salt: "en-5-answers" });   // "flier"
dailyWord(five.answers, new Date(), { zone: "Asia/Tokyo", salt: "en-5-answers" });   // today's word at Tokyo's midnight
dayKey(new Date("2026-10-01T23:30:00Z"), "Asia/Tokyo");            // "2026-10-02"
```

The words are dealt like a shuffled pack the length of the list: every word comes
up once per shuffle, in an order a hash of the `salt`, the length
and the cycle decides, so the day alone picks the word and no state or clock is
kept. The `salt` names the list: the command line and the board use
`<language>-<size>-<easy|answers>`, so all three agree. A day is a calendar date,
in UTC unless a time zone is named.

単語は、リストの長さのトランプのように配ります。1巡で各単語が1回出て、順番は `salt`、長さ、巡の回数のハッシュで決まります。そのため日付だけで単語が決まり、状態も時計も要りません。`salt` はリストを表し、コマンドラインと盤面は `<language>-<size>-<easy|answers>` を使うので、3つは一致します。日は、タイムゾーンを指定しなければ UTC の暦の日付です。

**What the word depends on.** The list. The day maps to a place in a pack made
from the list's length and order, so a list that gains or loses a word, or is
made again in another order, deals another pack and the day maps to another word.
The English, French and German lists do not change within a version. The kana
lists are made again from JMdict's newest release every month, so a daily kana
word changes with them: pin the version, or keep your own copy, for a word that
stays put.

**単語を決めるもの。**それはリストです。日付は、リストの長さと順番で作った並びの位置に対応します。単語が増減したり、別の順で作り直したりすると並びが変わり、日付は別の単語になります。英語、フランス語、ドイツ語のリストは同じバージョン内では変わりません。かなのリストは毎月 JMdict の最新版から作り直すので、今日のかなの単語も変わります。変えたくない場合はバージョンを固定するか、自分で写しを持ってください。
