---
title: "Shiritori, idioms, proverbs and compounds"
section: how-to
order: 11
description: "Judge a word chain with house rules, and read and search the idiom, proverb and four-character compound lists."
---

## Judge a word chain

Shiritori is the Japanese word chain: each word starts on the kana the last one ended on, and a word ending in ん loses, because no word starts on it.

```ts
import {playShiritori,shiritoriChoices,readShiritoriWords} from "@johnmorrisdotca/kotoba";
import {JA_SHIRITORI} from "@johnmorrisdotca/kotoba/shiritori-ja";
console.log(playShiritori(["さくら"],"らくだ"));
console.log(playShiritori(["さくら"],"いぬ"));
console.log(playShiritori(["さくら"],"らいおん"));
console.log(shiritoriChoices(readShiritoriWords(JA_SHIRITORI),["さくら"])[0]);
```

`playShiritori` takes the readings so far and the word now said. It returns where the word leaves the chain, that it loses, or why it was refused: `wrong-start`, `repeated` or `not-kana`. `shiritoriChoices` works over any words with a `reading`, so a game can chain the words one learner has met as easily as the whole list. No choices left is how a chain ends without a ん.

## House rules

No two tables play alike, so two rules are options. The defaults are the forgiving ones, which keep a chain going from a small pool of words.

```ts
import {shiritoriHeadKey,shiritoriTailKey} from "@johnmorrisdotca/kotoba";
console.log(shiritoriHeadKey("がっこう"),shiritoriHeadKey("がっこう",{voicing:"kept"}));
console.log(shiritoriTailKey("コーヒー"),shiritoriTailKey("コーヒー",{longVowel:"before"}));
```

`voicing` says whether が chains from か (`"ignored"`) or only from が (`"kept"`). `longVowel` says whether コーヒー chains on the vowel it lengthens, い (`"vowel"`), or on the kana before the mark, ひ (`"before"`). A small kana always reads as its large one.

## Read and search the idioms

```ts
import {readIdioms,searchIdioms} from "@johnmorrisdotca/kotoba";
import {JA_IDIOMS} from "@johnmorrisdotca/kotoba/idioms-ja";
const idioms=readIdioms(JA_IDIOMS);
console.log(searchIdioms(idioms,"laurels")[0]);
console.log(idioms.filter((one)=>one.kind==="idiom"&&one.elementary).length);
```

Every row says whose judgement put it there. `"idiom"` is an entry JMdict itself marks idiomatic. `"expression"` is this package's own rule, for set phrases JMdict files as plain expressions: a body part, 気 or an animal, then a particle, then something said about it, with a meaning that says nothing about the thing itself. So 鼻が高い ("proud") is on the list and 手を洗う ("to wash one's hands") is not.

`meaning` is the first plain gloss of the sense that is the idiom, not of a literal sense before it, and `meanings` holds them all, because one alone can mislead. `elementary` says every kanji in the phrase is taught in Japanese elementary school, which is a fact about its kanji: nothing here is a school's list of idioms. Each list is its own entry point: to fetch one only when it is needed, `await import("@johnmorrisdotca/kotoba/idioms-ja")`.

## Read and search the proverbs and the four-character compounds

```ts
import {readSayings,searchSayings} from "@johnmorrisdotca/kotoba";
import {JA_PROVERBS} from "@johnmorrisdotca/kotoba/proverbs-ja";
import {JA_YOJIJUKUGO} from "@johnmorrisdotca/kotoba/yojijukugo-ja";
const proverbs=readSayings(JA_PROVERBS);
const compounds=readSayings(JA_YOJIJUKUGO);
console.log(searchSayings(proverbs,"monkey")[0]?.saying);
console.log(searchSayings(compounds,"two birds")[0]);
console.log(compounds.filter((one)=>one.elementary).length);
```

