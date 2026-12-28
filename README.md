<p align="center"><a href="https://johnmorrisdotca.github.io/kotoba/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/thumbnail.png" alt="Kotoba: three rounds of the word game won, in English, Japanese kana and German, each guess marked tile by tile." width="1200"></picture></a></p>

<h1 align="center">Kotoba <sub>言葉</sub> — Word lists and word-game rules</h1>

<p align="center"><strong>Word lists and word-game rules for JavaScript and TypeScript.</strong><br>
English, French, German and Japanese (kana) dictionaries for five-letter and other word games, each list its own import so a page loads only what it plays; with guess marking, scoring, kana marks, romaji input and keyboard rows; a word of the day; a ready-made word game for any page; and a command line. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript で使える、単語リストと単語ゲームのルール。</strong><br>
5文字などの単語ゲームのための、英語、フランス語、ドイツ語、日本語（かな）の辞書です。リストは別々に読み込めるので、ページは遊ぶ分だけを読みます。推測の判定、得点、かなの判定、ローマ字入力、キーボードの行、今日の単語、どのページにも置ける単語ゲーム、コマンドラインがあります。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kotoba/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kotoba/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kotoba"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kotoba?color=2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Code MIT; word lists SCOWL, CC BY-SA 4.0" src="https://img.shields.io/badge/licence-MIT%20code%2C%20CC%20BY--SA%20lists-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/kotoba/docs/api/main/index.html"><img alt="18.3 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-18.3%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kotoba#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kotoba/"><strong>Play a word game →</strong></a> · <a href="https://johnmorrisdotca.github.io/kotoba/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/kotoba/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/kotoba/api.html">API reference</a> · <a href="docs/api.md">API in the repository</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page's header with its language and theme switches, Docs link and cloth swatches, the words and length to choose, a grid of five-letter guesses marked green where the letter is right, orange where it is elsewhere and grey where it is not in the word, and the keyboard coloured by what the guesses showed." width="720">
</picture>
<br><em>The demo on a desk, four guesses into a five-letter English word.</em><br><em>パソコンのデモ。英語の5文字で4回推測したところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese kana: three four-kana guesses marked, each mark carrying a shape as well as a colour, and the keyboard with its small-kana and voicing keys under them, then the Colour guide button, labelled in Japanese, at the foot of the board." width="220">
</picture>
<br><em>On a phone, in kana, in the device's light or dark.</em><br><em>スマートフォンのかな版。端末の明暗の設定に従います。</em>
</td>
</tr>
</table>

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/kotoba
```

```ts
import { markGuess, readWordLists } from "@johnmorrisdotca/kotoba";

// Load only the list you play: each list is an entry point of its own.
const { EN_WORDS } = await import("@johnmorrisdotca/kotoba/words-en");
const five = readWordLists(EN_WORDS, 5)!;

five.allowed.has("crane");          // true: a word that may be guessed
five.answers.length;                // the words that may be hidden
markGuess("crane", "react");        // ["near", "near", "hit", "miss", "near"]
```

Or put the whole game on a page:

ゲーム全体をページに置くこともできます。

```ts no-run
import { mountKotoba } from "@johnmorrisdotca/kotoba/play";

