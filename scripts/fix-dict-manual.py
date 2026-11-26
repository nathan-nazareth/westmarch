#!/usr/bin/env python3
import re

path = 'src/content/guide/dictionary.ts'
lines = open(path, encoding='utf-8').read().split('\n')

# --- Silmarils (line 66): add the two "Annals of Aman" citations with ESCAPED quotes ---
line = lines[65]
i1 = line.find('years 1449 and 1450 of the Trees')
if i1 >= 0:
    i1 += len('years 1449 and 1450 of the Trees')
    line = line[:i1] + ' (*Morgoth\'s Ring*, \\"Annals of Aman\\")' + line[i1:]
    print("Silmarils: added citation 1")

i2 = line.find('year 1495 of the Trees')
if i2 >= 0:
    i2 += len('year 1495 of the Trees')
    line = line[:i2] + ' (*Morgoth\'s Ring*, \\"Annals of Aman\\")' + line[i2:]
    print("Silmarils: added citation 2")

lines[65] = line

# --- niphredil (line 73): apply d0a5f7d diffs ---
line = lines[72]
# 1. Replace "Of the Sindar" with "Of the Birth of Lúthien"
line = line.replace('Of the Sindar', 'Of the Birth of Lúthien')
# 2. Delete "Though "
line = line.replace('Though ', '')
# 3. Replace "," -> ";" after "Sleep of Yavanna"
i = line.find('Sleep of Yavanna,')
if i >= 0:
    line = line[:i+len('Sleep of Yavanna')] + ';' + line[i+len('Sleep of Yavanna,'):]
# 4. "on the Shadow" -> "upon the Shadow"
line = line.replace('on the Shadow', 'upon the Shadow')
# 5. "on the Twilight" -> "upon the Twilight"
line = line.replace('on the Twilight', 'upon the Twilight')
print("niphredil: applied diffs")

lines[72] = line

open(path, 'w', encoding='utf-8').write('\n'.join(lines))
print("done")