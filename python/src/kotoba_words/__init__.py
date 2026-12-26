"""Kotoba 言葉: word lists and word-game rules in English, French, German and Japanese.

This is the Python version of the npm package ``@johnmorrisdotca/kotoba``, published on PyPI as ``kotoba-words``. It is
not one of the other projects called kotoba.
"""

from .daily import daily_index, daily_word, day_key, day_number, is_day_key
from .kana import (
    KanaMark,
    cycle_mark,
    is_small,
    kana_base,
    kana_family,
    kana_found,
    kana_tone,
    mark_kana_guess,
    toggle_size,
)
from .lists import LANGUAGES, SIZES, Language, WordList, word_list
from .marks import KEYBOARD_ROWS, LetterMark, mark_guess
from .phrases import (
    Idiom,
    PopWord,
    Saying,
    ShiritoriWord,
    Tag,
    english_meaning,
    idioms,
    pop_guesses,
    pop_words,
    proverbs,
    search,
    shiritori_words,
    tags,
    yojijukugo,
)
from .romaji import finish_romaji, read_romaji
from .score import KanaScore, WordScore, kana_score, word_score
from .shiritori import ShiritoriPlay, ShiritoriRules

__version__ = "0.1.0"

__all__ = [
    "KEYBOARD_ROWS",
    "LANGUAGES",
    "SIZES",
    "Idiom",
    "KanaMark",
    "KanaScore",
    "Language",
    "LetterMark",
    "PopWord",
    "Saying",
    "ShiritoriPlay",
    "ShiritoriRules",
    "ShiritoriWord",
    "Tag",
    "WordList",
    "WordScore",
    "cycle_mark",
    "daily_index",
    "daily_word",
    "day_key",
    "day_number",
    "english_meaning",
    "finish_romaji",
    "idioms",
    "is_day_key",
    "is_small",
    "kana_base",
    "kana_family",
    "kana_found",
    "kana_score",
    "kana_tone",
    "mark_guess",
    "mark_kana_guess",
    "pop_guesses",
    "pop_words",
    "proverbs",
    "read_romaji",
    "search",
    "shiritori_words",
    "tags",
    "toggle_size",
    "word_list",
    "word_score",
    "yojijukugo",
]
