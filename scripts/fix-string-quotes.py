#!/usr/bin/env python3
"""Repair double-quoted TS strings whose inner quotes were left unescaped.

Some commits rewrote guide glosses with raw ``"`` inside a double-quoted
TypeScript string literal.  The literal then ends early and the rest of the
prose is parsed as code, so the file no longer compiles.

The TypeScript compiler reports the error one column *past* the quote that
ended the literal early, so the fix is to escape that quote and ask again.
Rounds repeat until the file parses.  Quotes that were already escaped are
left untouched, which keeps the file's existing convention (quotations
inside a gloss are written ``\\"``).
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ERROR_LINE = re.compile(r"^(?P<file>.+)\((?P<line>\d+),(?P<col>\d+)\): error TS(?P<code>\d+):")
PARSE_CODES = {"1005", "1109", "1434", "1128", "1131", "1003", "1136"}


def compiler_errors() -> list[tuple[str, int, int, str]]:
    r = subprocess.run(
        ["npx", "tsc", "--noEmit", "--pretty", "false"],
        capture_output=True,
        text=True,
    )
    out = []
    for line in r.stdout.splitlines():
        m = ERROR_LINE.match(line)
        if not m:
            continue
        if m.group("code") not in PARSE_CODES:
            continue
        out.append((m.group("file"), int(m.group("line")), int(m.group("col")), line))
    return out


def quote_before(text: str, index: int) -> int | None:
    """Index of the nearest unescaped ``"`` at or before *index*."""
    i = index
    while i >= 0:
        if text[i] == '"':
            # count the backslashes immediately before it
            j = i - 1
            slashes = 0
            while j >= 0 and text[j] == "\\":
                slashes += 1
                j -= 1
            if slashes % 2 == 0:
                return i
        i -= 1
    return None


def fix(path: str, rounds: int = 400) -> int:
    for _ in range(rounds):
        errs = [e for e in compiler_errors() if e[0] == path]
        if not errs:
            print(f"{path}: parses clean")
            return 0
        # The earliest error is the first premature terminator.
        _f, ln, col, _raw = min(errs, key=lambda e: (e[1], e[2]))
        lines = Path(path).read_text(encoding="utf-8").split("\n")
        if ln - 1 >= len(lines):
            print(f"{path}: bad error position {ln}")
            return 1
        line = lines[ln - 1]
        idx = quote_before(line, col - 2)
        if idx is None:
            print(f"{path}: no quote found near {ln}:{col} -> {line[max(0,col-60):col+40]!r}")
            return 1
        lines[ln - 1] = line[:idx] + '\\"' + line[idx + 1:]
        Path(path).write_text("\n".join(lines), encoding="utf-8")
    print(f"{path}: still failing after {rounds} rounds")
    return 1


def main(argv: list[str]) -> int:
    rc = 0
    for path in argv:
        rc |= fix(path)
    return rc


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
