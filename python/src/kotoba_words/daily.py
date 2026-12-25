"""A word a day: the same word for everybody who asks for the same day.

The words are dealt like a shuffled pack: every word comes up once before any comes up again. The day alone picks the
place in the pack, so no state is kept. A list that gains or loses a word deals another pack, so pin the package's
version, or keep your own copy of the list, for a word that stays put.
"""

import re
from collections.abc import Sequence
from datetime import date, datetime, timezone, tzinfo
from functools import lru_cache
from zoneinfo import ZoneInfo

from ._data import need_int, need_text, units

_MASK = 0xFFFFFFFF
_EPOCH = date(1970, 1, 1).toordinal()
# The whole list is shuffled in memory, so a huge count would take all of it.
_MOST_WORDS = 10_000_000
_DAY = re.compile(r"([0-9]{4})-([0-9]{2})-([0-9]{2})")


def day_key(moment: date | datetime | None = None, zone: str | tzinfo | None = None) -> str:
    """The day of a moment as ``YYYY-MM-DD``, in UTC unless a time zone is named. Now, if no moment is given.

    A ``date`` is already a day and is written as it is. A ``datetime`` must say its own time zone. A zone named by a
    string needs the system's time zone data: on Windows, install ``kotoba-words[tz]``. A name there is
    no zone for raises ``zoneinfo.ZoneInfoNotFoundError``.
    """
    if moment is not None and not isinstance(moment, date):
        raise TypeError(f"moment must be a date or a datetime, not {type(moment).__name__}")
    if zone is not None and not isinstance(zone, (str, tzinfo)):
        raise TypeError(f"zone must be a str or a tzinfo, not {type(zone).__name__}")
    if moment is None:
        moment = datetime.now(timezone.utc)
    if not isinstance(moment, datetime):
        return moment.isoformat()
    if moment.utcoffset() is None:
        raise ValueError("the datetime has no time zone")
    where = timezone.utc if zone is None or zone == "UTC" else ZoneInfo(zone) if isinstance(zone, str) else zone
    try:
        return moment.astimezone(where).date().isoformat()
    except OverflowError:
        raise ValueError("the day is outside the years a date can hold") from None


def day_number(day: str | date) -> int:
    """The days from 1970-01-01 to a day, which may be a ``date`` or a ``YYYY-MM-DD`` string."""
    if isinstance(day, date):
        return date(day.year, day.month, day.day).toordinal() - _EPOCH
    need_text("day", day)
    match = _DAY.fullmatch(day)
    if match:
        year, month, number = (int(part) for part in match.groups())
        try:
            # The year 0 is a day too, though datetime has none: the calendar repeats every 400 years, 146,097 days.
            at = date(year or 400, month, number).toordinal() - _EPOCH
            return at if year else at - 146_097
        except ValueError:
            pass
    raise ValueError(f"{day!r} is not a day written YYYY-MM-DD")


def is_day_key(text: object) -> bool:
    """Whether something is a real day written ``YYYY-MM-DD``."""
    if not isinstance(text, str):
        return False
    try:
        day_number(text)
    except ValueError:
        return False
    return True


@lru_cache(maxsize=16)
def _pack(count: int, cycle: int, salt: str) -> list[int]:
    state = 0x811C9DC5
    for unit in units(f"{salt}|{count}|{cycle}"):
        state = ((state ^ ord(unit)) * 0x01000193) & _MASK
    pack = list(range(count))
    for i in range(count - 1, 0, -1):
        state = (state + 0x6D2B79F5) & _MASK
        t = state
        t = ((t ^ (t >> 15)) * (t | 1)) & _MASK
        t ^= (t + ((t ^ (t >> 7)) * (t | 61))) & _MASK
        j = int((t ^ (t >> 14)) / 4294967296 * (i + 1))
        pack[i], pack[j] = pack[j], pack[i]
    return pack


def daily_index(count: int, day: str | date, salt: str = "") -> int:
    """The place in a list of ``count`` words that belongs to a day."""
    need_int("count", count)
    need_text("salt", salt)
    if count < 1:
        raise ValueError("there are no words to pick from")
    if count > _MOST_WORDS:
        raise ValueError(f"count must be at most {_MOST_WORDS:,}")
    number = day_number(day)
    cycle = number // count
    return _pack(count, cycle, salt)[number - cycle * count]


def daily_word(
    words: Sequence[str],
    day: str | date | datetime | None = None,
    *,
    salt: str = "",
    zone: str | tzinfo | None = None,
) -> str:
    """The word of a day.

    ``day`` is a ``YYYY-MM-DD`` string, a ``date``, or a moment read in ``zone``; today if omitted.
    ``salt`` gives another game its own order of the same words.
    """
    if isinstance(words, str) or not isinstance(words, Sequence):
        raise TypeError("words must be a list of words")
    key = day if isinstance(day, str) else day_key(day, zone)
    return words[daily_index(len(words), key, salt)]