Each is an entry point of its own, `proverbs-ja` and `yojijukugo-ja`, so a page fetches only the list it uses. They hold the entries JMdict marks as proverbs (931) and as four-character compounds, yojijukugo (1,837), each with its reading, its plain English glosses and the same `elementary` and `common` flags as an idiom. JMdict decides what is one: this package adds nothing and has no `kind`. An entry is left out when JMdict marks any of its senses vulgar, X-rated, sensitive or derogatory, and also when any gloss of it names sex or the sex trade, which JMdict does not always mark (朝雲暮雨, "sexual liaison"), because these lists turn up in children's games. The idioms follow the same rule (股を開く, 闇の女 and 籠の鳥 are not there), and so do the shiritori words, by their first sense (セックス, 売春 and 浮気 are not there). One function, `scripts/children-bar.ts`, makes the call for every list, and the monthly JMdict refresh runs it. No list of words is perfect for children: a site for them should read the rows it shows.

## Add your own words for your own site

The lists are plain data once they are read, so one way to fit them to a site is to keep using the package and lay your own rows over its list, in your site's code. The package stays as it is, and a new version still brings its new words.

```ts
import {readIdioms,searchIdioms,readShiritoriWords,shiritoriChoices} from "@johnmorrisdotca/kotoba";
import {JA_IDIOMS} from "@johnmorrisdotca/kotoba/idioms-ja";
import {JA_SHIRITORI} from "@johnmorrisdotca/kotoba/shiritori-ja";
const byPhrase=new Map(readIdioms(JA_IDIOMS).map((one)=>[one.idiom,one]));
const proud=byPhrase.get("鼻が高い");
if(proud)byPhrase.set(proud.idiom,{...proud,meaning:"proud of someone",meanings:["proud of someone"]});
byPhrase.set("胸を張る",{idiom:"胸を張る",reading:"むねをはる",meaning:"to hold one's head high",meanings:["to hold one's head high"],kind:"expression",kanji:["胸","張"],elementary:true,common:false,tags:[]});
const idioms=[...byPhrase.values()];
console.log(searchIdioms(idioms,"head high")[0]?.idiom);
const words=[...readShiritoriWords(JA_SHIRITORI),{reading:"らむね",word:"ラムネ",meaning:"a fizzy lemon drink"}];
console.log(shiritoriChoices(words,["さくら"]).some((one)=>one.word==="ラムネ"));
```

The idioms are held by their written form, so a row of your own replaces the list's row for the same phrase, and adds a phrase the list does not have. If a later version of the list gains that phrase, yours still stands and nothing is doubled. To take a phrase out, `byPhrase.delete("…")`. The shiritori words are one list joined to another. `searchIdioms` and `shiritoriChoices` take any rows, so nothing else in your code changes.

On a row you write, `kind`, `kanji`, `elementary` and `common` are your own statement, not this package's or JMdict's. The lists leave out what the last section names because they turn up in children's games; a site that is not for children may add such a phrase this way, and that choice is the site's. A row you write yourself is yours. A row you take from the list and reword is still made from JMdict, so it stays under the licence below and keeps its credit on the screen.

## Search by kind or topic

`TAGS` gives the tag names and search words. `catalogueFacets` counts the tags on the rows you pass in.

```ts
import { catalogueFacets, readSayings, searchSayings } from "@johnmorrisdotca/kotoba";
import { JA_PROVERBS } from "@johnmorrisdotca/kotoba/proverbs-ja";

const proverbs = readSayings(JA_PROVERBS);
const matches = searchSayings(proverbs, "perseverance sayings", { tag: "proverb" });
console.log(matches.map((row) => row.saying));
console.log(catalogueFacets(matches).tags.perseverance);
```

## Where the words come from

Every list is made from JMdict, and `elementary` from KANJIDIC2, the property of the Electronic Dictionary Research and Development Group, under CC BY-SA 4.0 and the Group's conditions. A page that shows these words must say so on that screen; [NOTICE.md](https://github.com/johnmorrisdotca/kotoba/blob/main/NOTICE.md) has wording to use. Anything JMdict marks vulgar, X-rated, sensitive or derogatory, and anything whose gloss names sex or the sex trade, is left out, because these lists turn up in children's games.
