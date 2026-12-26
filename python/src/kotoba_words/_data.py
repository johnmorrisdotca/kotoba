"""The data files, written from the JavaScript package's source. Each is read once, when first asked for."""

import json
from functools import cache
from importlib import resources
from typing import Any


@cache
def read(name: str) -> Any:
    """The data file of this name."""
    return json.loads(
        resources.files(__package__).joinpath("data").joinpath(f"{name}.json").read_text(encoding="utf-8")
    )


# What JavaScript counts as white space, which is not quite what str.strip() does.
SPACE = (
    "\t\n\v\f\r \xa0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a"
    "\u2028\u2029\u202f\u205f\u3000\ufeff"
)


def units(text: str) -> list[str]:
    """The characters of a string as JavaScript counts them, so that a character outside the first plane is two."""
    if not text or max(text) <= "\uffff":
        return list(text)
    data = text.encode("utf-16-le", "surrogatepass")
    return [chr(data[at] | data[at + 1] << 8) for at in range(0, len(data), 2)]


def need_text(name: str, value: object) -> None:
    if not isinstance(value, str):
        raise TypeError(f"{name} must be a str, not {type(value).__name__}")


def need_int(name: str, value: object) -> None:
    if not isinstance(value, int):
        raise TypeError(f"{name} must be an int, not {type(value).__name__}")
