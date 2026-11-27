#!/usr/bin/env python3
"""Comprehensive fix for maint-0X.ts: smart quotes, mouth-of-sauron, new entries."""

import re

with open('src/content/packs/maintenance/maint-0X.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# ============================================================
# Step 1: Replace all smart quotes with regular quotes
# ============================================================
smart_to_regular = {
    '\u201c': '"',  # left double quote
    '\u201d': '"',  # right double quote
    '\u2018': "'",  # left single quote
    '\u2019': "'",  # right single quote
}
for smart, regular in smart_to_regular.items():
    count = content.count(smart)
    if count > 0:
        content = content.replace(smart, regular)
        print(f"Replaced {count} occurrences of {repr(smart)}")

# ============================================================
# Step 2: Fix the mouth-of-sauron entry
# ============================================================
# The entry has become malformed due to the + concatenation and smart quotes.
# We need to replace the entire entry with a clean 3-element version.
# 
# Location: find '"mouth-of-sauron": ["l",' and replace through the end
# 
start_marker = '"mouth-of-sauron": ["l",'
start_idx = content.find(start_marker)

if start_idx >= 0:
    # Find where this entry ends - look for the next '    ],' that closes this entry
    # The entry is a JS object property with an array value.
    # We'll find the end by searching for the pattern that indicates the end
    # of this specific character entry.
    
    # Strategy: find the line numbers and reconstruct
    lines = content.split('\n')
    
    # Find the start line
    start_line = None
    for i, line in enumerate(lines):
        if start_marker in line:
            start_line = i
            break
    
    if start_line is not None:
        # Find the end of this entry - look for the line with '    ],' that
        # closes the character entry (not just any ],)
        # The mouth-of-sauron entry should be followed by durins-bane or similar
        end_line = None
        for i in range(start_line + 1, len(lines)):
            stripped = lines[i].strip()
            if stripped == '],' and i > start_line + 3:
                # Check that this is really the end of the mouth entry
                # by looking at what comes after
                if i + 1 < len(lines) and 'durins-bane' in lines[i+1]:
                    end_line = i
                    break
        
        if end_line is not None:
            # Extract the three fields:
            # Field 1 (books): line start_line - '"mouth-of-sauron": ["l",'
            # Field 2 (desc): lines start_line+1 to end_line-1 (merged into one)
            # Field 3 (deep): the last string before ], 
            
            # Actually, the current structure has:
            # start_line: "mouth-of-sauron": ["l",
            # start_line+1: desc part 1
            # start_line+2: desc part 2 (or deep?)
            # start_line+3: deep (but it has its own closing)
            # end_line:    ],
            
            # Let me just take a simpler approach: replace lines start_line through end_line
            # with a clean 3-element entry.
            
            # The clean entry should be:
            # "mouth-of-sauron": ["l",
            #   "desc text...",
            #   "deep text..."
            # ],
            
            # Extract desc from the two parts (merge them)
            # Desc part 1: line start_line+1 (without trailing quote/comma)
            # Desc part 2: line start_line+2 (without leading quote/" etc)
            
            # For robustness, let me just write the known correct content
            new_lines = lines[:start_line]
            
            new_lines.append('    "mouth-of-sauron": ["l",')
            new_lines.append('      "Sauron\'s lieutenant at Barad-dur, the Mouth of Sauron, who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer\'s surrender and Sauron\'s terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, The Black Gate Opens).",')
            new_lines.append('      "The Return of the King, Book VI, chapter 4, The Black Gate Opens, says that this man\'s own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: I am the Mouth of Sauron. But I am not of his race. I am only a man, yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Numenerans, who entered the Dark Tower\'s service, learned great sorcery and much of the mind of Sauron, and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee—Sam\'s sword, Frodo\'s grey cloak and mithril coat—and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant\'s subsequent fate."')
            new_lines.append('    ],')
            new_lines.extend(lines[end_line+1:])
            
            content = '\n'.join(new_lines)
            print(f"Replaced mouth-of-sauron entry (lines {start_line+1} to {end_line})")
            
            # Write the file
            with open('src/content/packs/maintenance/maint-0X.ts', 'w', encoding='utf-8') as f:
                f.write(content)
            
            # Test seed
            import subprocess
            result = subprocess.run(['bun', 'run', 'seed'], capture_output=True, text=True, cwd='/home/nathan/westmarch')
            if result.returncode == 0:
                print("SUCCESS: seed ran without errors!")
                print(result.stdout[-300:])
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
EOF