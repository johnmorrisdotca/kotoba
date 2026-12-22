---
title: "ルールと今日の単語"
section: explanation
order: 31
description: "判定、1回のゲーム、今日の単語の関数です。"
---

## ルール

| エクスポート | 内容 |
| --- | --- |
| `markGuess(guess, hidden)` | 各文字を `hit`、`near`、`miss` に分け、単語に含まれる回数だけ数えます |
| `encodeHidden`, `decodeHidden`, `decodeGuesses`, `ALPHABETS` | 隠す単語と推測を書き出して読み戻し、言語のアルファベットを確かめます |
| `readWordLists`, `unpack`, `KANA_SIZES` | 単語リストの読み込み |
| `WORD_SCORE` と得点の関数 | 解けたゲームの点：正しい位置の文字、残った行、速さ |
| キーボードの行 | 各言語の画面キーボードの行 |
| `markKanaGuess`, `kanaBase`, `kanaFamily`, `kanaTone`, `kanaFound`, `toggleSize`, `cycleMark`, … | かなの推測の判定。濁点付きや小書きの字は同じ仲間として数えます |
| `readRomaji`, `finishRomaji` | ラテン文字のキーボードでかなを打ちます |
| かなの得点 | 解けたかなゲームの点 |

## 1回のゲーム

`startWordGame(language, size, hidden)` で1回分を作ります。ほかの関数は1回分を受け取り、渡されたものは変えずに新しいものを返します。かなはローマ字で打ち、`readRomaji` ができる所からかなに変えます。

| 関数 | 内容 |
| --- | --- |
| `startWordGame(language, size, hidden, rows?)` | 新しい1回：推測も入力もありません。指定がなければ推測は6回です |
| `typeWordGame(round, key, now?)` | キーを1つ入力します。最初のキーで時計が始まります |
| `eraseWordGame(round)` | 最後の入力を消します。かなになっていないローマ字が先です |
| `changeWordGame(round, "size" \| "mark")` | 最後のかなを小書きや大きい字にするか、次の濁点などを付けます |
| `submitWordGame(round, words, now?)` | 推測を送ります。次の状態を返し、受け付けない場合は `refused`（`"too-short"` か `"not-a-word"`）があります |
| `guessMarks(round, guess)`, `keyMarks(round)` | 推測の各位置の判定と、各文字の最もよい判定 |
| `wordGameKeys(language)` | 1回のゲームがキーとして受け付ける文字 |

推測が隠した単語と一致する（`status: "won"`）か、推測を使い切る（`"lost"`）と終わり、得点します。

## 今日の単語

```ts
import { dailyWord, dayKey } from "@johnmorrisdotca/kotoba";
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const five = (await loadWordList("en", 5))!;

dailyWord(five.answers, "2026-10-01", { salt: "en-5-answers" });   // "flier"
dailyWord(five.answers, new Date(), { zone: "Asia/Tokyo", salt: "en-5-answers" });   // today's word at Tokyo's midnight
dayKey(new Date("2026-10-01T23:30:00Z"), "Asia/Tokyo");            // "2026-10-02"
```

単語は、リストの長さのトランプのように配ります。1巡で各単語が1回出て、順番は `salt`、長さ、巡の回数のハッシュで決まります。そのため日付だけで単語が決まり、状態も時計も要りません。`salt` はリストを表し、コマンドラインと盤面は `<language>-<size>-<easy|answers>` を使うので、3つは一致します。日は、タイムゾーンを指定しなければ UTC の暦の日付です。

**単語を決めるもの**。それはリストです。日付は、リストの長さと順番で作った並びの位置に対応します。単語が増減したり、別の順で作り直したりすると並びが変わり、日付は別の単語になります。英語、フランス語、ドイツ語のリストは同じバージョン内では変わりません。かなのリストは毎月 JMdict の最新版から作り直すので、今日のかなの単語も変わります。変えたくない場合はバージョンを固定するか、自分で写しを持ってください。
