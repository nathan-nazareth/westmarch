#!/usr/bin/env python3
"""Replace the two broken dictionary entries with correct, parseable versions."""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path


def get_good_prose(word: str) -> str:
    out = subprocess.run(
        ["git", "show", "b32ad8c^:src/content/guide/dictionary.ts"],
        capture_output=True,
        text=True,
    ).stdout
    for i, l in enumerate(out.split("\n")):
        if l.strip().startswith('["' + word + '"'):
            a = l
            j = i
            while not a.rstrip().endswith("],"):
                j += 1
                a += "\n" + out.split("\n")[j]
            # Extract gloss body: between the 2nd quote-pair and the origin field
            h = re.search(r'^\s*\["' + re.escape(word) + r'", "', a)
            t = re.search(r',\s*"[^"]*"\s*,\s*"[^"]*"\s*\]', a)
            if h and t:
                return a[h.end():t.start()].replace("\\n", "\n").replace('\\"', '"')
    raise SystemExit(f"word {word!r} not found in good base")


def encode(prose: str) -> str:
    out = []
    for ch in prose:
        if ch == "\\":
            out.append("\\\\")
        elif ch == '"':
            out.append('\\"')
        elif ch == "\n":
            out.append("\\n\\n")
        else:
            out.append(ch)
    return "".join(out)


def build_silmarils() -> str:
    p = get_good_prose("Silmarils, the")
    i1 = p.find("years 1449 and 1450 of the Trees")
    p = p[: i1 + len("years 1449 and 1450 of the Trees")] + ' (*Morgoth\'s Ring*, "Annals of Aman")' + p[i1 + len("years 1449 and 1450 of the Trees") :]
    i2 = p.find("year 1495 of the Trees")
    p = p[: i2 + len("year 1495 of the Trees")] + ' (*Morgoth\'s Ring*, "Annals of Aman")' + p[i2 + len("year 1495 of the Trees") :]
    return encode(p)


def build_niphredil() -> str:
    p = get_good_prose("niphredil")
    p = p.replace("Of the Sindar", "Of the Birth of Lúthien")
    p = p.replace("Though ", "")
    i = p.find("Sleep of Yavanna,")
    if i >= 0:
        p = p[: i + len("Sleep of Yavanna")] + ";" + p[i + len("Sleep of Yavanna,") :]
    p = p.replace("on the Shadow", "upon the Shadow")
    p = p.replace("on the Twilight", "upon the Twilight")
    return encode(p)


def replace_entry_in_lines(lines: list[str], word: str, new_gloss_body: str) -> list[str]:
    for i, line in enumerate(lines):
        stripped = line.lstrip()
        if not stripped.startswith('["' + word + '"'):
            continue
        # Accumulate multi-line entries
        acc = line
        j = i
        while not acc.rstrip().endswith("],"):
            j += 1
            acc += "\n" + lines[j]
        # Find head and tail in the accumulated entry
        h = re.search(r'^\s*\["' + re.escape(word) + r'", "', acc)
        t = re.search(r',\s*"[^"]*"\s*,\s*"[^"]*"\s*\]', acc)
        if not h or not t:
            print(f"  cannot parse entry {word!r} at line {i+1}")
            continue
        # Reconstruct: head + new_gloss + tail
        new_acc = acc[:h.end()] + new_gloss_body + acc[t.start():]
        lines[i:j+1] = [new_acc]
        print(f"  replaced line {i+1} (was {j-i+1} physical lines)")
        return lines
    raise SystemExit(f"entry {word!r} not found in current file")


def main(argv: list[str]) -> int:
    path = Path(argv[0])
    lines = path.read_text(encoding="utf-8").split("\n")

    lines = replace_entry_in_lines(lines, "Silmarils, the", build_silmarils())
    print("Silmarils, the: done")
    lines = replace_entry_in_lines(lines, "niphredil", build_niphredil())
    print("niphredil: done")

    path.write_text("\n".join(lines), encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))