#!/usr/bin/env python3
"""Recover clean copies of files damaged by botched merge resolutions.

The botched resolutions stripped the ``<<<<<<<`` / ``=======`` / ``>>>>>>>``
conflict markers but left the diff3 ``|||||||`` base markers behind, together
with the duplicated base/theirs hunks.  Every damaged file therefore has a
correct twin somewhere in the ref graph: the same file on a branch that was
never merged badly.

This script scores every clean blob of the file against the damaged HEAD blob
by how many of HEAD's unique content lines it covers, and reports the winner.
"""

import subprocess
import sys
from pathlib import Path

MARKERS = ("<<<<<<<", "|||||||", "=======", ">>>>>>>")


def git(*args: str, binary: bool = False):
    r = subprocess.run(["git", *args], capture_output=True)
    if r.returncode != 0:
        return None
    return r.stdout if binary else r.stdout.decode("utf-8", "replace")


def all_refs() -> list[str]:
    out = git("for-each-ref", "--format=%(refname)", "refs/heads", "refs/remotes")
    return [r for r in (out or "").splitlines() if r]


def blob_for(ref: str, path: str) -> str | None:
    out = git("rev-parse", "--verify", "--quiet", f"{ref}:{path}")
    if not out:
        return None
    return out.strip()


def read_blob(sha: str) -> str:
    return git("cat-file", "blob", sha) or ""


def is_corrupt(text: str) -> bool:
    for line in text.splitlines():
        if line.startswith(MARKERS):
            return True
    return False


def tokens(text: str) -> set[str]:
    """Unique, meaningful content lines of a file."""
    out = set()
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith(MARKERS):
            continue
        out.add(s)
    return out


def score(candidate: str, head_tokens: set[str]) -> tuple[float, int]:
    cand_tokens = tokens(candidate)
    if not head_tokens:
        return 0.0, 0
    covered = len(head_tokens & cand_tokens)
    return covered / len(head_tokens), covered


def main(paths: list[str]) -> int:
    refs = all_refs()
    for path in paths:
        head = git("show", f"HEAD:{path}")
        if head is None:
            print(f"{path}: not in HEAD")
            continue
        if not is_corrupt(head):
            print(f"{path}: already clean")
            continue
        head_tokens = tokens(head)
        shas = {}
        for ref in refs:
            sha = blob_for(ref, path)
            if sha:
                shas.setdefault(sha, []).append(ref)
        best = None
        for sha, owner_refs in shas.items():
            text = read_blob(sha)
            if is_corrupt(text):
                continue
            sc, covered = score(text, head_tokens)
            cand = (sc, covered, sha, owner_refs, text)
            if best is None or (cand[0], cand[1]) > (best[0], best[1]):
                best = cand
        if best is None:
            print(f"{path}: NO CLEAN COPY FOUND")
            continue
        sc, covered, sha, owner_refs, _ = best
        missing = len(head_tokens) - covered
        print(
            f"{path}: best={sha[:10]} coverage={sc:.1%} ({covered}/{len(head_tokens)} lines, "
            f"{missing} missing) refs={owner_refs[:3]}"
        )
    return 0


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        args = git("grep", "-Il", "^|||||||", "--", "src", "public", "scripts", "data") or ""
        args = args.split()
    main(args)
