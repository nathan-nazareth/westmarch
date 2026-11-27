import re

with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

# Find and replace the problematic mouth-of-sauron entry
# The issue is the smart quotes and the broken string concatenation
old_pattern = r'("mouth-of-sauron": \["l",\s*"Sauron\'s lieutenant at Barad-dûr, the [^"]*?".*?"The Return of the King, Book VI, ch\. 4, "[^"]*?")'

# Let's find the exact text by searching for the start
start_idx = content.find('"mouth-of-sauron":')
if start_idx >= 0:
    # Find the end of this entry (next entry starts with a key in quotes at column 4)
    end_idx = content.find('\n    "', start_idx + 1)
    if end_idx >= 0:
        print("Found entry from", start_idx, "to", end_idx)
        print("Content:", repr(content[start_idx:end_idx]))
        
        # Replace it
        new_entry = '''    "mouth-of-sauron": ["l",
      "Sauron's lieutenant at Barad-dûr, the 'Mouth of Sauron,' who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, 'The Black Gate Opens').",
      "The Return of the King, Book VI, chapter 4, 'The Black Gate Opens,' says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: 'I am the Mouth of Sauron. But I am not of his race. I am only a man,' yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Númenóreans, who entered the Dark Tower's service, learned great sorcery and 'much of the mind of Sauron,' and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee—Sam's sword, Frodo's grey cloak and mithril coat—and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate."
    ],'''
        
        content = content[:start_idx] + new_entry + content[end_idx:]
        
        with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
            f.write(content)
        print("Fixed!")
    else:
        print("Could not find end of entry")
else:
    print("Could not find mouth-of-sauron")