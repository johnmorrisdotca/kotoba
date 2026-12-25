"""Shiritori, the Japanese word chain.

Each word starts on the kana the last one ended on, and a word ending in ``ん`` loses, because no Japanese word starts
on it.
"""

import unicodedata
from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from typing import Literal, Protocol, TypeVar

from ._data import need_text

_LONG = "ー"
_END = "ん"
_SMALL = dict(zip("ぁぃぅぇぉゃゅょゎっ", "あいうえおやゆよわつ", strict=True))
_PLAIN_OF = dict(
    zip(
        "がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ",
        "かきくけこさしすせそたちつてとはひふへほはひふへほう",
        strict=True,
    )
)
_VOWEL_OF = {
    kana: vowel
    for vowel, row in zip(
        "あいうえお",
        ("あかさたなはまやらわ", "いきしちにひみり", "うくすつぬふむゆる", "えけせてねへめれ", "おこそとのほもよろを"),
        strict=True,
    )
    for kana in row
}

Voicing = Literal["ignored", "kept"]
LongVowel = Literal["vowel", "before"]
Refusal = Literal["not-kana", "wrong-start", "repeated"]


@dataclass(frozen=True)
class ShiritoriRules:
    """The choices players differ on."""

    #: ``kept`` makes ``が`` and ``か`` different kana to start on.
    voicing: Voicing = "ignored"
    #: After ``ー``, take the vowel it lengthens, or the kana before it.
    long_vowel: LongVowel = "vowel"

    def __post_init__(self) -> None:
        if self.voicing not in ("ignored", "kept"):
            raise ValueError(f'voicing must be "ignored" or "kept", not {self.voicing!r}')
        if self.long_vowel not in ("vowel", "before"):
            raise ValueError(f'long_vowel must be "vowel" or "before", not {self.long_vowel!r}')


@dataclass(frozen=True)
class ShiritoriPlay:
    """What came of saying a word."""

    ok: bool
    #: The word ends in ``ん`` or has no kana to carry on from.
    loses: bool = False
    #: The kana the next word starts on.
    next: str | None = None
    #: Why the word was refused.
    why: Refusal | None = None


class _HasReading(Protocol):
    @property
    def reading(self) -> str: ...


Word = TypeVar("Word", bound=_HasReading)

_DEFAULT = ShiritoriRules()


def _is_plain(kana: str) -> bool:
    return kana in _VOWEL_OF or kana == _END


def normalize_reading(reading: str) -> str:
    """A reading in hiragana, with everything that is not kana dropped."""
    need_text("reading", reading)
    if "\u3099" in reading or "\u309a" in reading:
        reading = unicodedata.normalize("NFC", reading)
    out = []
    for character in reading:
        kana = chr(ord(character) - 0x60) if "\u30a1" <= character <= "\u30f6" else character
        if kana == _LONG or _is_plain(kana) or kana in _SMALL or kana in _PLAIN_OF:
            out.append(kana)
    return "".join(out)


def _key(kana: str, rules: ShiritoriRules) -> str | None:
    large = _SMALL.get(kana, kana)
    plain = _PLAIN_OF.get(large, large)
    if not _is_plain(plain):
        return None
    return large if rules.voicing == "kept" else plain


def tail_key(reading: str, rules: ShiritoriRules = _DEFAULT) -> str | None:
    """The kana the next word must start on, or ``None`` if the word loses."""
    kana = normalize_reading(reading)
    for at in range(len(kana) - 1, -1, -1):
        if kana[at] == _LONG:
            for back in range(at - 1, -1, -1):
                key = _key(kana[back], rules)
                if key is None or key == _END:
                    continue
                return key if rules.long_vowel == "before" else _VOWEL_OF.get(_PLAIN_OF.get(key, key))
            return None
        key = _key(kana[at], rules)
        if key is not None:
            return None if key == _END else key
    return None


def head_key(reading: str, rules: ShiritoriRules = _DEFAULT) -> str | None:
    """The kana a word starts on, or ``None`` if it has no kana."""
    return next((key for kana in normalize_reading(reading) if (key := _key(kana, rules)) is not None), None)


def play(played: Sequence[str], reading: str, rules: ShiritoriRules = _DEFAULT) -> ShiritoriPlay:
    """Say a word after those already played, all given as readings."""
    if isinstance(played, str):
        raise TypeError("played must be a list of readings, not one str")
    said = normalize_reading(reading)
    if head_key(said, rules) is None:
        return ShiritoriPlay(False, why="not-kana")
    if played:
        key = tail_key(played[-1], rules)
        if key is None or head_key(said, rules) != key:
            return ShiritoriPlay(False, why="wrong-start")
        if any(normalize_reading(word) == said for word in played):
            return ShiritoriPlay(False, why="repeated")
    following = tail_key(said, rules)
    return ShiritoriPlay(True, loses=following is None, next=following)


def choices(pool: Iterable[Word], played: Sequence[str], rules: ShiritoriRules = _DEFAULT) -> list[Word]:
    """The words of a pool that can be said next without losing."""
    if isinstance(played, str):
        raise TypeError("played must be a list of readings, not one str")
    return [word for word in pool if (turn := play(played, word.reading, rules)).ok and not turn.loses]


def distractor_score(reading: str, chain_key: str, rules: ShiritoriRules = _DEFAULT) -> int:
    """How tempting a wrong answer is, for a quiz: 0 for a word that would be right."""
    need_text("reading", reading)
    need_text("chain_key", chain_key)
    head = head_key(reading, rules)
    if head is None or head == chain_key:
        return 0
    vowel = _VOWEL_OF.get(_PLAIN_OF.get(head, head))
    score = 1
    if vowel is not None and vowel == _VOWEL_OF.get(_PLAIN_OF.get(chain_key, chain_key)):
        score += 3
    if tail_key(reading, rules) == chain_key:
        score += 2
    return score
