"""Every case written from the TypeScript version must be answered exactly the same here.

Write the cases first, from the repository root: node python/scripts/generate-cases.ts
"""

from __future__ import annotations

import gzip
import json
from collections.abc import Callable, Sequence
from dataclasses import fields, is_dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import pytest

import kotoba_words as k
from kotoba_words import shiritori

CASES = Path(__file__).parent / "cases"

if not CASES.is_dir():
    pytest.skip("no cases: run node python/scripts/generate-cases.ts from the repository root", allow_module_level=True)


def camel(name: str) -> str:
    first, *rest = name.split("_")
    return first + "".join(part.title() for part in rest)


def shape(value: Any) -> Any:
    """A result as the JavaScript package writes it as JSON."""
    if isinstance(value, k.ShiritoriPlay):
        if value.ok:
            return {"ok": True, "loses": value.loses, "next": value.next}
        return {"ok": False, "why": value.why}
    if is_dataclass(value) and not isinstance(value, type):
        return {camel(f.name): shape(getattr(value, f.name)) for f in fields(value)}
    if isinstance(value, dict):
        return {key: shape(v) for key, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [shape(v) for v in value]
    return value


def rules(given: dict[str, str]) -> k.ShiritoriRules:
    return k.ShiritoriRules(given.get("voicing", "ignored"), given.get("longVowel", "vowel"))  # type: ignore[arg-type]


def moment(ms: int) -> datetime:
    return datetime.fromtimestamp(ms / 1000, timezone.utc)


def places(rows: Sequence[Any]) -> Callable[..., Any]:
    where = {id(row): at for at, row in enumerate(rows)}
    return lambda text, tag: [where[id(row)] for row in k.search(rows, text, tag=tag)][:40]


def words(size: int) -> list[str]:
    return [word for length in (4, 5, 6) for word in k.word_list("en", length).answers][:size]


def pops() -> list[k.PopWord]:
    return [word for size in range(3, 8) for word in k.pop_words(size)]


RUN: dict[str, Callable[..., Any]] = {
    "mark_guess": k.mark_guess,
    "mark_kana_guess": k.mark_kana_guess,
    "kana_found": k.kana_found,
    "kana_base": k.kana_base,
    "is_small": k.is_small,
    "kana_tone": k.kana_tone,
    "kana_family": k.kana_family,
    "toggle_size": k.toggle_size,
    "cycle_mark": k.cycle_mark,
    "word_score": k.word_score,
    "kana_score": k.kana_score,
    "read_romaji": lambda typed: dict(zip(("kana", "rest"), k.read_romaji(typed), strict=True)),
    "finish_romaji": k.finish_romaji,
    "is_day_key": k.is_day_key,
    "day_number": k.day_number,
    "day_key": lambda ms, zone: k.day_key(moment(ms), zone),
    "daily_index": k.daily_index,
    "daily_word": lambda size, day, salt, zone: k.daily_word(
        words(size), day if isinstance(day, str) else moment(day), salt=salt, zone=zone
    ),
    "normalize_reading": shiritori.normalize_reading,
    "tail_key": lambda reading, given: shiritori.tail_key(reading, rules(given)),
    "head_key": lambda reading, given: shiritori.head_key(reading, rules(given)),
    "distractor_score": lambda reading, key, given: shiritori.distractor_score(reading, key, rules(given)),
    "play": lambda played, said, given: shiritori.play(played, said, rules(given)),
    "choices": lambda played, given: [
        word.word for word in shiritori.choices(k.shiritori_words()[:60], played, rules(given))
    ],
    "english_meaning": k.english_meaning,
    "search_idioms": lambda *args: places(k.idioms())(*args),
    "search_proverbs": lambda *args: places(k.proverbs())(*args),
    "search_shiritori": lambda *args: places(k.shiritori_words())(*args),
    "search_pop": lambda *args: places(pops())(*args),
}


def test_every_function_has_cases() -> None:
    assert sorted(RUN) == sorted(path.name.removesuffix(".jsonl.gz") for path in CASES.glob("*.jsonl.gz"))


TAG_IDS = {one.id for one in k.tags()}


@pytest.mark.parametrize("name", RUN)
def test_same(name: str) -> None:
    with gzip.open(CASES / f"{name}.jsonl.gz", "rt", encoding="utf-8") as lines:
        cases = [json.loads(line) for line in lines.read().split("\n") if line]
    assert len({json.dumps(case["a"], sort_keys=True) for case in cases}) >= 1000
    wrong = []
    for case in cases:
        args = case["a"]
        if name.startswith("search_"):
            # JavaScript passes over a tag there is not. Python refuses it, and with it left out answers the same.
            text, tag = args
            asked = [tag] if isinstance(tag, str) else tag
            if asked is not None and not set(asked) <= TAG_IDS:
                with pytest.raises(ValueError):
                    RUN[name](text, tag)
                args = [text, [one for one in asked if one in TAG_IDS]]
        try:
            got = shape(RUN[name](*args))
        except ValueError:
            got = "error"
        if got != case["r"]:
            wrong.append((case["a"], case["r"], got))
    assert not wrong, f"{len(wrong)} of {len(cases)} differ, first: {wrong[0]}"


def test_every_row_is_the_same() -> None:
    with gzip.open(CASES / "whole.json.gz", "rt", encoding="utf-8") as text:
        whole = json.load(text)
    for name, expected in whole["lists"].items():
        language, size = name.split("-")
        found = k.word_list(language, int(size))  # type: ignore[arg-type]
        assert list(found.easy) == expected["easy"]
        assert list(found.answers) == expected["answers"]
        assert sorted(found.allowed) == expected["allowed"]
        assert found.release == expected["release"]
    assert shape(k.KEYBOARD_ROWS) == whole["keyboardRows"]
    assert shape(k.idioms()) == whole["idioms"]
    assert shape(k.proverbs()) == whole["proverbs"]
    assert shape(k.yojijukugo()) == whole["yojijukugo"]
    assert shape(k.shiritori_words()) == whole["shiritori"]
    assert shape(pops()) == whole["pops"]
    tags = [{key: value for key, value in shape(tag).items() if value is not None} for tag in k.tags()]
    assert tags == whole["tags"]
