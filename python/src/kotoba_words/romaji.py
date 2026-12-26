"""Romaji into kana, as it is typed on a keyboard with no Japanese input.

Hepburn and Kunrei both (``shi`` and ``si``), the contracted sounds (``kya``), a doubled consonant for ``っ``, ``n`` or
``nn`` for ``ん``, ``x`` or ``l`` before a small kana, and ``-`` for ``ー``.
"""

from ._data import need_text

_VOWELS = "aiueo"


def _table() -> dict[str, str]:
    rows = {
        "": "あいうえお",
        "k": "かきくけこ",
        "g": "がぎぐげご",
        "s": "さしすせそ",
        "z": "ざじずぜぞ",
        "t": "たちつてと",
        "d": "だぢづでど",
        "n": "なにぬねの",
        "h": "はひふへほ",
        "b": "ばびぶべぼ",
        "p": "ぱぴぷぺぽ",
        "m": "まみむめも",
        "r": "らりるれろ",
    }
    table = {consonant + vowel: kana[at] for consonant, kana in rows.items() for at, vowel in enumerate(_VOWELS)}
    single = (
        "ya や yu ゆ yo よ wa わ wo を vu ゔ shi し chi ち tsu つ fu ふ ji じ "
        "xa ぁ xi ぃ xu ぅ xe ぇ xo ぉ la ぁ li ぃ lu ぅ le ぇ lo ぉ xya ゃ xyu ゅ xyo ょ lya ゃ lyu ゅ lyo ょ "
        "xtsu っ xtu っ ltsu っ ltu っ xwa ゎ lwa ゎ fa ふぁ fi ふぃ fe ふぇ fo ふぉ she しぇ che ちぇ je じぇ"
    ).split()
    table.update(zip(single[::2], single[1::2], strict=True))
    contracted = (
        "ky き gy ぎ sy し zy じ ty ち dy ぢ ny に hy ひ by び py ぴ my み ry り sh し ch ち j じ jy じ cy ち".split()
    )
    for start, kana in zip(contracted[::2], contracted[1::2], strict=True):
        for vowel, small in zip("auo", "ゃゅょ", strict=True):
            table[start + vowel] = kana + small
    return table


_TABLE = _table()
_LONGEST = max(len(key) for key in _TABLE)
_STARTS = frozenset(key[:end] for key in _TABLE for end in range(len(key) + 1))


def read_romaji(typed: str) -> tuple[list[str], str]:
    """The kana of what has been typed, and what is left over: the start of a sound not yet finished.

    >>> read_romaji("sakuk")
    (['さ', 'く'], 'k')
    """
    need_text("typed", typed)
    text = typed.lower()
    kana: list[str] = []
    at = 0
    while at < len(text):
        here = text[at]
        after = text[at + 1 : at + 2]
        if here == "-":
            kana.append("ー")
            at += 1
            continue
        if here == "n" and after:
            if after == "n":
                third = text[at + 2 : at + 3]
                kana.append("ん")
                at += 1 if third and (third in _VOWELS or third == "y") else 2
                continue
            if after not in _VOWELS and after != "y":
                kana.append("ん")
                at += 1
                continue
        doubled = here == after and here not in _VOWELS and here != "n" and "a" <= here <= "z"
        if doubled or (here == "t" and after == "c"):
            kana.append("っ")
            at += 1
            continue
        for length in range(min(_LONGEST, len(text) - at), 0, -1):
            found = _TABLE.get(text[at : at + length])
            if found is not None:
                kana.extend(found)
                at += length
                break
        else:
            rest = text[at:]
            if rest in _STARTS:
                return kana, rest
            at += 1
    return kana, ""


def finish_romaji(typed: str) -> list[str]:
    """The kana when the typist presses Enter: a last ``n`` is ``ん``, anything else unfinished is dropped."""
    kana, rest = read_romaji(typed)
    return [*kana, "ん"] if rest == "n" else kana
