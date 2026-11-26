import re, os

path = 'src/content/packs/maintenance/maint-01.ts'
with open(path) as f:
    text = f.read()

# Simple approach: find "slug": ["h" patterns
import re
pattern = re.compile(r'"([^"]+)"\s*:\s*\[\"(h|l|s)(?:,\"(h|l|s))?(?:,\"(h|l|s))?\]')
matches = pattern.findall(text)
print(f"Found {len(matches)} matches via findall")
for m in matches[:15]:
    print(f"  {m}")