mountKotoba(document.getElementById("game")!, { words: "en", size: 5, daily: true });   // today's word, the same for everybody
```

Or from a terminal, with nothing to install:

何もインストールせず、ターミナルから使うこともできます。

```sh
npx @johnmorrisdotca/kotoba check crane
```

## Who it is for / こんな方に

- **Word-game makers**: a five-letter game in English, French, German or
  Japanese, with lists already cleaned of names, brands, slurs and subtitle
  noise, the marking rule every such game shares, a word of the day, and a
  ready-made board if you want one.
  <br>**単語ゲームを作る方**：英語、フランス語、ドイツ語、日本語の5文字ゲームを作れます。固有名詞、商標名、差別語、字幕のノイズを除いた単語リスト、この種のゲームに共通の判定ルール、今日の単語、必要なら完成済みの盤面があります。
- **Anyone needing a sound list of common words** by length, with an easy tier
  inside the answers inside the words that may be guessed.
  <br>長さ別の**よく使う単語のしっかりしたリストが必要な方**。やさしい単語は答えの中に、答えは推測に使える単語の中に含まれます。
- **Teachers and people who like to check**: the command line looks a word up,
  lists a list, marks a guess and gives the word of the day.
  <br>**先生や、自分で確かめたい方**。コマンドラインで単語を調べ、リストを一覧し、推測を判定し、今日の単語を表示できます。

## Features / 特長

Four cleaned dictionaries, guess marking, scoring, a word of the day, shiritori, a board for a page and a command line. Every point is in [features](docs/guides/features.md).

整理した4つの辞書、推測の判定、得点、今日の単語、しりとり、ページに置く盤面、コマンドラインがあります。すべての項目は[特長](docs/guides/features.md)にあります。

### What's in it / 内容

Each picture is the board the package draws (`mountKotoba`), taken from [the demo](https://johnmorrisdotca.github.io/kotoba/) with `pnpm screenshots:readme`, in light and dark. The hidden word is fixed by a seed, so the same pictures come again.

各画像はパッケージが描く盤面（`mountKotoba`）で、`pnpm screenshots:readme` により[デモ](https://johnmorrisdotca.github.io/kotoba/)から明るい配色と暗い配色で撮っています。隠す単語はシードで固定しているので、同じ画像を作れます。

<table>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/english-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/english-desk-light.webp" alt="An English board of five-letter guesses: four rows marked green, orange and grey, each mark with its own shape in the corner of the cell, and the QWERTY keyboard below coloured by what the guesses showed, with a Colour guide button under it." width="400">
</picture>
<br><em><strong>English.</strong> Four, five or six letters, on a QWERTY keyboard.</em><br><em><strong>英語。</strong>4、5、6文字。QWERTY キーボードです。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/french-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/french-desk-light.webp" alt="A French board of five-letter guesses with three rows marked, and the AZERTY keyboard under it, its rows starting a, z, e, r, t, y." width="400">
</picture>
<br><em><strong>French.</strong> Four, five or six letters, on an AZERTY keyboard.</em><br><em><strong>フランス語。</strong>4、5、6文字。AZERTY キーボードです。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/german-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/german-desk-light.webp" alt="A German board of five-letter guesses with three rows marked, and the QWERTZ keyboard under it, with ä, ö and ü keys of their own." width="400">
</picture>
<br><em><strong>German.</strong> Four, five or six letters, on a QWERTZ keyboard with ä ö ü.</em><br><em><strong>ドイツ語。</strong>4、5、6文字。ä ö ü のある QWERTZ キーボードです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/kana-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/kana-desk-light.webp" alt="A Japanese board of four-kana guesses, three rows marked, with a small circle, half circle or dot in each cell's corner for the mark, and a Latin keyboard that types romaji with keys for small kana and for the voicing marks." width="400">
</picture>
<br><em><strong>Kana.</strong> Three, four or five kana, typed in romaji.</em><br><em><strong>かな。</strong>3、4、5文字をローマ字で打ちます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/six-letters-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/six-letters-desk-light.webp" alt="An English board of six-letter guesses, three rows marked; the grid is one cell wider than the five-letter board and the keyboard is unchanged." width="400">
</picture>
<br><em><strong>Six letters.</strong> The grid follows the length.</em><br><em><strong>6文字。</strong>マスは長さに合わせます。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/four-letters-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/four-letters-desk-light.webp" alt="An English board of four-letter guesses, two rows marked, narrower than the five-letter board." width="400">
</picture>
<br><em><strong>Four letters.</strong> The shortest English, French and German lists.</em><br><em><strong>4文字。</strong>英語、フランス語、ドイツ語で最も短いリストです。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/round-lost-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/round-lost-desk-light.webp" alt="A finished English round that was lost: six rows of guesses marked, and over the keyboard's place a card that says the round is over and shows the hidden word JUDGE as five large green tiles, with a kind line and the points under it. The Colour guide button sits below." width="400">
</picture>
<br><em><strong>The end of a round.</strong> The word, large, where the keyboard was.</em><br><em><strong>回の終わり。</strong>キーボードの場所に単語を大きく表示します。</em>
</td>
<td align="center" valign="top" width="33%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/colour-guide-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kotoba/main/docs/images/colour-guide-desk-light.webp" alt="The colour guide dialog: it says what the colours and arrows mean, with a green, an orange and a grey tile each explained, a line saying a guess can be tapped to see what its word means, the keyboard's four key colours, the small shape each mark carries, and a Got it button." width="400">
</picture>
<br><em><strong>Colour guide.</strong> Every colour and mark explained, one press under the keyboard.</em><br><em><strong>色の説明。</strong>キーボードの下を一度押すと、すべての色と印を説明します。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install word-list@npm:@johnmorrisdotca/kotoba
```

```ts no-check
import { markGuess } from "word-list";
console.log(markGuess("crane", "react"));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/kotoba
```

