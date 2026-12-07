with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    lines = f.readlines()

# Fix 1: mouth-of-sauron entry
new_mouth = '    "mouth-of-sauron": ["l",\n'
new_mouth += '      "Sauron\\'s lieutenant at Barad-d\\u00e9r, the \u201cMouth of Sauron,\u201d who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer\\'s surrender and Sauron\\'s terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \u201cThe Black Gate Opens\u201d).",\n'

lines[458:461] = [new_mouth]

# Fix 2: missing ], after forlong entry
for i, line in enumerate(lines):
    if 'forlong": ["l",' in line:
        forlong_start = i
        break
deep_idx = forlong_start + 2
lines.insert(deep_idx + 1, '    ],\n')

# Fix 3: missing ], after marach entry
for i, line in enumerate(lines):
    if 'marach": ["s",' in line:
        marach_start = i
        break
marach_deep_idx = marach_start + 2
lines.insert(marach_deep_idx + 1, '    ],\n')

# Fix 4: missing ], after uldor-the-accursed entry
for i, line in enumerate(lines):
    if 'uldor-the-accursed": ["s",' in line:
        uldor_start = i
        break
uldor_deep_idx = uldor_start + 2
lines.insert(uldor_deep_idx + 1, '    ],\n')

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.writelines(lines)
print('All fixes applied')
