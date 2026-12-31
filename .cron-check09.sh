#!/usr/bin/env bash
echo "=== HEAD vs origin/main ==="
git rev-parse HEAD origin/main
echo "=== log main ==="
git log --oneline -4
echo "=== HEAD path has my edits? ==="
git show HEAD:src/content/reading/chapters/the-hobbit/09-barrels-out-of-bond.ts | grep -c "little more than he got from Thorin"
echo "=== a26d7999 stat ==="
git show --stat a26d7999 | head -20
echo "=== 4b9c9ef0 stat ==="
git show --stat 4b9c9ef0 | head -20