```sh
pnpm add @johnmorrisdotca/kotoba
```

```sh
yarn add @johnmorrisdotca/kotoba
```

A page with no bundler takes the board from a CDN, as an ES module. Name the major version, so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、CDN から盤面を ES モジュールとして読み込みます。メジャーバージョンを指定すると、使っている部分が変わるリリースは自分で選んで取り込めます。

```html
<script type="module">
  import { mountKotoba } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kotoba@1/dist/play.js";
</script>
```

Development requires Node 22.18 or later. The rules and lists run in every current browser, Node, Deno and Bun.
開発には Node 22.18 以降が必要です。ルールと単語リストは、現在のブラウザー、Node、Deno、Bun で動作します。

Kotoba has two halves: the rules and lists, which are plain functions over plain
data and work anywhere, and a board, `mountKotoba`, which draws a game into one
element of a page. The recipes below are the board; the first is the rules alone.

Kotoba は2つの部分からなります。どこでも動く、普通のデータを扱う普通の関数である**ルールと単語リスト**と、ページの要素1つにゲームを描く盤面 `mountKotoba` です。次の例は盤面の使い方で、最初の例はルールだけを使います。

### 1. The rules and lists alone / 1. ルールと単語リストだけを使う

```ts
import { dailyWord, markGuess, readWordLists, startWordGame, submitWordGame, typeWordGame } from "@johnmorrisdotca/kotoba";

const { EN_WORDS } = await import("@johnmorrisdotca/kotoba/words-en");
const five = readWordLists(EN_WORDS, 5)!;

dailyWord(five.answers, "2026-10-01", { salt: "en-5-answers" });   // "flier": the same on every machine, for everybody

let round = startWordGame("en", 5, "crane");          // a round is plain data
for (const key of "react") round = typeWordGame(round, key);
const sent = submitWordGame(round, five);             // the guess is checked against the list
round = sent.game;
sent.refused;                                         // null: a word of the list is taken
round.guesses;                                        // ["react"]
```

### 2. A game on a plain page / 2. 普通のページのゲーム

```html
<div id="game"></div>
<script type="module">
  import { mountKotoba } from "./node_modules/@johnmorrisdotca/kotoba/dist/play.js";

  const play = mountKotoba(document.getElementById("game"), { words: "fr", size: 5 });
  await play.ready;                       // the list is fetched, and the round dealt
</script>
```

No bundler is needed: the board and the lists are ES modules that import nothing
outside the package, and each list is fetched only when it is played.

バンドラーは要りません。盤面とリストは、パッケージの外を読み込まない ES モジュールで、各リストは遊ぶときだけ取得します。

### 3. React / 3. React

```tsx
import { mountKotoba } from "@johnmorrisdotca/kotoba/play";
import { useEffect, useRef } from "react";

export function WordGame({ words = "en" }: { words?: "en" | "fr" | "de" | "ja" }) {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const play = mountKotoba(holder.current!, { words });
    return () => play.destroy();
  }, [words]);
  return <div ref={holder} />;
}
```

### 4. Vue / 4. Vue

```vue
<script setup lang="ts">
import { mountKotoba } from "@johnmorrisdotca/kotoba/play";
import { onBeforeUnmount, onMounted, ref } from "vue";

const holder = ref<HTMLElement>();
let play: ReturnType<typeof mountKotoba> | undefined;
onMounted(() => (play = mountKotoba(holder.value!, { words: "de" })));
onBeforeUnmount(() => play?.destroy());
</script>

<template><div ref="holder" /></template>
```

### 5. Svelte and Angular / 5. Svelte と Angular

The same two calls anywhere there is an element and a place to clean up:
`mountKotoba(element, options)` when the component is shown, and `play.destroy()`
when it goes (`onMount` and its returned function in Svelte; `ngAfterViewInit`
and `ngOnDestroy` in Angular).

要素があり、後片付けができる所なら、同じ2つの呼び出しで使えます。コンポーネントを表示するときに `mountKotoba(element, options)`、外すときに `play.destroy()` を呼びます（Svelte では `onMount` とその戻り値の関数、Angular では `ngAfterViewInit` と `ngOnDestroy`）。

For Svelte, import the registration in the browser; the custom element keeps the same attributes.

Svelte では、ブラウザーで登録用のモジュールを読み込みます。カスタム要素の属性は同じです。

```svelte
<script>
  import { onMount } from "svelte";
  onMount(() => { void import("@johnmorrisdotca/kotoba/element/define"); });
</script>
<kotoba-game words="en" letters="5" size="small"></kotoba-game>
```

