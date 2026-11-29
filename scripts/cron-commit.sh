#!/usr/bin/env bash
#
# Serialised commit + push for the Westmarch cron routines.
#
# All five routines share one working tree, so two of them finishing at the
# same time used to race on git: one pushed, the other rebased or stashed and
# lost work (80 orphaned stashes and a binary conflict on db/duels.db were
# the symptom). This helper takes a lock first, so only one routine touches
# git at a time, and it never stashes - stashing is what destroyed work.
#
# Usage: scripts/cron-commit.sh "<commit message>"
#
set -uo pipefail

MSG="${1:-}"
if [ -z "$MSG" ]; then
  echo "usage: cron-commit.sh \"<commit message>\"" >&2
  exit 2
fi

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO" || exit 1

LOCK_DIR="$REPO/.git/cron-commit.lock"
LOCK_WAIT="${CRON_COMMIT_LOCK_WAIT:-300}"

# mkdir is atomic on every filesystem we care about, so it is a safe mutex.
acquired=0
for _ in $(seq 1 "$LOCK_WAIT"); do
  if mkdir "$LOCK_DIR" 2>/dev/null; then
    acquired=1
    echo "lock acquired"
    break
  fi
  sleep 1
done
if [ "$acquired" -ne 1 ]; then
  echo "ERROR: could not acquire $LOCK_DIR within ${LOCK_WAIT}s" >&2
  exit 1
fi
trap 'rmdir "$LOCK_DIR" 2>/dev/null || true' EXIT INT TERM

# Never throw work away. If the tree is dirty from another actor, we commit
# it rather than stashing it.
if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "ERROR: not a git repository" >&2
  exit 1
fi

# Never land a broken tree. These are the checks the maintainers ask for
# before any change (see AGENTS.md): the seed, the unit tests, the guide QA
# and the type check. A failure stops the commit with the tree untouched -
# the work stays put, nothing is thrown away, and the message says which
# check broke.
#
# CRON_COMMIT_SKIP_CHECKS=1 skips the gate for a routine that has already
# run them by hand.
if [ "${CRON_COMMIT_SKIP_CHECKS:-0}" != "1" ]; then
  for check in seed test guide:qa typecheck; do
    echo "--- bun run $check"
    if ! bun run "$check"; then
      echo "ERROR: 'bun run $check' failed - nothing committed, the work stays in the tree" >&2
      exit 1
    fi
  done
fi

# Stage ONLY tracked-file modifications plus the content paths a routine is
# allowed to create. `git add -A` used to sweep every untracked scratch file
# in the shared worktree into the routine's commit, which is how tmp-*.ts
# one-off scripts and stray backups ended up in the history.
#
# CRON_COMMIT_PATHS (space separated) lists the trees a routine may add to.
# It defaults to the content trees a routine legitimately creates files in;
# a routine that touches something else should set it explicitly.
git add -u
CRON_PATHS="${CRON_COMMIT_PATHS:-src/content src/tools src/domain public/js public/css scripts}"
for p in ${CRON_PATHS}; do
  [ -e "$p" ] && git add -- "$p"
done
# Anything the routine staged that is not a tracked edit or an allowed path
# is dropped, so a leftover scratch file never rides along. An allowed path
# is a directory prefix, so `src/content` covers `src/content/packs/x.ts`.
git diff --cached --name-only --diff-filter=A | while read -r added; do
  allowed=no
  for p in ${CRON_PATHS}; do
    case "$added" in
      "$p"/*|"$p") allowed=yes ;;
    esac
  done
  if [ "$allowed" = "no" ]; then
    git restore --staged -- "$added" 2>/dev/null || true
  fi
done
if git diff --cached --quiet; then
  echo "nothing to commit - worktree already clean"
else
  if ! git commit -m "$MSG"; then
    echo "ERROR: commit failed" >&2
    exit 1
  fi
fi

# Rebase onto the remote so the push is a fast-forward. The merge driver in
# .gitattributes resolves the binary chronicle for us.
if ! git fetch --quiet origin main; then
  echo "ERROR: fetch failed" >&2
  exit 1
fi
if ! git merge-base --is-ancestor HEAD origin/main; then
  echo "rebasing onto origin/main"
  if ! git rebase origin/main; then
    git rebase --abort 2>/dev/null || true
    echo "ERROR: rebase conflicted - changes left uncommitted in the worktree" >&2
    exit 1
  fi
fi

if ! git push origin main; then
  echo "ERROR: push failed" >&2
  exit 1
fi

echo "PUSHED: $(git log --oneline -1)"
