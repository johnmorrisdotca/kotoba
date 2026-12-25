"""Kotoba beside other packages for the same jobs.

Needs: pip install kotoba-words jaconv "wordfreq[cjk]" english-words
"""

import importlib.metadata as metadata
import subprocess
import sys
import time
from collections.abc import Callable

import jaconv
import wordfreq
from english_words import get_english_words_set

import kotoba_words


def first_answer(code: str) -> float:
    """Seconds from a cold start to the first answer, the quickest of five."""
    script = f"import time\nstart = time.perf_counter()\n{code}\nprint(time.perf_counter() - start)"
    return min(float(subprocess.check_output([sys.executable, "-c", script], text=True)) for _ in range(5))


def rate(function: Callable[[str], object], inputs: list[str]) -> int:
    """Calls a second."""
    start = time.perf_counter()
    for _ in range(20):
        for one in inputs:
            function(one)
    return int(round(20 * len(inputs) / (time.perf_counter() - start), -3))


def size(*names: str) -> float:
    """Installed megabytes of these distributions."""
    total = 0
    for name in names:
        total += sum(path.locate().stat().st_size for path in metadata.files(name) or [] if path.locate().is_file())
    return round(total / 1e6, 1)


readings = sorted({word for n in (3, 4, 5) for word in kotoba_words.word_list("ja", n).answers})
typed = [jaconv.kana2alphabet(word) for word in readings]
for name, convert in (
    ("kotoba-words", lambda text: "".join(kotoba_words.finish_romaji(text))),
    ("jaconv", jaconv.alphabet2kana),
):
    back = sum(convert(text) == word for text, word in zip(typed, readings, strict=True))
    print(f"{name} romaji back to the reading: {back} of {len(readings)}, {rate(convert, typed)} a second")
everyday = {
    "konnichiha": "こんにちは",
    "shinbun": "しんぶん",
    "matcha": "まっちゃ",
    "gakkou": "がっこう",
    "kyou": "きょう",
    "tenki": "てんき",
    "hon'ya": "ほんや",
    "kin'en": "きんえん",
    "si ti tu hu zi": "し ち つ ふ じ",
}
for name, convert in (
    ("kotoba-words", lambda text: "".join(kotoba_words.finish_romaji(text))),
    ("jaconv", jaconv.alphabet2kana),
):
    got = {text: convert(text) for text in everyday}
    wrong = {text: kana for text, kana in got.items() if kana.replace(" ", "") != everyday[text].replace(" ", "")}
    print(f"{name} typed words right: {len(everyday) - len(wrong)} of {len(everyday)}; wrong: {wrong}")

web2 = get_english_words_set(["web2"], lower=True, alpha=True)
for length in (4, 5, 6):
    ours = kotoba_words.word_list("en", length).allowed
    freq = {w for w in wordfreq.top_n_list("en", 10**7) if len(w) == length and w.isascii() and w.isalpha()}
    theirs = {w for w in web2 if len(w) == length}
    print(f"English words of {length} letters: kotoba {len(ours)}, wordfreq {len(freq)}, english-words {len(theirs)}")
for language in ("en", "fr", "de", "ja"):
    print(language, "wordfreq words:", len(wordfreq.top_n_list(language, 10**7)))
print("wordfreq languages:", len(wordfreq.available_languages()))

OURS = "import kotoba_words\n'crane' in kotoba_words.word_list('en', 5)"
FREQ = "import wordfreq\nwordfreq.zipf_frequency('crane', 'en')"
WEB2 = "from english_words import get_english_words_set as g\n'crane' in g(['web2'], lower=True)"
NEEDS = ("wordfreq", "ftfy", "langcodes", "locate", "msgpack", "regex", "wcwidth")

print("first English list:", first_answer(OURS))
print("first wordfreq answer:", first_answer(FREQ))
print("first english-words answer:", first_answer(WEB2))
print("installed MB: kotoba-words", size("kotoba-words"))
print("installed MB: jaconv", size("jaconv"))
print("installed MB: wordfreq and what it needs", size(*NEEDS))
print("installed MB: english-words", size("english-words"))
