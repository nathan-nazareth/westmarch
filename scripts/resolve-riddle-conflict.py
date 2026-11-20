#!/usr/bin/env python3
"""Resolve an append-at-EOF riddle conflict in data/riddles.md.

Several parallel branches each appended their own "### Riddle 155" to the
end of the file. Merged in sequence, every one of them collides with the
last. This takes the incoming riddle, renumbers it to the next free number,
and appends it after the existing entries.

Usage: python scripts/resolve-riddle-conflict.py <new-number>
"""
import io
import re
import sys

PATH = "data/riddles.md"
CONFLICT = re.compile(
    r"<<<<<<< HEAD\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n", re.S
)
HEADING = re.compile(r"^### Riddle (\d+)\b", re.M)


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    new_number = int(sys.argv[1])

    text = io.open(PATH, encoding="utf-8", newline="").read()
    match = CONFLICT.search(text)
    if not match:
        print("no conflict block found")
        return 1

    head, incoming = match.group(1), match.group(2)

    # The incoming side carries its own heading ("### Riddle 155"); renumber it.
    renamed, count = HEADING.subn(
        f"### Riddle {new_number}", incoming, count=1
    )
    if count != 1:
        print("could not renumber the incoming riddle heading")
        return 1

    # Keep the file's shape: one blank line between the last existing entry
    # and the new one, and a trailing newline at the end.
    head = head.rstrip("\n") + "\n\n"
    renamed = renamed.strip("\n") + "\n"

    merged = text[: match.start()] + head + renamed + text[match.end():]
    io.open(PATH, "w", encoding="utf-8", newline="").write(merged)
    print(f"resolved: incoming riddle renumbered to {new_number}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