### 6. A word list in a script or on a server / 6. スクリプトやサーバーの単語リスト

```ts
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const kana = await loadWordList("ja", 4);   // { easy, answers, allowed, release }, or null for a size there is no list of
```

`loadWordList` returns one length from the requested language. English, French
and German load one module per language. Japanese loads one module per kana
length. The command line uses the same loader.

`loadWordList` は指定した言語の1つの長さを返します。英語、フランス語、ドイツ語は言語ごとに1モジュール、日本語はかなの長さごとに1モジュールを読みます。コマンドラインも同じローダーを使います。

### 7. A tag, Vite, webpack and an iframe / 7. タグ、Vite、webpack、iframe

`<kotoba-game>` is the board as a tag, for a page, a bundler or a framework: `import "@johnmorrisdotca/kotoba/element/define"` once, then `<kotoba-game words="en" letters="5" daily="today"></kotoba-game>`. A page that cannot run script frames the embed page in an `<iframe>`; its address names the same choices as the tag's attributes. Each way (jsDelivr, unpkg, Vite, webpack, React with a server render, Vue, Svelte, Angular, TypeScript, Node) is a file in [`examples/`](examples) that `pnpm test:usage` runs against the package as npm packs it, and the guides hold word for word: [plain HTML and CDNs](docs/guides/html-and-cdn.md), [embed in an iframe](docs/guides/embed-in-an-iframe.md), [Vite and webpack](docs/guides/bundlers.md), [React, Vue, Svelte and Angular](docs/guides/frameworks.md), [TypeScript and Node](docs/guides/typescript-and-node.md).

`<kotoba-game>` は盤面をタグにしたもので、ページ、バンドラー、フレームワークで使えます。`import "@johnmorrisdotca/kotoba/element/define"` を一度実行し、`<kotoba-game words="en" letters="5" daily="today"></kotoba-game>` と書きます。スクリプトを実行できないページは、埋め込みページを `<iframe>` で表示します。アドレスでタグの属性と同じ指定ができます。各方法（jsDelivr、unpkg、Vite、webpack、サーバー描画する React、Vue、Svelte、Angular、TypeScript、Node）は [`examples/`](examples) のファイルで、`pnpm test:usage` が npm のパッケージに対して実行し、ガイドにも一字一句同じ内容があります：[HTML と CDN](docs/guides/html-and-cdn.md)、[iframe への埋め込み](docs/guides/embed-in-an-iframe.md)、[Vite と webpack](docs/guides/bundlers.md)、[React、Vue、Svelte、Angular](docs/guides/frameworks.md)、[TypeScript と Node](docs/guides/typescript-and-node.md)。

## Examples / 使用例

`pnpm test:readme` checks TypeScript examples against the built package and runs standalone TypeScript and JavaScript examples. It compares output marked with `// →` against what the code prints. The standalone examples use the package's own word lists and run offline.

`pnpm test:readme` は、ビルドしたパッケージに対して TypeScript の例の型を確かめ、単独で動く TypeScript と JavaScript の例を実行します。`// →` の印がある出力は、実際の表示と比べます。単独の例はパッケージの単語リストを使い、オフラインで動きます。

### A page with nothing else / ほかに何もないページ

Save this as a file and open it. The board, the keyboard of the language and the colour guide for the marks are drawn into the one element; each list is fetched when it is played.

ファイルに保存して開きます。盤面、言語のキーボード、判定の色の説明を1つの要素に描き、各リストは遊ぶときに取得します。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A word game</title>
<div id="game"></div>
<script type="module">
  import { mountKotoba } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kotoba@1/dist/play.js";

  const play = mountKotoba(document.getElementById("game"), { words: "en", size: 5, daily: true });
  await play.ready;
</script>
```

### Mark a guess / 推測を判定する

`markGuess(guess, hidden)` marks each letter `hit` (right place), `near` (in the word elsewhere) or `miss`. If the guess has two copies of a letter and the hidden word has one, only one copy earns a `hit` or `near`.

`markGuess(guess, hidden)` は各文字を `hit`（正しい位置）、`near`（単語の別の位置にある）、`miss` に分けます。推測に同じ文字が2つあり、隠した単語に1つしかないときは、片方だけが `hit` か `near` になります。

```ts
import { markGuess } from "@johnmorrisdotca/kotoba";

