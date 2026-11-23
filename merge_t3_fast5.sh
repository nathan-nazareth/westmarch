#!/bin/bash
set -e

cd C:/Users/Admin/development/westmarch

BASE_COMMIT=884388ec

echo "Base commit: $BASE_COMMIT"

# Reset to clean base first
git reset --hard $BASE_COMMIT 2>&1 | tail -1

# Collect all NEW files (added relative to base) across all t3 tips
> /tmp/new_files_candidates.txt

hashes=$(cat C:/Users/Admin/AppData/Local/Temp/t3_tip_hashes.txt | grep -v '^Total')

count=0
for hash in $hashes; do
    count=$((count + 1))
    # Read git diff output line by line to preserve spaces in filenames
    while IFS= read -r f; do
        if [ -n "$f" ]; then
            printf '%s\t%s\n' "$f" "$hash" >> /tmp/new_files_candidates.txt
        fi
    done < <(git diff --diff-filter=A --name-only $BASE_COMMIT $hash 2>/dev/null || true)
done

echo "Total candidate entries: $(wc -l < /tmp/new_files_candidates.txt)"

# Deduplicate by filename (keep first occurrence)
sort -t$'\t' -k1,1 -u /tmp/new_files_candidates.txt > /tmp/new_files_dedup.txt

echo "Unique new files: $(wc -l < /tmp/new_files_dedup.txt)"

# Checkout each new file from its t3 commit
while IFS=$'\t' read -r f h; do
    git checkout "$h" -- "$f" 2>/dev/null || echo "FAILED: $f from ${h:0:12}"
done < /tmp/new_files_dedup.txt

echo "Done checkout. Staging..."
git add -A 2>&1

echo "Checking if changes to commit..."
if git diff --cached --quiet 2>/dev/null; then
    echo "No changes to commit"
else
    git commit -m "chore: recover all t3 orchestration checkpoints onto main" 2>&1 | tail -1
fi

echo "=== Result ==="
git log --oneline -1
git status --short | wc -l
