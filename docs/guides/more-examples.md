---
title: "More examples / その他の使用例"
section: how-to
order: 33
description: "Refused words, kana, shiritori, idioms, links, keyboards and the board in a page. / 受け付けない単語、かな、しりとり、慣用句、リンク、キーボード、ページの盤面の例です。"
---

## More examples / その他の使用例

### Load a list by name / 名前でリストを読み込む

`loadWordList(language, size)` reads one list by its name, for a script or a server that takes the language from a user. It returns `null` for a size there is no list of.

`loadWordList(language, size)` は名前でリストを1つ読みます。言語を利用者から受け取るスクリプトやサーバー向けです。リストのない長さは `null` です。

```ts
import { loadWordList, WORD_LIST_SIZES } from "@johnmorrisdotca/kotoba/load";

console.log(WORD_LIST_SIZES.ja);                       // → [ 3, 4, 5 ]
const german = await loadWordList("de", 6);
console.log(german?.answers.length);                   // → 1701
console.log(await loadWordList("en", 9));              // → null
```

### A word that is not in the list is refused / リストにない単語は受け付けない

`submitWordGame` accepts the exact hidden word and checks every other guess against the list. A refused guess keeps the typed letters or kana and leaves the row available.

`submitWordGame` は隠した単語そのものを受け付け、ほかの推測はリストと照らし合わせます。拒んだ場合、入力した文字やかなは残り、その行をまた使えます。

```ts
import { startWordGame, submitWordGame, typeWordGame } from "@johnmorrisdotca/kotoba";
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const words = (await loadWordList("en", 5))!;
let round = startWordGame("en", 5, "crane");
for (const key of "zzzzz") round = typeWordGame(round, key);
const sent = submitWordGame(round, words);
console.log(sent.refused, sent.game.guesses.length);        // → not-a-word 0
```

### Kana: typing and marking / かなの入力と判定

Kana are typed in romaji, which `readRomaji` turns into kana as it can, and `finishRomaji` settles at Enter (a last `n` becomes ん). A kana guess is marked like a letter guess, with one more mark: `kin`, a kana of the same row of the kana table, and a flag when the size or the voicing is wrong:

かなはローマ字で打ちます。`readRomaji` はできる所からかなに変え、`finishRomaji` は Enter で確定します（最後の `n` は「ん」になります）。かなの推測は文字と同じように判定し、判定が1つ多くあります。五十音の同じ行のかなを示す `kin` と、大小や濁点が違うときの印です。

```ts
import { finishRomaji, markKanaGuess, readRomaji } from "@johnmorrisdotca/kotoba";

console.log(readRomaji("kyoutosh"));           // → { kana: [ 'き', 'ょ', 'う', 'と' ], rest: 'sh' }
console.log(finishRomaji("sakuran"));          // → [ 'さ', 'く', 'ら', 'ん' ]
console.log(markKanaGuess([..."ざくら"], [..."さかな"]).map((place) => `${place.mark}${place.wrongMark ? " (voicing)" : ""}`));
// → [ 'hit (voicing)', 'kin', 'miss' ]
```

### Shiritori: judge a word chain / しりとりの判定

