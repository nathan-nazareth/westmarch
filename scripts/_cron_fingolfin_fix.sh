#!/usr/bin/env bash
set -euo pipefail
cd "$(cd "$(dirname "$0")/.." && pwd)"
F=src/content/guide/fingolfin.md

rep() {
  local o="$1" n="$2"
  local c
  c=$(grep -F -c -- "$o" "$F" || true)
  if [ "$c" -eq 0 ]; then
    echo "SKIP (absent): $o" >&2
  elif [ "$c" -gt 1 ]; then
    echo "WARN (count $c, replacing all): $o" >&2
  fi
  sed -i "s/$(printf '%s' "$o" | sed 's/[\\&.*[\]^\$]/\\&/g')/$(printf '%s' "$n" | sed 's/[\\&\]/\\&/g')/g" "$F"
}

rep "Nagothrond" "Nargothrond"
rep "Rochallor" "Rocallor"
rep "[[Ered-lu'in]]" "[[Ered Luin]]"
rep "Elros" "Elrond"

git add "$F"
bash scripts/cron-commit.sh "docs: expand guide entry"
