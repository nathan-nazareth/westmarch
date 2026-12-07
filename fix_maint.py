#!/usr/bin/env python3
"""Fix the maint-0X.ts file: replace smart quotes and fix mouth-of-sauron entry."""

with open('src/content/packs/maintenance/maint-0X.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Replace all smart quotes with regular quotes
smart_to_regular = {
    '\u201c': '"',  # left double quote "
    '\u201d': '"',  # right double quote "
    '\u2018': "'",  # left single quote '
    '\u2019': "'",  # right single quote '
}

for smart, regular in smart_to_regular.items():
    count = content.count(smart)
    if count > 0:
        content = content.replace(smart, regular)
        print(f"Replaced {count} occurrences of {repr(smart)}")

# 2. Fix the mouth-of-sauron entry structure
# Find the entry and restructure it properly
import re

# The mouth-of-sauron entry starts at '"mouth-of-sauron": ["l",'
# and ends at '    ],' (the closing of the character entry)
# The desc is split across two lines with + concatenation, which causes issues

# Pattern to match the broken mouth-of-sauron entry
# We'll find the start and end of the entry and replace it with a corrected version

start_marker = '"mouth-of-sauron": ["l",'
end_marker = '    ],'

start_idx = content.find(start_marker)
if start_idx == -1:
    print("ERROR: Could not find mouth-of-sauron entry start")
    exit(1)

# Find the end of this entry - look for the '    ],' that closes it
# But there are many '    ],' in the file, so we need to find the one that matches
# We'll count brackets/parens to find the matching close
paren_count = 0
in_string = False
escape_next = False
entry_end = -1

for i in range(start_idx, len(content)):
    ch = content[i]
    
    if escape_next:
        escape_next = False
        continue
    
    if ch == '\\':
        escape_next = True
        continue
    
    if ch == '"' and not escape_next:
        in_string = not in_string
        continue
    
    if not in_string:
        if ch == '[' or ch == '{' or ch == '(':
            paren_count += 1
        elif ch == ']' or ch == '}' or ch == ')':
            paren_count -= 1
            if paren_count == 0:
                # Found the matching closing bracket
                entry_end = i + 1
                break

if entry_end == -1:
    print("ERROR: Could not find end of mouth-of-sauron entry")
    exit(1)

entry_text = content[start_idx:entry_end]
print(f"Found entry from {start_idx} to {entry_end} (length {len(entry_text)})")

# Now parse the entry to extract the three fields
# The entry is: "mouth-of-sauron": ["l", "desc part 1" +"desc part 2", "deep"]
# But due to smart quotes and concatenation, it's messy

# Let's extract the three strings by finding the array content
# The array starts after ["l", and ends before ],
array_start = entry_text.find('["l",') + len('["l",')
array_end = entry_text.rfind('],')
if array_end == -1:
    array_end = entry_text.rfind(']')

array_content = entry_text[array_start:array_end].strip()

# Now parse the array elements - they are comma-separated strings
# But strings can contain commas, so we need to be careful
elements = []
current = ""
in_str = False
esc = False

for ch in array_content:
    if esc:
        current += ch
        esc = False
        continue
    
    if ch == '\\':
        current += ch
        esc = True
        continue
    
    if ch == '"' and not esc:
        in_str = not in_str
        current += ch
        continue
    
    if ch == ',' and not in_str:
        elements.append(current.strip())
        current = ""
        continue
    
    current += ch

if current.strip():
    elements.append(current.strip())

print(f"Found {len(elements)} elements in array")
for i, el in enumerate(elements):
    print(f"  Element {i}: {repr(el[:100])}")

# The entry should have 3 elements: books, desc, deep
# But due to the + concatenation, it might have more
# Let's reconstruct properly

# Element 0 should be "l" (books)
# Elements 1+ should be merged into desc until we have 3 total
# The last element should be deep

if len(elements) >= 3:
    books = elements[0]
    # Merge all middle elements into desc
    desc_parts = []
    for el in elements[1:-1]:
        # Remove surrounding quotes if present
        el_clean = el.strip()
        if el_clean.startswith('"') and el_clean.endswith('"'):
            el_clean = el_clean[1:-1]
        desc_parts.append(el_clean)
    
    # Also handle the last element of desc if it was split with +
    # The deep is the last element
    deep = elements[-1]
    if deep.startswith('"') and deep.endswith('"'):
        deep = deep[1:-1]
    
    desc = " ".join(desc_parts)
    
    print(f"Books: {books}")
    print(f"Desc length: {len(desc)}")
    print(f"Deep length: {len(deep)}")
    
    # Reconstruct the entry
    new_entry = f'"mouth-of-sauron": [{books},\n      "{desc}",\n      "{deep}"\n    ]'
    
    # Replace in content
    new_content = content[:start_idx] + new_entry + content[entry_end:]
    
    with open('src/content/packs/maintenance/maint-0X.ts', 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("Successfully fixed mouth-of-sauron entry")
else:
    print(f"ERROR: Expected at least 3 elements, got {len(elements)}")
    exit(1)

# 3. Test the fix
import subprocess
result = subprocess.run(['bun', 'run', 'seed'], capture_output=True, text=True, cwd='/home/nathan/westmarch')
if result.returncode == 0:
    print("SUCCESS: seed ran without errors!")
    print(result.stdout[-200:])
else:
    print("FAILED: seed still has errors")
    print(result.stdout[-500:])
    print(result.stderr[-500:])