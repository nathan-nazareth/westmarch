with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

fixes = 0

# Fix 1: mouth-of-sauron entry
# Find the actual entry (third occurrence of "mouth-of-sauron" as a key)
import re
matches = list(re.finditer(r'"mouth-of-sauron":', content))
if len(matches) >= 3:
    entry_idx = matches[2].start()
    # Find the end: the ], before "durins-bane"
    end_marker = '    ],\n    "durins-bane"'
    end_idx = content.find(end_marker, entry_idx)
    if end_idx >= 0:
        replacement_end = end_idx + len('    ],\n')
        new_block = '''    "mouth-of-sauron": ["l",
      "Sauron's lieutenant at Barad-dûr, the \u201cMouth of Sauron,\u201d who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \u201cThe Black Gate Opens\u201d).",
      "The Return of the King, Book VI, chapter 4, \u201cThe Black Gate Opens,\u201d says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: \u201cI am the Mouth of Sauron. But I am not of his race. I am only a man,\u201d yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Númenóreans, who entered the Dark Tower's service, learned great sorcery and \u201cmuch of the mind of Sauron,\u201d and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee\u2014Sam's sword, Frodo's grey cloak and mithril coat\u2014and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate."
    ],'''
        content = content[:entry_idx] + new_block + content[replacement_end:]
        fixes += 1
        print('Fixed mouth-of-sauron')

# Fix 2: Melian entry (line 338) - unterminated string
# Find the Melian entry
melian_idx = content.find('"melian":')
if melian_idx >= 0:
    # Find the end of this entry
    melian_end = content.find('    ],', melian_idx)
    if melian_end >= 0:
        # Check if there's an unterminated string issue
        # The error was at line 338 with a stray ) in the deep text
        # The issue: "The Silmarillion, “Of Thingol and Melian.")"
        # There's an extra ) after the quote
        old_text = '(The Silmarillion, “Of Thingol and Melian.")'
        new_text = '(The Silmarillion, “Of Thingol and Melian.”)'
        if old_text in content:
            content = content.replace(old_text, new_text)
            fixes += 1
            print('Fixed Melian deep text')

# Fix 3: missing ], after forlong entry
for_idx = content.find('"forlong": ["l",')
if for_idx >= 0:
    # Find the deep string end and insert ], after it
    # The entry structure: key, desc, deep, ], 
    # Find the third line after the key (deep string)
    lines_after = content[for_idx:for_idx+1000].split('\n')
    # Find the deep string line (should be 3rd line of entry)
    # Insert ], after it
    # Better: find the ], after forlong - it's missing
    # Search for the next entry after forlong
    next_entry = content.find('"herumor":', for_idx)
    if next_entry > 0:
        # Insert ], before the herumor comment
        insert_at = content.rfind('\n\n    // herumor:', for_idx, next_entry)
        if insert_at > 0:
            content = content[:insert_at] + '\n    ],\n\n    // herumor:' + content[insert_at + len('\n\n    // herumor:'):]
            fixes += 1
            print('Fixed forlong missing ],')

# Fix 4: missing ], after marach entry
mar_idx = content.find('"marach": ["s",')
if mar_idx >= 0:
    next_entry = content.find('"uldor-the-accursed":', mar_idx)
    if next_entry > 0:
        insert_at = content.rfind('\n\n    // uldor-the-accursed:', mar_idx, next_entry)
        if insert_at > 0:
            content = content[:insert_at] + '\n    ],\n\n    // uldor-the-accursed:' + content[insert_at + len('\n\n    // uldor-the-accursed:'):]
            fixes += 1
            print('Fixed marach missing ],')

# Fix 5: missing ], after uldor-the-accursed entry
uld_idx = content.find('"uldor-the-accursed": ["s",')
if uld_idx >= 0:
    next_entry = content.find('  // Places:', uld_idx)
    if next_entry > 0:
        insert_at = content.rfind('\n\n  // Places:', uld_idx, next_entry)
        if insert_at > 0:
            content = content[:insert_at] + '\n    ],\n\n  // Places:' + content[insert_at + len('\n\n  // Places:'):]
            fixes += 1
            print('Fixed uldor missing ],')

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.write(content)

print(f'Total fixes applied: {fixes}')