console.log(markGuess("crane", "react"));  // → [ 'near', 'near', 'hit', 'miss', 'near' ]
console.log(markGuess("speed", "abide"));  // → [ 'miss', 'miss', 'near', 'miss', 'near' ]
console.log(markGuess("abide", "speed"));  // → [ 'miss', 'miss', 'miss', 'near', 'near' ]
```

### Read a list, and ask whether a word is in it / リストを読み、単語があるか調べる

Each language is an entry point of its own, so a page loads only the list it plays. `readWordLists(data, size)` reads one length: `allowed` is every word that may be guessed, `answers` the words that may be hidden, `easy` the everyday ones among them.

言語ごとに別のエントリーポイントがあるので、ページは遊ぶリストだけを読みます。`readWordLists(data, size)` は1つの長さを読みます。`allowed` は推測できるすべての単語、`answers` は隠される単語、`easy` はその中の日常の単語です。

```ts
import { readWordLists } from "@johnmorrisdotca/kotoba";
import { FR_WORDS } from "@johnmorrisdotca/kotoba/words-fr";

const five = readWordLists(FR_WORDS, 5)!;
console.log(five.allowed.has("monde"), five.allowed.has("zzzzz"));   // → true false
console.log(five.easy.length, five.answers.length, five.allowed.size);  // → 658 1317 4489
```

### The word of the day / 今日の単語

The same word for everybody on the same day, with no state and no clock kept. A day is a calendar date in UTC unless a time zone is named, and the `salt` names the list:

同じ日には全員に同じ単語を出し、状態も時計も持ちません。タイムゾーンを指定しなければ、日は UTC の暦の日付で、`salt` はリストを表します。

```ts
import { dailyWord, dayKey } from "@johnmorrisdotca/kotoba";
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const five = (await loadWordList("en", 5))!;
const salt = "en-5-answers";
console.log(dailyWord(five.answers, "2026-10-01", { salt }));          // → flier
const instant = new Date("2026-10-01T23:30:00Z");
console.log(dayKey(instant, "Asia/Tokyo"), dayKey(instant));           // → 2026-10-02 2026-10-01
console.log(dailyWord(five.answers, instant, { zone: "Asia/Tokyo", salt }) === dailyWord(five.answers, "2026-10-02", { salt }));  // → true
```

### Play a round as data / 1回のゲームをデータとして遊ぶ

A round is plain data, and every function takes one and returns the next, so it fits any framework's state, can be replayed from its guesses, or played by a program. Here a program plays a round to a win and reads the score:

1回のゲームは普通のデータで、どの関数も1つを受け取って次を返します。どのフレームワークの状態にも合い、推測から再現でき、プログラムで遊べます。次はプログラムが勝つまで遊び、得点を読む例です。

```ts
import { guessMarks, keyMarks, startWordGame, submitWordGame, typeWordGame } from "@johnmorrisdotca/kotoba";
import { loadWordList } from "@johnmorrisdotca/kotoba/load";

const words = (await loadWordList("en", 5))!;
let round = startWordGame("en", 5, "crane");
for (const guess of ["slate", "react", "crane"]) {
  for (const key of guess) round = typeWordGame(round, key);
  round = submitWordGame(round, words).game;
  console.log(guess, guessMarks(round, guess).map((place) => place.mark).join(" "));
}
// → slate miss miss hit miss hit
// → react near near hit near miss
// → crane hit hit hit hit hit
console.log(round.status, round.score?.total);             // → won 665
console.log(keyMarks(round).get("r"));                     // → hit
```

### A look of your own / 独自の見た目

Every colour is a CSS variable on `.kt-root`, so a stylesheet or the `theme` option can sit the board on the page's own background:

色はすべて `.kt-root` の CSS 変数なので、スタイルシートや `theme` オプションで、ページの背景に盤面をなじませることができます。

```ts no-run
import { mountKotoba } from "@johnmorrisdotca/kotoba/play";

