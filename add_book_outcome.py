import re

with open('src/content/book-outcomes.ts', 'r') as f:
    content = f.read()

# Find the last entry before the LOOKUP map definition
# Look for the pattern of entries and add telchar|thingol after azog|dain-ironfoot or similar

# The entry we want to add:
new_entry = '''  "telchar|thingol": {\n    winner: "thingol",\n    how: "The Dwarves of Nogrod, led by Telchar slew Thingol in the treasury of Menegroth for the Nauglamír. The chronicle scores Thingol the stronger by a wide margin — the books record the King's death at Dwarven hands.",\n    src: \"s\", kind: \"override\",\n  },\n'''

# Find a good place to insert - after the last entry that's clearly sorted
# Let's insert after "azog|dain-ironfoot" which is around line 147
insert_pattern = '  "azog|dain-ironfoot": {'
replacement = new_entry + insert_pattern

if insert_pattern in content:
    content = content.replace(insert_pattern, replacement, 1)
    with open('src/content/book-outcomes.ts', 'w') as f:
        f.write(content)
    print('Added telchar|thingol book outcome')
else:
    print('Could not find insertion point')
    # Try to find any azog|dain-ironfoot
    for i, line in enumerate(content.split('\n')):
        if 'azog|dain-ironfoot' in line:
            print(f'Found at line {i+1}: {line}')
