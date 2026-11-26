#!/usr/bin/env python3
"""Repair guide content files whose string literals were broken by hand edits.

Two distinct kinds of damage appear in the Red Book's content files:

1. **Raw quotes inside a gloss.**  A gloss is a double-quoted TypeScript
   string.  Some edits pasted a quotation straight from the books and left
   the inner ``"`` unescaped, so the literal ends early and the rest of the
   prose is parsed as code.  The fix is to escape those quotes (``\\"``),
   which is the convention the rest of the file already uses.

2. **An entry split across physical lines.**  A gloss contains ``\\n\\n``
   paragraph breaks; a hand edit that inserted a *real* newline mid-entry
   breaks the literal across lines.  The fix is to join the lines and
   restore the ``\\n\\n`` escape.

Every entry in these files has the shape::

    ["word", "gloss", "origin", "books"],

``origin`` and ``books`` never contain a quote, so the tail of an entry is
an unambiguous anchor.  The script finds each entry's head and tail, and
repairs only the gloss between them.  It writes nothing it could not fully
understand, so a wrong guess never lands in the book.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

# The tail of an entry: , "origin", "books"]  — origin/books hold no quotes.
TAIL = re.compile(r',\s*"[^"\n]*"\s*,\s*"[^"\n]*"\s*\]')
# An entry starts at the beginning of a line.
HEAD = re.compile(r'^\s*\["', re.M)


def find_tail(text: str, from_pos: int) -> tuple[int, int] | None:
    """Find the end of the entry that starts at *from_pos*.

    Returns (tail_start, tail_end) where tail_start is the offset of the
    ``,`` that precedes the origin field.
    """
    for m in TAIL.finditer(text, from_pos):
        # The entry must end here: only whitespace and the next entry follow.
        after = text[m.end() :]
        rest = after.lstrip()
        if rest.startswith(",") :
            rest = rest[1:].lstrip()
        if not rest.startswith(("[", "]", ";")):
            continue
        return m.start(), m.end()
    return None


def gloss_span(entry: str) -> tuple[int, int] | None:
    """Offsets of the gloss inside one entry's text."""
    # head: ["word",  "gloss"
    m = re.match(r'\s*\[\s*"', entry)
    if not m:
        return None
    i = m.end()
    # end of the word
    while i < len(entry) and entry[i] != '"':
        i += 1
    if i >= len(entry):
        return None
    i += 1
    # , then the opening quote of the gloss
    while i < len(entry) and entry[i] in " \t":
        i += 1
    if i < len(entry) and entry[i] == ",":
        i += 1
    while i < len(entry) and entry[i] in " \t":
        i += 1
    if i >= len(entry) or entry[i] != '"':
        return None
    start = i + 1
    tm = TAIL.search(entry)
    if not tm:
        return None
    return start, tm.start()


def repair_gloss(gloss: str) -> str:
    """Escape raw quotes and restore ``\\n\\n`` for real newlines."""
    out = []
    i = 0
    n = len(gloss)
    while i < n:
        c = gloss[i]
        if c == "\\" and i + 1 < n:
            out.append(gloss[i : i + 2])
            i += 2
            continue
        if c == '"':
            out.append('\\"')
            i += 1
            continue
        if c == "\n":
            out.append("\\n\\n")
            i += 1
            while i < n and gloss[i] == "\n":
                i += 1
            continue
        out.append(c)
        i += 1
    return "".join(out)


def repair_file(path: str) -> int:
    text = Path(path).read_text(encoding="utf-8")
    pieces = []
    prev = 0
    changed = 0
    pos = 0
    while True:
        hm = HEAD.search(text, pos)
        if not hm:
            break
        start = hm.start()
        tail = find_tail(text, hm.end())
        if tail is None:
            pos = hm.end()
            continue
        tail_start, tail_end = tail
        entry = text[start:tail_end]
        span = gloss_span(entry)
        if span is None:
            pos = tail_end
            continue
        gstart, gend = span
        gloss = entry[gstart:gend]
        fixed = repair_gloss(gloss)
        if fixed != gloss:
            changed += 1
            entry = entry[:gstart] + fixed + entry[gend:]
            text = text[:start] + entry + text[tail_end:]
            tail_end = start + len(entry)
        pieces.append(text[prev:start])
        pieces.append(entry)
        prev = tail_end
        pos = tail_end
    pieces.append(text[prev:])
    Path(path).write_text("".join(pieces), encoding="utf-8")
    print(f"{path}: repaired {changed} entr{'y' if changed == 1 else 'ies'}")
    return changed


def main(argv: list[str]) -> int:
    for path in argv:
        repair_file(path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
