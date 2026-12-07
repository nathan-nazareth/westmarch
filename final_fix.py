#!/usr/bin/env python3
"""Final comprehensive fix for maint-0X.ts."""

with open('src/content/packs/maintenance/maint-0X.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# ============================================================
# Step 1: Replace all smart quotes with regular quotes
# ============================================================
smart_to_regular = {
    '\u201c': '"', '\u201d': '"', '\u2018': "'", '\u2019': "'"
}
for smart, regular in smart_to_regular.items():
    count = content.count(smart)
    if count > 0:
        content = content.replace(smart, regular)
        print(f"Replaced {count} occurrences of {repr(smart)}")

# ============================================================
# Step 2: Fix the mouth-of-sauron entry structure
# ============================================================
# The entry has a broken " +" concatenation at line 460.
# We need to replace the entire entry with a clean 3-element version.
start_marker = '"mouth-of-sauron": ["l",'
start_idx = content.find(start_marker)

if start_idx >= 0:
    # Find the end of this entry by looking for the next '    ],'
    # that closes this specific entry (not the numenor one later)
    lines = content.split('\n')
    
    # Find start line
    start_line = None
    for i, line in enumerate(lines):
        if start_marker in line:
            start_line = i
            break
    
    if start_line is not None:
        # Find end line - the '    ],' that closes the mouth-of-sauron entry
        # It's followed by the numenor place entry
        end_line = None
        for i in range(start_line + 1, len(lines)):
            stripped = lines[i].strip()
            if stripped == '],' and i > start_line + 5:
                # Check that this is really the mouth entry end
                # by looking at the context - after this should be numenor entry
                if i + 1 < len(lines) and 'numenor' in lines[i+1]:
                    end_line = i
                    break
        
        if end_line is not None:
            # Replace lines start_line through end_line with a clean entry
            new_lines = lines[:start_line]
            
            new_lines.append('    "mouth-of-sauron": ["l",')
            new_lines.append('      "Sauron\'s lieutenant at Barad-dur, the Mouth of Sauron, who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer\'s surrender and Sauron\'s terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, The Black Gate Opens).",')
            new_lines.append('      "The Return of the King, Book VI, chapter 4, The Black Gate Opens, says that this man\'s own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: I am the Mouth of Sauron. But I am not of his race. I am only a man, yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Numenerans, who entered the Dark Tower\'s service, learned great sorcery and much of the mind of Sauron, and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee—Sam\'s sword, Frodo\'s grey cloak and mithril coat—and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant\'s subsequent fate."')
            new_lines.append('    ],')
            new_lines.extend(lines[end_line + 1:])
            
            content = '\n'.join(new_lines)
            print(f"Fixed mouth-of-sauron entry (lines {start_line+1} to {end_line})")
            
            with open('src/content/packs/maintenance/maint-0X.ts', 'w', encoding='utf-8') as f:
                f.write(content)
            
            # Test seed
            import subprocess
            result = subprocess.run(['bun', 'run', 'seed'], capture_output=True, text=True, cwd='/home/nathan/westmarch')
            if result.returncode == 0:
                print("SUCCESS: seed ran without errors!")
                print(result.stdout[-200:])
            else:
                print("FAILED:")
                print(result.stdout[-500:])
                print(result.stderr[-500:])
        else:
            print("Could not find end of mouth-of-sauron entry")
    else:
        print("Could not find start of mouth-of-sauron entry")
else:
    print("Could not find mouth-of-sauron start marker")

# ============================================================
# Step 3: Fix beruthiel books tag
# ============================================================
content2 = content.replace('// beruthiel: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""', 
                          '// beruthiel: appears in LotR Appendices (cats of Queen Berúthiel) — tag s → l')
content2 = content2.replace('"beruthiel": ["",', '"beruthiel": ["l",')

# Count smart quotes remaining after first pass, then replace
smart_to_regular2 = {
    '\u201c': '"', '\u201d': '"', '\u2018': "'", '\u2019': "'"
}
for smart, regular in smart_to_regular2.items():
    count = content2.count(smart)
    if count > 0:
        content2 = content2.replace(smart, regular)

# ============================================================
# Step 4: Add beregond and bergil entries
# ============================================================
# Find the line number for placeRegions
lines = content2.split('\n')
insert_idx = None
for i, line in enumerate(lines):
    if '  placeRegions: {},' in line:
        insert_idx = i
        break

if insert_idx is not None:
    beregond_entry = '    // beregond: plain man of arms (not "small ordinary man"); Aragorn's judgment — sent to Ithilien with Faramir, not formal life sentence\n    "beregond": ["l",\n      "The Citadel guard who abandons his post to save Faramir from his own father's madness — a plain man of arms doing the right thing at the worst hour.",\n      "He fought the guards at the door of the Hallows to stay the burning of Faramir, at the cost of his life's law: desertion in time of war. Aragorn judged him: Beregond departed in joy and content, and Aragorn gave Faramir Ithilien to be his princedom — Beregond went with him, no punishment at all."\n    ],'
    bergil_entry = '    // bergil: boy (not "ten-year-old"); runs errands in the seven-level City (not "races up"); no book mention of Ithilien service\n    "bergil": ["l",\n      "Beregond's boy in Minas Tirith, who befriends Pippin and runs errands through the City's seven levels. The War of the Ring seen from a child\'s eyes.",\n      "He saw the beacons lit and the host ride out, and waited for his father through the siege with a child\'s unbroken courage. He ran errands for the Healers, bringing kingsfoil to Faramir\'s bedside."\n    ],'
    
    # Insert before placeRegions
    lines.insert(insert_idx, bergil_entry + '\n')
    lines.insert(insert_idx, beregond_entry + '\n')
    
    content2 = '\n'.join(lines)
    print("Added beregond and bergil entries")
    
    with open('src/content/packs/maintenance/maint-0X.ts', 'w', encoding='utf-8') as f:
        f.write(content2)
    
    # Test all checks
    import subprocess
    
    checks = [
        ('seed', ['bun', 'run', 'seed']),
        ('lore', ['bun', 'run', 'lore']),
        ('test', ['bun', 'run', 'test']),
        ('guide:qa', ['bun', 'run', 'guide:qa']),
        ('typecheck', ['bun', 'run', 'typecheck']),
    ]
    
    all_pass = True
    for name, cmd in checks:
        result = subprocess.run(cmd, capture_output=True, text=True, cwd='/home/nathan/westmarch')
        if result.returncode == 0:
            print(f"{name}: PASS")
        else:
            print(f"{name}: FAIL")
            print(result.stdout[-300:])
            print(result.stderr[-300:])
            all_pass = False
    
    if all_pass:
        print("\nALL CHECKS PASSED!")
    else:
        print("\nSOME CHECKS FAILED")
else:
    print("Could not find placeRegions line")
PYEOF