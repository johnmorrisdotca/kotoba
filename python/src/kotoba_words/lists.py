"""The word lists of the guessing games, in English, French, German and Japanese kana."""

from dataclasses import dataclass
from functools import cache
from typing import Literal

from ._data import need_int, read

Language = Literal["en", "fr", "de", "ja"]

#: The languages there are lists for.
LANGUAGES: tuple[Language, ...] = ("en", "fr", "de", "ja")

#: The word lengths of each language's lists.
SIZES: dict[Language, tuple[int, ...]] = {"en": (4, 5, 6), "fr": (4, 5, 6), "de": (4, 5, 6), "ja": (3, 4, 5)}


@dataclass(frozen=True)
class WordList:
    """The words of one language and length."""

    language: Language
    size: int
    #: Well-known words, for an easier game.
    easy: tuple[str, ...]
    #: The words a game may hide.
    answers: tuple[str, ...]
    #: The words a player may guess.
    allowed: frozenset[str]
    #: The dictionary release the list was made from; only the Japanese lists have one.
    release: str | None = None

    def __contains__(self, word: object) -> bool:
        """Whether a guess of this word is accepted."""
        return word in self.allowed


@cache
def word_list(language: Language, size: int) -> WordList:
    """The list of one language and word length. It is read once, when first asked for."""
    need_int("size", size)
    if size not in SIZES.get(language, ()):
        raise ValueError(f"there is no {language!r} list of {size}-letter words")
    data = read(f"words-{language}-{size}")
    return WordList(
        language,
        size,
        tuple(data["easy"].split()),
        tuple(data["answers"].split()),
        frozenset(data["allowed"].split()),
        data["release"],
    )
