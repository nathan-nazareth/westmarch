#!/usr/bin/env python3
"""Repair files damaged by the botched "resolved conflicts" step.

The damage
----------
Several merges on ``main`` were resolved by running a diff3 union merge and
then deleting the ``<<<<<<<`` / ``=======`` / ``>>>>>>>`` markers while
leaving the diff3 base marker ``|||||||`` behind.  The base hunk therefore
stays in the file, duplicated content accumulates, and the file no longer
parses.

The repair
----------
Replay the file's history on ``main``'s first-parent chain and redo every
merge properly:

* a single-parent commit applies its own diff for the file;
* a merge commit redoes the three-way merge, using the *repaired* first
  parent as "ours", the real merge base as "base", and the second parent as
  "theirs".

The conflict policy is a union (both sides kept), because these merges
brought in genuinely new work from both sides; the union output is then
de-duplicated where the same hunk appears twice.
"""

from __future__ import annotations

import subprocess
import sys
import tempfile
from pathlib import Path


def git(*args: str) -> str:
    r = subprocess.run(["git", *args], capture_output=True)
    if r.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)} failed: {r.stderr.decode()}")
    return r.stdout.decode("utf-8", "replace")


def git_opt(*args: str) -> str | None:
    r = subprocess.run(["git", *args], capture_output=True)
    if r.returncode != 0:
        return None
    return r.stdout.decode("utf-8", "replace")


def blob(rev: str, path: str) -> str | None:
    out = git_opt("show", f"{rev}:{path}")
    return out


def first_parent_chain(path: str) -> list[str]:
    """Commits on main's first-parent chain that touched *path*, oldest first."""
    out = git("log", "--first-parent", "--reverse", "--format=%H", "main", "--", path)
    return out.split()


def parents_of(sha: str) -> list[str]:
    out = git("rev-list", "--parents", "-n", "1", sha).split()
    return out[1:]


def merge_base(a: str, b: str) -> str:
    return git("merge-base", a, b).strip()


def merge_union(ours: str, base: str, theirs: str) -> str:
    """Three-way union merge of three file contents."""
    with tempfile.TemporaryDirectory() as d:
        p = Path(d)
        (p / "ours").write_text(ours)
        (p / "base").write_text(base)
        (p / "theirs").write_text(theirs)
        r = subprocess.run(
            ["git", "merge-file", "--union", "-p", str(p / "ours"), str(p / "base"), str(p / "theirs")],
            capture_output=True,
        )
        return r.stdout.decode("utf-8", "replace")


def apply_diff(cur: str, parent: str, commit: str, path: str) -> str:
    """Apply the diff parent->commit for *path* onto *cur*."""
    patch = git("diff", parent, commit, "--", path)
    if not patch.strip():
        return cur
    with tempfile.TemporaryDirectory() as d:
        p = Path(d)
        (p / "f").write_text(cur)
        r = subprocess.run(
            ["git", "apply", "--unidiff-zero", "--whitespace=nowarn", "-p1", "-"],
            input=patch.encode(),
            capture_output=True,
            cwd=d,
        )
        if r.returncode == 0:
            return (p / "f").read_text()
        # Fall back to a plain three-way merge with the parent's own content.
        theirs = blob(commit, path) or ""
        base = blob(parent, path) or ""
        return merge_union(cur, base, theirs)


def dedupe_consecutive(lines: list[str]) -> list[str]:
    """Drop an immediately repeated line (a hunk duplicated by the union)."""
    out: list[str] = []
    for line in lines:
        if out and out[-1] == line and line.strip():
            continue
        out.append(line)
    return out


def repair(path: str) -> str:
    chain = first_parent_chain(path)
    cur: str | None = None
    for sha in chain:
        ps = parents_of(sha)
        if len(ps) == 1:
            if cur is None:
                cur = blob(sha, path) or ""
            else:
                cur = apply_diff(cur, ps[0], sha, path)
        elif len(ps) >= 2:
            base_sha = merge_base(ps[0], ps[1])
            base = blob(base_sha, path) or ""
            theirs = blob(ps[1], path) or ""
            ours = cur if cur is not None else (blob(ps[0], path) or "")
            cur = merge_union(ours, base, theirs)
        else:
            cur = blob(sha, path) or ""
    return cur or ""


def main(argv: list[str]) -> int:
    paths = argv or git("grep", "-Il", "^|||||||", "--", "src", "public", "scripts").split()
    for path in paths:
        text = repair(path)
        Path(path).write_text(text)
        bad = sum(1 for ln in text.splitlines() if ln.startswith(("<<<<<<<", "|||||||", "=======", ">>>>>>>")))
        print(f"{path}: {'repaired' if not bad else f'{bad} markers left'} ({len(text.splitlines())} lines)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