mountKotoba(document.getElementById("game")!, {
  theme: { "--kt-board": "transparent", "--kt-ink": "#222", "--kt-hit": "#1a7f37", "--kt-near": "#b45309" },
});
```

### Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Word lists / 単語リスト](docs/guides/word-list-reference.md) | Every list, how many words it holds, and search by kind or topic.<br>すべてのリストと語数、種類や話題での検索です。 |
| [Rules, rounds and the word of the day / ルールと今日の単語](docs/guides/rules-and-rounds.md) | The functions for marking, a round and a daily word.<br>判定、1回のゲーム、今日の単語の関数です。 |
| [The board on a page / ページの盤面](docs/guides/board-reference.md) | Options, marks, word meanings, the game's own words and the embed builder.<br>オプション、判定の印、単語の意味、ゲームの言葉、埋め込みビルダーです。 |
| [The command line / コマンドライン](docs/guides/command-line-reference.md) | The help, what it prints and how to call it from code.<br>ヘルプ、表示の例、コードからの呼び出し方です。 |
| [API summary / API の概要](docs/guides/api-summary.md) | Each entry point and the calls to learn first.<br>各エントリーポイントと、最初に覚える呼び出しです。 |
| [Theming / 見た目の設定](docs/guides/theming-reference.md) | The board's CSS variables and their values.<br>盤面の CSS 変数と値です。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | Refused words, kana, shiritori, idioms, links, keyboards and the board in a page.<br>受け付けない単語、かな、しりとり、慣用句、リンク、キーボード、ページの盤面の例です。 |

## Python / Python版

The word lists, marking, scoring, romaji input and daily words for Python 3.10 and later, with no dependencies, as `kotoba-words`. See [python/README.md](python/README.md) and the [Python guide](docs/guides/python.md).

単語リスト、判定、得点計算、ローマ字入力、今日の単語は、Python 3.10 以降でも `kotoba-words` として使えます。依存パッケージはありません。[python/README.md](python/README.md) と [Python のガイド](docs/guides/ja/python.md)をご覧ください。

```sh
pip install kotoba-words
```

```text
import kotoba_words

