---
title: "The command line / コマンドライン"
section: how-to
order: 31
description: "The help, what it prints and how to call it from code. / ヘルプ、表示の例、コードからの呼び出し方です。"
---

## The command line / コマンドライン

```sh
npm install -g @johnmorrisdotca/kotoba    # then `kotoba`, or use npx with nothing installed
```

```text
Usage: kotoba <command> [options]

Word lists and the rules of word games: English, French, German and Japanese kana.

  kotoba check crane                    is it a word, and may it be the hidden one?
  kotoba check さくら                   the same for a word in kana
  kotoba list --words fr --size 5       the words of a list, one to a line
  kotoba list --size 5 --tier easy      only the easy answers
  kotoba mark crane react               mark a guess against the hidden word
  kotoba daily --words en --size 5      the word of the day, the same for everybody
  kotoba lists                          every list, and how many words it holds

Options:
      --words <en|fr|de|ja>    the list: English, French, German or Japanese kana (en unless said)
      --size <n>               letters or kana in a word: 4 to 6, or 3 to 5 for ja (5, or 4 for ja, unless said)
      --tier <easy|answers|allowed>
                               list, daily: which words: the easy answers, every answer, or every word
                               that may be guessed (answers unless said; daily takes easy or answers)
      --date <YYYY-MM-DD>      daily: the day (today, in UTC, unless said)
      --zone <zone>            daily: today by an IANA time zone's midnight
  -j, --json                   print JSON (format 1)
      --lang <en|ja|fr|de>     English, Japanese, French or German (default: your system's)
  -h, --help                   this help
  -v, --version                the version

check reads the list from the word itself (kana make it ja) and the size from its length.
Exit codes: 0 done, 1 what was asked for is not so or could not be done (a word that is not in
the list), 2 the command was wrong.
```

```text
$ kotoba check crane
crane  English, 5 letters
  may be guessed: yes
  may be the hidden word: yes
  an easy word: no
$ kotoba mark crane react
c r a n e
◐ ◐ ● ○ ◐
● right place, ◐ elsewhere in the word, ○ not in the word
$ kotoba daily --words en --size 5 --date 2026-10-01
2026-10-01  flier
```

The language follows `--lang`, then `LC_ALL`, `LC_MESSAGES` and `LANG`, then the
system's. The command line is run as a child process on Linux, macOS and Windows
in CI. From code it is one function, `runCli` (`@johnmorrisdotca/kotoba/cli`),
which takes the arguments and gives back what to print and the exit code. The
Pop list is a library list only: the command line has the four dictionaries.

言語は `--lang`、`LC_ALL`、`LC_MESSAGES`、`LANG`、システムの順で決まります。コマンドラインは CI の Linux、macOS、Windows で子プロセスとして実行しています。コードからは `runCli`（`@johnmorrisdotca/kotoba/cli`）という1つの関数で、引数を受け取り、表示する内容と終了コードを返します。ポップカルチャーのリストはライブラリ専用で、コマンドラインにあるのは4つの辞書です。

## Examples of the command line / コマンドラインの例

### Use the command line / コマンドラインを使う

Look a word up, mark a guess, list a list, or ask for the word of the day:

単語を調べる、推測を判定する、リストを一覧する、今日の単語を求める、ができます。

```sh
npx @johnmorrisdotca/kotoba check ひらがな
```

```text
ひらがな  かな, 4 kana
  may be guessed: yes
  may be the hidden word: no
  an easy word: no
```

```sh
npx @johnmorrisdotca/kotoba list --words fr --size 4 --tier easy --json
```

```text
{
  "format": 1,
  "generator": "kotoba 1.11.0",
  "words": "fr",
  "size": 4,
  "tier": "easy",
  "count": 306,
  "list": [
    "abbe",
    "abri",
    …
```

The listing is trimmed with `…`. `--json` is a versioned format, for a script to read.

一覧は `…` で省略しています。`--json` はバージョン付きの形式で、スクリプトで読むためのものです。

### The command line from code / コードから使うコマンドライン

`runCli` is the command line as a function of its arguments: it gives back what to print and the exit code, so a test or a server can use it without a child process:

`runCli` はコマンドラインを引数の関数にしたものです。表示する内容と終了コードを返すので、テストやサーバーは子プロセスなしで使えます。

```ts
import { runCli } from "@johnmorrisdotca/kotoba/cli";

const marked = await runCli(["mark", "crane", "react"]);
console.log(marked.code);                            // → 0
console.log(marked.out.trimEnd());
// → c r a n e
// → ◐ ◐ ● ○ ◐
// → ● right place, ◐ elsewhere in the word, ○ not in the word
console.log((await runCli(["check", "qqqqq"])).code);   // → 1
```
