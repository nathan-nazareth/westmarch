with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    lines = f.readlines()

# Find and fix the mouth-of-sauron entry (lines 460-470 approximately)
new_lines = []
i = 0
while i < len(lines):
    line = lines[i]
    if 'mouth-of-sauron' in line and i > 450:
        # This is the start of the mouth-of-sauron entry
        # Replace lines i through i+8 with the correct entry
        # The entry should be:
        # "mouth-of-sauron": ["l",
        #   "Sauron's lieutenant at Barad-dûr, the "Mouth of Sauron," who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, "The Black Gate Opens.")",
        #   "The Return of the King, Book VI, ch. 4, "The Black Gate Opens," says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: "I am the Mouth of Sauron. But I am not of his race. I am only a man," yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Númenóreans, who entered the Dark Tower's service, learned great sorcery and "much of the mind of Sauron," and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee—Sam's sword, Frodo's grey cloak and mithril coat—and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate."
        new_entry = '''    "mouth-of-sauron": ["l",
      "Sauron's lieutenant at Barad-dûr, the \u201cMouth of Sauron,\u201d who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \u201cThe Black Gate Opens.\")",
      "The Return of the King, Book VI, ch. 4, \u201cThe Black Gate Opens.\u201d says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: "I am the Mouth of Sauron. But I am not of his race. I am only a man," yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Númenóreans, who entered the Dark Tower's service, learned great sorcery and "much of the mind of Sauron," and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee\u2014Sam's sword, Frodo's grey cloak and mithril coat\u2014and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate.\n'''
        # Skip the old lines (i to i+8 typically)
        new_lines.append(new_entry)
        i += 9  # skip old lines
    else:
        new_lines.append(line)
        i += 1

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.writelines(new_lines)

print('Fixed mouth-of-sauron entry')
"