print(kotoba_words.mark_guess("crane", "react"))
```

## API

Each entry point and the calls to learn first are in the [API summary](docs/guides/api-summary.md). The [API reference](https://johnmorrisdotca.github.io/kotoba/api.html) lists every export, and is also kept in the repository as [`docs/api.md`](https://github.com/johnmorrisdotca/kotoba/blob/main/docs/api.md).

各エントリーポイントと最初に覚える呼び出しは [API の概要](docs/guides/api-summary.md)にあります。[API リファレンス](https://johnmorrisdotca.github.io/kotoba/api.html)にはすべてのエクスポートが載り、リポジトリの [`docs/api.md`](https://github.com/johnmorrisdotca/kotoba/blob/main/docs/api.md) にもあります。

## Theming / 見た目の設定

Every colour of the board is a CSS variable. The names, what each sets and their values are in the [theming guide](docs/guides/theming-reference.md).

盤面の色はすべて CSS 変数です。名前、設定する所、値は[見た目の設定のガイド](docs/guides/theming-reference.md)にあります。

## Limits / 制限

| Limit / 制限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Lengths of English, French and German words<br>英語、フランス語、ドイツ語の単語の長さ | 4, 5 or 6 letters<br>4、5、6文字 | `WORD_LIST_SIZES` |
| Lengths of Japanese words<br>日本語の単語の長さ | 3, 4 or 5 kana<br>3、4、5かな | `KANA_SIZES` |
| Guesses in a round<br>1回の推測の数 | 6 unless `rows` says<br>`rows` の指定がなければ6 | `WORD_GAME_ROWS` |
| Days a daily word is dealt<br>今日の単語を配る日 | every calendar day from 0000-01-01 to 9999-12-31<br>0000-01-01 から 9999-12-31 までのすべての暦日 |  |
| The word of a day and the list<br>その日の単語とリスト | one pack the length of the list; a changed list is another pack<br>リストの単語を1つずつ並べた順番が1組。リストが変われば別の組になります |  |
| The kana lists<br>かなのリスト | made again from JMdict every month<br>毎月 JMdict から作り直します |  |

## Accessibility / アクセシビリティ

A mark is never told by colour alone (each cell carries a shape: ● right place, ◐ elsewhere, ○ not in the word), a screen reader hears every row and cell and the status line, the device's own keyboard types and the keys on the screen never take the focus, every key is at least 48 pixels high, and the board has no animation. The Japanese words have not been read by a native reader, and the colour defaults have not been measured against a contrast standard. Each point, and what is known to fall short, is in [Accessibility](docs/ACCESSIBILITY.md).

判定は色だけでは伝えません（各マスに形があります：● 正しい位置、◐ 別の位置、○ 単語にない）。画面読み上げはすべての行とマス、状況の行を読みます。端末のキーボードで打て、画面のキーはフォーカスを取らず、どのキーも高さ48ピクセル以上で、盤面にアニメーションはありません。日本語の言葉は母語話者の確認を受けておらず、初期の色はコントラストの基準で測っていません。各項目と、足りないと分かっている点は[アクセシビリティ](docs/ACCESSIBILITY.md)にあります。


## Browser and runtime support / 対応ブラウザーと実行環境

Current browsers and Node 22 or later. The details are in [browser and runtime support](docs/guides/browser-support.md).

最新のブラウザーと Node 22 以降で動きます。詳しくは[対応ブラウザーと実行環境](docs/guides/browser-support.md)をご覧ください。

## Languages / 言語

The words are English, French, German and Japanese kana. **Japanese: included; not yet reviewed by a native reader. Corrections welcome.** French and German have not been reviewed either. See [languages](docs/guides/languages.md).

単語は英語、フランス語、ドイツ語、日本語のかなです。**日本語は収録済みですが、母語話者の確認はまだです。直しの提案を歓迎します**。フランス語とドイツ語も未確認です。[言語](docs/guides/languages.md)をご覧ください。

## Roadmap / 今後の予定

- The game modes of Gomoji (head start, twins, four at once, backwards, the
  dodger) as rules here, beside the marking
  <br>Gomoji の遊び方（先手、双子、四つ子、逆さ、逃げ）を、判定と並ぶルールとして追加します
- More languages, each from a real dictionary of that language
  <br>言語を増やします。それぞれその言語の実際の辞書から作ります
- A React hook for the board
  <br>盤面の React フック
- The Pop list on the command line
  <br>コマンドラインでのポップカルチャーのリスト

## Architecture / 構成

The [architecture guide](docs/guides/architecture.md) explains the parts, with the source tree file by file.

[構成ガイド](docs/guides/architecture.md)で、各部分とソースの構成をファイルごとに説明しています。

<a name="the-name"></a>

## The name / 名前について

*Kotoba* is 言葉 (ことば), "words" in Japanese.

*Kotoba* は日本語の「言葉（ことば）」です。

## Where the words come from, and where it is used / 単語の出どころと使われている場所

The code is MIT. The lists are data under their sources' terms, set out in full in
[NOTICE.md](./NOTICE.md) (shipped in the package) and at the top of each list file:

コードは MIT ライセンスです。単語リストは出どころの条件に従うデータで、[NOTICE.md](./NOTICE.md)（パッケージに同梱）と各リストのファイルの先頭に全文があります。

- **English**: SCOWL 2020.12.07 (http://wordlist.aspell.net/), with selected
  guesses from the 2026.02.25 speller release, under their permissive notices.
  <br>**英語**：SCOWL 2020.12.07（http://wordlist.aspell.net/）と、2026.02.25 の speller 版から選んだ推測語。緩やかな条件の表示に従います。
- **French**: Lexique 3.83, ranked by hermitdave's FrequencyWords, checked
  against Wiktionary: CC BY-SA 4.0.
  <br>**フランス語**：Lexique 3.83 を hermitdave の FrequencyWords で順位付けし、Wiktionary と照合しています。CC BY-SA 4.0 です。
- **German**: LanguageTool's german-pos-dict, ranked the same way, checked
  against Wiktionary: CC BY-SA 4.0.
  <br>**ドイツ語**：LanguageTool の german-pos-dict を同じように順位付けし、Wiktionary と照合しています。CC BY-SA 4.0 です。
- **Japanese**: JMdict, the property of the Electronic Dictionary Research and
  Development Group: CC BY-SA 4.0 and the Group's conditions. Refreshed from
  JMdict's newest release every month (`.github/workflows/jmdict-refresh.yml`).
  <br>**日本語**：Electronic Dictionary Research and Development Group が権利を持つ JMdict です。CC BY-SA 4.0 と同グループの条件に従います。毎月 JMdict の最新版から更新します（`.github/workflows/jmdict-refresh.yml`）。
- **English meanings**: Open English WordNet (CC BY 4.0, the Open English WordNet team), derived from Princeton WordNet 3.1:
  the WordNet licence's notice and disclaimer are in [NOTICE.md](./NOTICE.md) and in each data file; Princeton's name is not
  used to promote this package.
  <br>**英語の意味**：Princeton WordNet 3.1 に基づく Open English WordNet（CC BY 4.0、Open English WordNet チーム）です。WordNet ライセンスの表示と免責は [NOTICE.md](./NOTICE.md) と各データファイルにあります。Princeton の名前をこのパッケージの宣伝には使いません。
- **Japanese idioms, proverbs, compounds and shiritori words**: JMdict too, with the `elementary` flag
  from KANJIDIC2, the same Group's: CC BY-SA 4.0 and the Group's conditions, on
  the same monthly refresh. A page showing these words must say so on that screen;
  [NOTICE.md](./NOTICE.md) has wording to use.
  <br>**日本語の慣用句、ことわざ、四字熟語、しりとりの単語**：これらも JMdict のもので、`elementary` の印は同グループの KANJIDIC2 によるものです。CC BY-SA 4.0 と同グループの条件に従い、毎月更新します。これらの単語を表示するページは、その画面に出典の表示が必要です。文例は [NOTICE.md](./NOTICE.md) にあります。

A word is a word only if a real dictionary of the language says so; a frequency
count only ranks. The lists are made by the scripts in `scripts/`, never by hand.
A project that uses a French, German or Japanese list passes on its share-alike
terms for that list: see [NOTICE.md](./NOTICE.md).

単語として扱うのは、その言語の実際の辞書が単語としているものだけで、頻度は順位付けにだけ使います。リストは `scripts/` のスクリプトで作り、手では作りません。フランス語、ドイツ語、日本語のリストを使うプロジェクトは、そのリストの share-alike の条件を引き継ぎます。[NOTICE.md](./NOTICE.md) をご覧ください。

### Used by / 利用例

Kotoba holds the dictionaries of Gomoji, the five-letter word puzzle of
[itsutsu.com](https://itsutsu.com), in English, French, German, pop culture and
kana. Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/kotoba/issues/new?template=add-my-project.md).

Kotoba には、[itsutsu.com](https://itsutsu.com) の5文字の単語パズル Gomoji で使う辞書（英語、フランス語、ドイツ語、ポップカルチャー、かな）が入っています。どこかで使っていれば、[教えてください](https://github.com/johnmorrisdotca/kotoba/issues/new?template=add-my-project.md)。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kotoba is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kotoba は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Kotoba.** All the demos share one header and footer and link to each other.

**このパッケージは Kotoba です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

Use official Node.js 22 or 24 and pnpm 10.34.10. Biome checks lint and formatting. Vitest uses V8 coverage floors for lines, branches, functions and statements. CI runs Playwright with axe accessibility checks and screenshot baselines from its Linux browser image.

公式の Node.js 22 または 24 と pnpm 10.34.10 を使います。Biome でリントと書式を検査します。Vitest と V8 で、行・分岐・関数・文のカバレッジの下限を検査します。CI では Playwright と axe でアクセシビリティを検査し、Linux の基準画像と比較します。

```sh
pnpm install --frozen-lockfile
pnpm check             # lint, types, build, coverage, packed package and source-file size
pnpm lint              # Biome lint and formatting
pnpm typecheck         # strict TypeScript
pnpm test:coverage     # Vitest and V8 coverage report in coverage/
pnpm test:cli          # the command line, run as a child process
pnpm test:package      # pack it as npm does, install it, import every entry and run the command
pnpm test:demo         # Playwright on port 8420, with screenshots and axe
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

