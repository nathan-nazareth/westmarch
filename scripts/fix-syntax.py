#!/usr/bin/env python3
import io

# Fix maint-0X.ts mouth-of-sauron entry
with io.open("src/content/packs/maintenance/maint-0X.ts", encoding="utf-8") as f:
    lines = f.readlines()
# Line 460 (index 459) - fix the quote
# Original has: M-bM-^@M-^\The Black Gate OpensM-bM-^@M-^])."
# Should be: M-bM-^@M-^\The Black Gate OpensM-bM-^@M-^]).
# The issue is the closing quote sequence
lines[459] = lines[459].replace('M-bM-^@M-^\The Black Gate OpensM-bM-^@M-^])."', 'M-bM-^@M-^\The Black Gate OpensM-bM-^@M-^]).')
with io.open("src/content/packs/maintenance/maint-0X.ts", "w", encoding="utf-8") as f:
    f.writelines(lines)

# Fix maint-place-pages-mine.ts line with nested quotes
with io.open("src/content/packs/maintenance/maint-place-pages-mine.ts", encoding="utf-8") as f:
    lines = f.readlines()
for i, line in enumerate(lines):
    if 'The Ride of the Rohirrim' in line and 'The Passing of the Grey Company' in line:
        line = line.replace('"The Ride of the Rohirrim"', '\\"The Ride of the Rohirrim\\"')
        line = line.replace('"The Passing of the Grey Company"', '\\"The Passing of the Grey Company\\"')
        lines[i] = line
        break
with io.open("src/content/packs/maintenance/maint-place-pages-mine.ts", "w", encoding="utf-8") as f:
    f.writelines(lines)

print("fixed")