"""The score of a round."""

import math
from collections.abc import Sequence
from dataclasses import dataclass

from ._data import need_int, need_text
from .kana import kana_base, mark_kana_guess
from .marks import mark_guess

_PLACED, _ELSEWHERE, _ROW_LEFT = 10, 4, 25
_SPEED_MOST, _SPEED_FREE_MS, _SPEED_STEP_MS = 50, 60_000, 6_000
_KANA_COLUMN = 1


@dataclass(frozen=True)
class WordScore:
    """The parts of a round's score, and their sum."""

    #: For each letter put in its place, more the earlier it was.
    placed: int
    #: For each letter found but never placed.
    elsewhere: int
    #: For finding the word, and for each row left over.
    found: int
    #: For finding it quickly.
    speed: int
    total: int


@dataclass(frozen=True)
class KanaScore(WordScore):
    """The score of a kana round, which also pays for a column named by a yellow mark."""

    column: int


def _finish(size: int, guesses: Sequence[str], word: str, rows: int, elapsed_ms: float) -> tuple[int, int]:
    """The points for finding the word, and for speed."""
    if word not in guesses:
        return 0, 0
    if math.isnan(elapsed_ms):
        raise ValueError("elapsed_ms is not a number")
    found = _PLACED * size * rows + _ROW_LEFT * (rows - 1 - list(guesses).index(word))
    late = max(0, elapsed_ms - _SPEED_FREE_MS)
    speed = 0 if math.isinf(late) else max(0, _SPEED_MOST - math.floor(late / _SPEED_STEP_MS))
    return found, speed


def word_score(hidden: str, guesses: Sequence[str], rows: int, elapsed_ms: float) -> WordScore:
    """The score of a round in English, French or German.

    ``rows`` is how many guesses the round allows and ``elapsed_ms`` the time it took, in milliseconds.
    """
    need_text("hidden", hidden)
    need_int("rows", rows)
    if isinstance(guesses, str):
        raise TypeError("guesses must be a list of words, not one str")
    if not isinstance(elapsed_ms, (int, float)):
        raise TypeError(f"elapsed_ms must be a number, not {type(elapsed_ms).__name__}")
    letters = list(hidden)
    marks = [mark_guess(guess, hidden) for guess in guesses]

    def weight(row: int) -> int:
        return rows - row

    def mark_at(row: int, at: int) -> str | None:
        return marks[row][at] if at < len(marks[row]) else None

    # Each place, at the first guess that put its letter there.
    placed_at = [
        next((row for row in range(len(marks)) if mark_at(row, at) == "hit"), -1) for at in range(len(letters))
    ]
    placed = sum(_PLACED * weight(row) for row in placed_at if row != -1)

    # Each letter found elsewhere and never placed. A letter twice in the word is two letters: the second is found at
    # the first guess that showed it twice. Those already placed are counted first, so a letter is paid once.
    elsewhere = 0
    for letter in dict.fromkeys(letters):
        in_word = letters.count(letter)
        placed_count = sum(1 for at, each in enumerate(letters) if each == letter and placed_at[at] != -1)
        shown = [
            sum(1 for at, each in enumerate(guess) if each == letter and mark_at(row, at) != "miss")
            for row, guess in enumerate(guesses)
        ]
        for nth in range(placed_count + 1, in_word + 1):
            first = next((row for row, count in enumerate(shown) if count >= nth), None)
            if first is not None:
                elsewhere += _ELSEWHERE * weight(first)

    # The length is JavaScript's, which counts a character outside the first plane twice.
    size = len(hidden.encode("utf-16-le", "surrogatepass")) // 2
    found, speed = _finish(size, guesses, hidden, rows, elapsed_ms)
    return WordScore(placed, elsewhere, found, speed, placed + elsewhere + found + speed)


def kana_score(word: str, guesses: Sequence[str], rows: int, elapsed_ms: float) -> KanaScore:
    """The score of a round in kana. A guess shorter than the word is refused."""
    need_text("word", word)
    need_int("rows", rows)
    if isinstance(guesses, str):
        raise TypeError("guesses must be a list of words, not one str")
    if not isinstance(elapsed_ms, (int, float)):
        raise TypeError(f"elapsed_ms must be a number, not {type(elapsed_ms).__name__}")
    target = list(word)
    played = [list(guess) for guess in guesses]
    if any(len(guess) < len(target) for guess in played):
        raise ValueError("a guess is shorter than the word")
    marks = [mark_kana_guess(guess, target) for guess in played]

    def weight(row: int) -> int:
        return rows - row

    def plain(row: int, at: int) -> bool:
        mark = marks[row][at]
        return mark.mark == "hit" and not mark.wrong_size and not mark.wrong_mark

    placed_at = [next((row for row in range(len(marks)) if plain(row, at)), -1) for at in range(len(target))]
    placed = sum(_PLACED * weight(row) for row in placed_at if row != -1)

    # Found another way, counted per base as English counts a doubled letter: those placed are paid first.
    elsewhere = 0
    otherwise: set[int] = set()
    for base in dict.fromkeys(kana_base(kana) for kana in target):
        places = [at for at, kana in enumerate(target) if kana_base(kana) == base]
        unplaced = [at for at in places if placed_at[at] == -1]
        placed_count = len(places) - len(unplaced)
        shown = [
            sum(
                1 for at, kana in enumerate(guess) if kana_base(kana) == base and marks[row][at].mark in ("hit", "near")
            )
            for row, guess in enumerate(played)
        ]
        for index, place in enumerate(unplaced):
            first = next((row for row, count in enumerate(shown) if count >= placed_count + index + 1), None)
            if first is not None:
                elsewhere += _ELSEWHERE * weight(first)
                otherwise.add(place)

    # A column named by a yellow, for a place found no other way.
    column = 0
    for at in range(len(target)):
        if placed_at[at] != -1 or at in otherwise:
            continue
        first = next((row for row, each in enumerate(marks) if each[at].mark == "kin"), None)
        if first is not None:
            column += _KANA_COLUMN * weight(first)

    found, speed = _finish(len(target), guesses, word, rows, elapsed_ms)
    total = placed + elsewhere + column + found + speed
    return KanaScore(placed, elsewhere, found, speed, total, column)