`playShiritori` judges a word against the readings so far; `shiritoriChoices` lists what may follow, from any words with a `reading`. The rules that vary from table to table are options: see the [shiritori and idioms guide](https://johnmorrisdotca.github.io/kotoba/docs/guides/shiritori-idioms.html).

`playShiritori` はこれまでの読みに対して単語を判定し、`shiritoriChoices` は `reading` を持つ単語の中から、次に使えるものを挙げます。卓ごとに違うルールはオプションです。[しりとりと慣用句のガイド](https://johnmorrisdotca.github.io/kotoba/docs/guides/shiritori-idioms.html)をご覧ください。

```ts
import { playShiritori, readShiritoriWords, shiritoriChoices } from "@johnmorrisdotca/kotoba";
import { JA_SHIRITORI } from "@johnmorrisdotca/kotoba/shiritori-ja";

console.log(playShiritori(["さくら"], "らくだ")); // { ok: true, loses: false, next: "た" }
console.log(playShiritori(["さくら"], "いぬ")); // { ok: false, why: "wrong-start" }
console.log(playShiritori(["さくら"], "らいおん")); // { ok: true, loses: true, next: null }
console.log(shiritoriChoices(readShiritoriWords(JA_SHIRITORI), ["さくら"]).length > 10); // true
```

### Japanese idioms: read and search / 日本語の慣用句を読み、検索する

```ts
import { readIdioms, searchIdioms } from "@johnmorrisdotca/kotoba";
import { JA_IDIOMS } from "@johnmorrisdotca/kotoba/idioms-ja";

const idioms = readIdioms(JA_IDIOMS);
const [found] = searchIdioms(idioms, "油を売");
console.log(found.idiom, found.reading, found.kind); // → 油を売る あぶらをうる idiom
```

### Japanese proverbs and four-character compounds: read and search / ことわざと四字熟語を読み、検索する

```ts
import { readSayings, searchSayings } from "@johnmorrisdotca/kotoba";
import { JA_YOJIJUKUGO } from "@johnmorrisdotca/kotoba/yojijukugo-ja";

const [found] = searchSayings(readSayings(JA_YOJIJUKUGO), "two birds");
console.log(found.saying, found.reading); // → 一挙両得 いっきょりょうとく
```

`JA_PROVERBS`, from `@johnmorrisdotca/kotoba/proverbs-ja`, is read the same way.

`@johnmorrisdotca/kotoba/proverbs-ja` の `JA_PROVERBS` も同じ方法で読みます。

### A hidden word and guesses in a link / リンクに入れる隠した単語と推測

A puzzle written down as text, and read back with the language's alphabet checked: `null` is anything that is not that many letters of it.

パズルを文字にして、言語のアルファベットを確かめながら読み戻します。指定の文字数になっていないものは `null` です。

```ts
import { decodeGuesses, decodeHidden, encodeHidden } from "@johnmorrisdotca/kotoba";

console.log(encodeHidden("crane"));                  // → CRANE
console.log(decodeHidden("CRANE", 5));               // → crane
console.log(decodeHidden("CRAN1", 5));               // → null
console.log(decodeGuesses("slatereact", 5));         // → [ 'slate', 'react' ]
```

### Draw your own keyboard / 独自のキーボードを描く

`KEYBOARD_ROWS` holds the rows of the physical keyboard of each language, and `keyMarks` the best mark each letter has earned, for colouring it:

`KEYBOARD_ROWS` は各言語の実物のキーボードの行で、`keyMarks` は各文字がこれまでに得た最もよい判定です。キーの色付けに使います。

```ts
import { KEYBOARD_ROWS } from "@johnmorrisdotca/kotoba";

console.log(KEYBOARD_ROWS.fr.join(" / "));          // → azertyuiop / qsdfghjklm / wxcvbn
console.log(KEYBOARD_ROWS.de.join(" / "));          // → qwertzuiopü / asdfghjklöä / yxcvbnm
```

### The board in a page that is already there / すでにあるページの盤面

The board keeps its own state and gives it back as plain data; a page can start another round, change the game's own words at once, and read the round as it ends:

盤面は状態を自分で持ち、普通のデータとして返します。ページから次のゲームを始めたり、ゲームの言葉をすぐに替えたり、終わった回を読んだりできます。

```ts no-run
import { mountKotoba } from "@johnmorrisdotca/kotoba/play";

const play = mountKotoba(document.getElementById("game")!, {
  words: "ja",
  size: 4,
  locale: "ja",
  onFinish: (round) => console.log(round.status, round.score?.total),
});
await play.ready;
await play.newGame({ words: "fr", size: 5, easy: true });   // another list, easy words only
play.setLocale("en");                                      // the game's own words, at once
play.destroy();                                            // off the page, and the keyboard let go
```
