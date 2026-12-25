"""What the Python package does beyond matching the JavaScript one."""

import hashlib
import json
import random
import re
import zlib
from collections.abc import Callable
from datetime import date, datetime, timedelta, timezone
from fnmatch import fnmatch
from importlib import metadata, resources
from pathlib import Path

import pytest

import kotoba_words as k
from kotoba_words import shiritori


def test_a_list_is_read_once() -> None:
    assert k.word_list("en", 5) is k.word_list("en", 5)
    assert "crane" in k.word_list("en", 5)
    assert "zzzzz" not in k.word_list("en", 5)


@pytest.mark.parametrize(("language", "size"), [("en", 3), ("ja", 6), ("es", 5)])
def test_a_list_there_is_not(language: str, size: int) -> None:
    with pytest.raises(ValueError):
        k.word_list(language, size)  # type: ignore[arg-type]


def test_every_word_comes_up_once_in_a_cycle() -> None:
    words = [str(n) for n in range(50)]
    start = date(1970, 1, 1) + timedelta(days=50 * 400)
    assert sorted(k.daily_word(words, start + timedelta(days=n)) for n in range(50)) == sorted(words)


def test_dates_and_moments() -> None:
    moment = datetime(2026, 1, 1, 20, tzinfo=timezone.utc)
    assert k.day_key(moment) == "2026-01-01"
    assert k.day_key(moment, timezone(timedelta(hours=9))) == "2026-01-02"
    assert k.day_key(date(2026, 3, 4)) == "2026-03-04"
    assert len(k.day_key()) == 10
    with pytest.raises(ValueError):
        k.day_key(datetime(2026, 1, 1))


def test_wrong_input_is_refused() -> None:
    with pytest.raises(ValueError):
        k.daily_word([], "2026-01-01")
    with pytest.raises(ValueError):
        k.day_number("2026-02-30")
    with pytest.raises(ValueError):
        k.kana_score("さくら", ["さ"], 6, 0)
    with pytest.raises(ValueError):
        k.pop_words(8)
    with pytest.raises(ValueError):
        k.pop_guesses(5)
    with pytest.raises(TypeError):
        k.search(["plain"], "a")  # type: ignore[type-var]


def test_no_input_breaks_marking_or_typing() -> None:
    source = random.Random(1)
    letters = "abnst-xyがっ\U0001f600 "
    for _ in range(3000):
        one, two = ("".join(source.choices(letters, k=source.randrange(8))) for _ in range(2))
        k.mark_guess(one, two)
        k.mark_kana_guess(one, two)
        k.read_romaji(one)
        shiritori.play([one], two)


def test_pop_guesses() -> None:
    assert k.pop_guesses(3)
    assert k.pop_guesses(7)


def test_edges_are_refused_or_harmless() -> None:
    assert k.kana_family("") is None
    assert len({*k.tags()}) == len(k.tags())
    with pytest.raises(ValueError):
        k.word_score("crane", ["crane"], 6, float("nan"))
    with pytest.raises(ValueError):
        k.day_key(datetime(9999, 12, 31, 23, tzinfo=timezone.utc), timezone(timedelta(hours=9)))


def _data_fingerprint() -> str:
    """The data itself, without the notices."""
    data = {}
    for one in sorted((resources.files("kotoba_words") / "data").iterdir(), key=lambda path: path.name):
        if one.name.endswith(".json"):
            held = json.loads(one.read_text(encoding="utf-8"))
            held.pop("notice")
            data[one.name] = held
    return hashlib.sha256(
        json.dumps(data, ensure_ascii=False, sort_keys=True).encode("utf-8", "surrogatepass")
    ).hexdigest()[:16]


def test_the_data_is_the_data_of_this_version() -> None:
    """Fails when the data has changed since this version was recorded, so that PyPI does not fall behind npm."""
    changelog = (Path(__file__).parents[1] / "CHANGELOG.md").read_text(encoding="utf-8")
    section = changelog.split(f"\n## {k.__version__}\n")[1].split("\n## ")[0]
    assert f"`{_data_fingerprint()}`" in section, (
        f"The data is not the data of {k.__version__}. Set a new version in python/pyproject.toml and "
        "python/src/kotoba_words/__init__.py, add its section to python/CHANGELOG.md with the line "
        f"Data / データ: `{_data_fingerprint()}`, and after it is on main tag python-v<version>."
    )


def test_everything_the_notice_names_is_installed() -> None:
    distribution = "kotoba-words"
    files = [str(one) for one in metadata.files(distribution) or []]
    (notice,) = [one for one in metadata.files(distribution) or [] if str(one).endswith("licenses/NOTICE.md")]
    text = notice.read_text(encoding="utf-8")
    beside = str(notice).removesuffix("NOTICE.md")
    for link in re.findall(r"\]\(([^)]+)\)", text):
        if not link.startswith("https://"):
            assert any(one.startswith(beside + link) for one in files), link
    for path in re.findall(r"`(kotoba_words/[^`]+)`", text):
        assert any(fnmatch(one, path + "*") for one in files), path
    assert not re.findall(r"src/|dist/|scripts/|\.ts\b|demo|node ", text)


def test_no_data_notice_names_a_file_of_the_repository() -> None:
    for one in (resources.files("kotoba_words") / "data").iterdir():
        if one.name.endswith((".json", ".z")):
            raw = one.read_bytes()
            text = (zlib.decompress(raw) if one.name.endswith(".z") else raw).decode("utf-8", "surrogatepass")
            notice = json.loads(text)["notice"] if text.startswith("{") else text.split("\n", 1)[0]
            assert notice and not re.findall(r"src/|scripts/|\.ts\b|\.github", notice), one.name


@pytest.mark.parametrize(
    "call",
    [
        lambda: k.word_list("en", "5"),
        lambda: k.day_key("2026-01-01"),
        lambda: k.day_number(5),
        lambda: k.daily_index(5.0, "2026-01-01"),
        lambda: k.daily_word("abc", "2026-01-01"),
        lambda: k.mark_guess(None, "crane"),
        lambda: k.word_score("crane", "crane", 6, 0),
        lambda: k.kana_score("ねこ", ["ねこ"], 6, None),
        lambda: k.kana_base(5),
        lambda: k.toggle_size(None),
        lambda: k.read_romaji(5),
        lambda: k.english_meaning(5),
        lambda: k.pop_words(3.0),
        lambda: k.search(k.proverbs(), None),
        lambda: shiritori.play("しりとり", "りんご"),
    ],
)
def test_a_wrong_type_is_a_type_error(call: Callable[[], object]) -> None:
    with pytest.raises(TypeError):
        call()


@pytest.mark.parametrize(
    "call",
    [
        lambda: k.word_list("es", 5),
        lambda: k.daily_index(10**12, "2026-01-01"),
        lambda: k.search(k.proverbs(), "", tag="no-such-tag"),
        lambda: shiritori.ShiritoriRules(voicing="keep"),
        lambda: shiritori.ShiritoriRules(long_vowel="after"),
    ],
)
def test_a_wrong_value_is_a_value_error(call: Callable[[], object]) -> None:
    with pytest.raises(ValueError):
        call()
