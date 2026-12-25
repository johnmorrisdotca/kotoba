"""Japanese idioms, proverbs and four-character compounds, shiritori words, English meanings and pop words."""

import re
import unicodedata
from collections.abc import Iterable, Sequence
from dataclasses import dataclass, field
from functools import cache
from typing import Literal, Protocol, TypeVar

from ._data import SPACE, need_int, need_text, read


@dataclass(frozen=True)
class Idiom:
    """A Japanese idiom or set expression."""

    idiom: str
    reading: str
    #: The first meaning in English.
    meaning: str
    meanings: tuple[str, ...]
    #: ``idiom`` where JMdict marks the entry idiomatic.
    kind: Literal["idiom", "expression"]
    kanji: tuple[str, ...]
    #: Every kanji is taught in elementary school.
    elementary: bool
    common: bool
    tags: tuple[str, ...]


@dataclass(frozen=True)
class Saying:
    """A proverb or a four-character compound."""

    saying: str
    reading: str
    meaning: str
    meanings: tuple[str, ...]
    kanji: tuple[str, ...]
    elementary: bool
    common: bool
    tags: tuple[str, ...]


@dataclass(frozen=True)
class ShiritoriWord:
    """A common word for shiritori."""

    reading: str
    word: str
    meaning: str
    tags: tuple[str, ...]


@dataclass(frozen=True)
class PopWord:
    """A name from popular culture and its category."""

    word: str
    category: str
    tags: tuple[str, ...]


@dataclass(frozen=True)
class Tag:
    """A topic, named in four languages."""

    id: str
    en: str
    ja: str
    reading: str
    fr: str
    de: str
    parent: str | None
    #: Other words that find it, per language.
    search: dict[str, tuple[str, ...]] = field(hash=False)


class _Tagged(Protocol):
    @property
    def tags(self) -> tuple[str, ...]: ...


Row = TypeVar("Row", bound=_Tagged)


@cache
def idioms() -> tuple[Idiom, ...]:
    """The idioms and set expressions."""
    return tuple(
        Idiom(
            idiom,
            reading,
            meanings[0] if meanings else "",
            tuple(meanings),
            kind,
            tuple(kanji),
            easy,
            common,
            tuple(tags),
        )
        for idiom, reading, meanings, kind, kanji, easy, common, tags in read("idioms")["rows"]
    )


def _sayings(name: str) -> tuple[Saying, ...]:
    return tuple(
        Saying(
            saying, reading, meanings[0] if meanings else "", tuple(meanings), tuple(kanji), easy, common, tuple(tags)
        )
        for saying, reading, meanings, kanji, easy, common, tags in read(name)["rows"]
    )


@cache
def proverbs() -> tuple[Saying, ...]:
    """The Japanese proverbs."""
    return _sayings("proverbs")


@cache
def yojijukugo() -> tuple[Saying, ...]:
    """The four-character compounds."""
    return _sayings("yojijukugo")


@cache
def shiritori_words() -> tuple[ShiritoriWord, ...]:
    """Common words for shiritori."""
    return tuple(
        ShiritoriWord(reading, word, meaning, tuple(tags)) for reading, word, meaning, tags in read("shiritori")["rows"]
    )


@cache
def pop_words(size: int) -> tuple[PopWord, ...]:
    """The pop-culture answers of one length, 3 to 7 letters."""
    need_int("size", size)
    if size not in range(3, 8):
        raise ValueError("pop words have 3 to 7 letters")
    return tuple(PopWord(word, category, tuple(tags)) for word, category, tags in read(f"pop-answers-{size}")["rows"])


@cache
def pop_guesses(size: int) -> frozenset[str]:
    """Words a pop game also accepts as guesses. There are lists for 3 and 7 letters."""
    need_int("size", size)
    if size not in (3, 7):
        raise ValueError("there are extra pop guesses for 3 and 7 letters only")
    return frozenset(read(f"pop-guesses-{size}")["words"].split())


@cache
def _meanings(size: int) -> dict[str, tuple[str, tuple[str, ...]]]:
    return {word: (meaning, tuple(tags)) for word, meaning, tags in read(f"meanings-en-{size}")["words"]}


def english_meaning(word: str) -> str | None:
    """A short English meaning of a word of 4, 5 or 6 letters, or ``None``."""
    need_text("word", word)
    if len(word) not in (4, 5, 6):
        return None
    found = _meanings(len(word)).get(word.lower())
    return found[0] if found else None


@cache
def tags() -> tuple[Tag, ...]:
    """The topics the rows are tagged with."""
    return tuple(
        Tag(
            tag["id"],
            tag["en"],
            tag["ja"],
            tag["reading"],
            tag["fr"],
            tag["de"],
            tag.get("parent"),
            {language: tuple(words) for language, words in tag["search"].items()},
        )
        for tag in read("tags")["tags"]
    )


_SPACES = re.compile(f"[-{SPACE}]+")


def _tag_text(text: str) -> str:
    text = unicodedata.normalize("NFD", unicodedata.normalize("NFKC", text).lower())
    text = unicodedata.normalize("NFC", re.sub("[\u0300-\u036f]", "", text))
    text = "".join(chr(ord(each) - 0x60) if "ァ" <= each <= "ヶ" else each for each in text)
    return _SPACES.sub(" ", text).strip(SPACE)


@cache
def _tag_terms() -> tuple[tuple[str, frozenset[str]], ...]:
    return tuple(
        (
            tag.id,
            frozenset(
                _tag_text(term)
                for term in (tag.id, tag.en, tag.ja, tag.fr, tag.de, tag.reading, *sum(tag.search.values(), ()))
            ),
        )
        for tag in tags()
    )


def _texts(row: object) -> tuple[list[str], list[str]]:
    """What a row is called, and what else is said about it."""
    if isinstance(row, Idiom):
        return [row.idiom, row.reading], list(row.meanings)
    if isinstance(row, Saying):
        return [row.saying, row.reading], list(row.meanings)
    if isinstance(row, ShiritoriWord):
        return [row.word, row.reading], [row.meaning, ""]
    if isinstance(row, PopWord):
        return [row.word, ""], ["", row.category]
    raise TypeError(f"cannot search {type(row).__name__}")


def search(rows: Iterable[Row], text: str, *, tag: str | Sequence[str] | None = None) -> list[Row]:
    """The rows that match a word, reading, meaning or topic name: exact names first, then parts, then topics.

    ``rows`` are idioms, sayings, shiritori words or pop words. ``tag`` keeps only rows of those topics.
    """
    need_text("text", text)
    chosen = None if tag is None else {tag} if isinstance(tag, str) else set(tag)
    if chosen is not None:
        unknown = sorted(chosen - {one.id for one in tags()}, key=repr)
        if unknown:
            raise ValueError(f"there is no tag {unknown[0]!r}: see tags()")

    def wanted(row: Row) -> bool:
        return chosen is None or not chosen.isdisjoint(row.tags)

    needle = unicodedata.normalize("NFC", text).strip(SPACE).lower()
    if not needle:
        return [row for row in rows if wanted(row)]
    topic = _tag_text(needle)
    matching = {name for name, terms in _tag_terms() if topic in terms}
    exact: list[Row] = []
    partial: list[Row] = []
    by_tag: list[Row] = []
    for row in rows:
        if not wanted(row):
            continue
        names, details = _texts(row)
        heads = [name.lower() for name in names]
        if needle in heads:
            exact.append(row)
        elif needle in "\n".join([*heads, *details]).lower():
            partial.append(row)
        elif not matching.isdisjoint(row.tags):
            by_tag.append(row)
    return exact + partial + by_tag
