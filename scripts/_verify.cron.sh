#!/usr/bin/env bash
set -u
cd "$(cd "$(dirname "$0")/.." && pwd)"
F=src/content/guide/fingolfin.md
echo "=== git status (tracked) ==="
git status --short
echo
echo "=== does working tree differ from HEAD for $F ? ==="
git diff --stat HEAD -- "$F" || true
echo "(empty above = working tree == HEAD)"
echo
echo "=== corruption count in HEAD version ==="
git show HEAD:"$F" | grep -c "\[\[Ered Luin\]\]" || echo 0
echo "=== corruption count in working tree ==="
grep -c "\[\[Ered Luin\]\]" "$F" || echo 0
echo
echo "=== which commits contain the guide file, and is c3933f28 among them? ==="
git log --oneline -5 -- "$F"
echo
echo "=== check the 3 clean-fix markers in HEAD version ==="
H=src/content/guide/fingolfin.md
for m in "Nagothrond" "Rochallor" "Rocallor" "Elros" "Elrond"; do
  echo "$m in HEAD: $(git show HEAD:$H | grep -c "$m")"
done
