"""Marking a guess, the rule of the five-letter word games."""

from typing import Literal

from ._data import need_text, units

LetterMark = Literal["hit", "near", "miss"]

#: The keyboard rows of each game.
KEYBOARD_ROWS: dict[str, tuple[str, ...]] = {
    "en": ("qwertyuiop", "asdfghjkl", "zxcvbnm"),
    "fr": ("azertyuiop", "qsdfghjklm", "wxcvbn"),
    "de": ("qwertzuiopü", "asdfghjklöä", "yxcvbnm"),
    "pop": ("qwertyuiop", "asdfghjkl", "zxcvbnm"),
}


def mark_guess(guess: str, hidden: str) -> list[LetterMark]:
    """A mark for each letter of a guess.

    ``hit`` is a letter in its place, ``near`` a letter the hidden word has elsewhere, and ``miss`` a letter it does not
    have, or has fewer times than the guess.
    """
    need_text("guess", guess)
    need_text("hidden", hidden)
    letters, target = units(guess), units(hidden)
    marks: list[LetterMark] = ["miss"] * len(letters)
    left: dict[str, int] = {}
    for at, letter in enumerate(target):
        if at < len(letters) and letters[at] == letter:
            marks[at] = "hit"
        else:
            left[letter] = left.get(letter, 0) + 1
    for at, letter in enumerate(letters):
        if marks[at] != "hit" and left.get(letter, 0) > 0:
            marks[at] = "near"
            left[letter] -= 1
    return marks