The lists are machine output: change a script in `scripts/` and run it again, never edit a list by hand. The pictures are taken on the maintainer's Mac and are retaken only when the look changes; they are in `docs/images` and are not in the package that npm installs.

リストは機械で作ります。`scripts/` のスクリプトを直して実行し、リストは手で編集しないでください。画像は管理者の Mac で撮り、見た目が変わったときだけ撮り直します。`docs/images` にあり、npm でインストールするパッケージには含みません。

## Contributing / 参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。要点：push の前に `pnpm check` を実行してください（[開発](#development--開発)をご覧ください）。

The lists are machine output: change a script in `scripts/` and run it again,
never edit a list by hand. Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

リストは機械で作ります。`scripts/` のスクリプトを直して実行し、リストは手で編集しないでください。[行動規範](./CODE_OF_CONDUCT.md)を守ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

Since 1.5.1 the demo reads meanings from Jisho 2.0.0 in safe mode.

1.5.1 からデモは、Jisho 2.0.0 の意味をセーフモードで読みます。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The word lists are other people's work,
under their own terms: SCOWL's permissive notice for English, and Creative Commons
Attribution-ShareAlike 4.0 for French, German and Japanese. [NOTICE.md](./NOTICE.md)
says which list is which and what that asks of a project that uses it.

コードは [MIT](./LICENSE) ライセンス、© John Morris です。単語リストは他の人たちの著作物で、それぞれの条件に従います。英語は SCOWL の緩やかな表示条件、フランス語、ドイツ語、日本語は Creative Commons 表示-継承 4.0 です。どのリストがどれで、使うプロジェクトに何が求められるかは [NOTICE.md](./NOTICE.md) にあります。
