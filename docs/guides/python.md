---
title: "Python"
section: how-to
order: 35
description: "Use Kotoba from Python: the same word lists, marking, scoring, romaji input and daily words, with no dependencies."
---

## Install

```sh
pip install kotoba-words   # Python 3.10 and later
```

Import it as `kotoba_words`. There are no dependencies, and one wheel serves Linux, macOS and Windows. It is not one of the other projects called kotoba.

## Use it

```text
import kotoba_words

words = kotoba_words.word_list("en", 5)
hidden = kotoba_words.daily_word(words.answers, "2026-10-01")
print(kotoba_words.mark_guess("crane", hidden))
print(kotoba_words.finish_romaji("shiritori"))
```

Function names are snake_case, rows are frozen dataclasses, and a list is read the first time it is asked for.

## Differences from the JavaScript package

The web game, its element, its strings and the children's name filter stay in JavaScript. `loadWordList` is `word_list`, which needs no `await` and raises `ValueError` for a list there is not. `searchIdioms`, `searchSayings` and `searchWords` are one function, `search`. The shiritori functions are in `kotoba_words.shiritori`. A wrong type raises `TypeError`, and a value there is not, such as a tag or a rule spelled wrong, raises `ValueError`, where JavaScript passes over it.

The comparison with other packages and the data's licences are in [python/README.md](https://github.com/johnmorrisdotca/kotoba/tree/main/python#readme).
