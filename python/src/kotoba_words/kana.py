"""Marking a Japanese kana guess, and changing a kana's size or voicing mark."""

from collections.abc import Sequence
from dataclasses import dataclass
from typing import Literal

from ._data import need_text

KanaMarkName = Literal["hit", "near", "kin", "miss"]

_LONG_BAR = "ー"
_SMALL = dict(zip("ぁぃぅぇぉっゃゅょゎゕゖ", "あいうえおつやゆよわかけ", strict=True))
_VOICED = "がぎぐげござじずぜぞだぢづでどばびぶべぼ"
_VOICED_BASE = "かきくけこさしすせそたちつてとはひふへほ"
_HALF = "ぱぴぷぺぽ"
_HALF_BASE = "はひふへほ"
_ROWS = (
    "あいうえお",
    "かきくけこ",
    "さしすせそ",
    "たちつてと",
    "なにぬねの",
    "はひふへほ",
    "まみむめも",
    "やゆよ",
    "らりるれろ",
    "わを",
    "ん",
)
_TO_SMALL = dict(zip("あいうえおつやゆよわ", "ぁぃぅぇぉっゃゅょゎ", strict=True))
_TO_TYPED = {small: large for large, small in _TO_SMALL.items()}


@dataclass(frozen=True)
class KanaMark:
    """How one kana of a guess is marked."""

    #: ``hit`` in its place, ``near`` elsewhere, ``kin`` the same gojūon row as the kana of this place, or ``miss``.
    mark: KanaMarkName
    #: The word has this kana large where the guess has it small, or the other way.
    wrong_size: bool = False
    #: The word has this kana with another voicing mark.
    wrong_mark: bool = False


def kana_base(kana: str) -> str:
    """A kana without its small size or voicing mark: ``ぱ`` is ``は``."""
    need_text("kana", kana)
    if kana == "ゔ":
        return "う"
    large = _SMALL.get(kana, kana)
    if len(large) == 1:
        if large in _VOICED:
            return _VOICED_BASE[_VOICED.index(large)]
        if large in _HALF:
            return _HALF_BASE[_HALF.index(large)]
    return large


def is_small(kana: str) -> bool:
    """Whether a kana is a small one, such as ``っ``."""
    need_text("kana", kana)
    return kana in _SMALL


def kana_tone(kana: str) -> Literal["", "゛", "゜"]:
    """The voicing mark of a kana, or an empty string."""
    need_text("kana", kana)
    large = _SMALL.get(kana, kana)
    if large == "ゔ" or large in _VOICED:
        return "゛"
    if large in _HALF:
        return "゜"
    return ""


def kana_family(kana: str) -> int | None:
    """The gojūon row of a kana, counted from 0 for the vowels, or ``None``. ``ー`` has none."""
    need_text("kana", kana)
    if kana in ("", _LONG_BAR):
        return None
    base = kana_base(kana)
    return next((row for row, kanas in enumerate(_ROWS) if base in kanas), None)


def toggle_size(kana: str) -> str:
    """The small form of a large kana, or the large form of a small one."""
    need_text("kana", kana)
    return _TO_SMALL.get(kana) or _TO_TYPED.get(kana) or kana


def cycle_mark(kana: str) -> str:
    """The next voicing mark of a kana: ``は``, ``ば``, ``ぱ`` and round again."""
    need_text("kana", kana)
    if kana == "う":
        return "ゔ"
    if kana == "ゔ":
        return "う"
    if len(kana) != 1:
        return kana
    if kana in _VOICED_BASE:
        return _VOICED[_VOICED_BASE.index(kana)]
    if kana in _VOICED:
        base = _VOICED_BASE[_VOICED.index(kana)]
        return _HALF[_HALF_BASE.index(base)] if base in _HALF_BASE else base
    if kana in _HALF:
        return _HALF_BASE[_HALF.index(kana)]
    return kana


def mark_kana_guess(guess: Sequence[str], word: Sequence[str]) -> list[KanaMark]:
    """A mark for each kana of a guess. Both may be strings or sequences of single kana."""
    letters, target = list(guess), list(word)
    out: list[KanaMark | None] = [None] * len(letters)
    used = [False] * len(target)

    def arrows(mark: KanaMarkName, guessed: str, real: str) -> KanaMark:
        return KanaMark(mark, is_small(guessed) != is_small(real), kana_tone(guessed) != kana_tone(real))

    # Green, plain or with its arrow: the same base in this place.
    for at, kana in enumerate(letters[: len(target)]):
        if kana_base(kana) == kana_base(target[at]):
            out[at] = KanaMark("hit") if kana == target[at] else arrows("hit", kana, target[at])
            used[at] = True

    # Orange from what green left, left to right; then yellow for this place's family; then grey.
    near: list[int] = []
    spare: list[str | None] = [None if used[at] else kana for at, kana in enumerate(target)]
    for at, kana in enumerate(letters):
        if out[at] is not None:
            continue
        base = kana_base(kana)
        elsewhere = next(
            (where for where, other in enumerate(target) if not used[where] and kana_base(other) == base), None
        )
        if elsewhere is not None:
            used[elsewhere] = True
            near.append(at)
            out[at] = KanaMark("near")
            continue
        family = kana_family(kana)
        here = kana_family(target[at]) if at < len(target) else None
        out[at] = KanaMark("kin" if family is not None and family == here else "miss")

    # An arrow only where the word has no such kana left just as typed, so those typed exactly are matched first.
    unmatched = []
    for at in near:
        if letters[at] in spare:
            spare[spare.index(letters[at])] = None
        else:
            unmatched.append(at)
    for at in unmatched:
        base = kana_base(letters[at])
        other, real = next(
            (where, each) for where, each in enumerate(spare) if each is not None and kana_base(each) == base
        )
        out[at] = arrows("near", letters[at], real)
        spare[other] = None
    return [mark for mark in out if mark is not None]


def kana_found(guess: Sequence[str], word: Sequence[str]) -> bool:
    """Whether a guess is the word, kana for kana."""
    return list(guess) == list(word)
