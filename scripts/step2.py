#!/usr/bin/env python3

import re

with open("src/content/packs/maintenance/maint-0X.ts", "r", encoding="utf-8") as f:
    content = f.read()

# 2. Add missing irmo, este, mandos entries after aule
irmo_entry = """    "irmo": ["s",
      "The younger of the F\u00ebanturi, masters of spirits -- his true name is Irmo, though he is called L\u00f3rien for his gardens, the fairest of all places in the world, filled with many spirits. He is the master of visions and dreams; from his fountains, with Est\u00eb his spouse, all who dwell in Valinor draw refreshment, and the Valar themselves come to L\u00f3rien to find repose and easing of the burden of Arda.",
      "His brother is N\u00e1mo (Mandos), the elder F\u00ebanturi. Irmo's gardens are the fairest in the world, filled with many spirits; there Ol\u00f3rin wisest of the Maiar dwelt, and Melian tended the trees that flower in Irmo's gardens ere she came to Middle-earth. Est\u00eb the gentle, healer of hurts and weariness, is his spouse; grey is her raiment, and she sleeps upon an island in the tree-shadowed lake of L\u00f3rellin. The fountains of Irmo and Est\u00eb refresh all in Valinor. When the Sun and Moon were set in motion, the prayers of L\u00f3rien and Est\u00eb moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. No tale tells of Irmo after the First Age; his gardens remain in Valinor, fairest of all places."
    ],"""

este_entry = """    "este": ["s",
      "Est\u00eb the Gentle, healer of hurts and weariness, spouse of Irmo (L\u00f3rien). Grey is her raiment; rest is her gift. She walks not by day, but sleeps upon an island in the tree-shadowed lake of L\u00f3rellin. From the fountains of Irmo and Est\u00eb all who dwell in Valinor draw refreshment, and the Valar themselves come to L\u00f3rien to find repose and easing the burden of Arda.",
      "When the Sun and Moon were set in motion, the prayers of L\u00f3rien and Est\u00eb moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. Her fountains are grey, and grief and weariness dissolve in them. She is the healer the Valar seek when the weight of the world grows too heavy; her island in L\u00f3rellin's lake is the quietest place in all Aman. No tale tells of her coming to Middle-earth; she remains in Valinor, the gentle healer whose fountains wash away the weariness of ages."
    ],"""

mandos_entry = """    "mandos": ["s",
      "The doomsman of the gods -- the judge who speaks fate and cannot take it back. If a prophecy in this world sounds unbending, it almost certainly came from him.",
      "The Doom of the North -- his sentence on the rebelling Noldor -- shaped the entire First Age. He also foretold that the oath of F\u00ebanor's sons would destroy them, that Morgoth would return, and that Turambar would deliver the final stroke; all of which came or comes true."
    ],"""

aule_marker = """    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it -- though Il\u00favatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aul\u00eb's impatient handiwork was set to sleep under stone until their coming -- hence the Dwarves' belief that they sleep in stone until the last days, and will help Aul\u00eb rebuild the world after."
    ],
    "witch-king-of-angmar": ["l","""

new_aule_section = aule_marker + "\n" + irmo_entry + "\n" + este_entry + "\n" + mandos_entry + "\n"

with open("src/content/packs/maintenance/maint-0X.ts", "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace(
    '''    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it -- though Il\u00favatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aul\u00eb's impatient handiwork was set to sleep under stone until their coming -- hence the Dwarves' belief that they sleep in stone until the last days, and will help Aul\u00eb rebuild the world after."
    ],
    "witch-king-of-angmar": ["l","'',
    aule_marker + "\n" + irmo_entry + "\n" + este_entry + "\n" + mandos_entry + "\n"
)

with open("src/content/packs/maintenance/maint-0X.ts", "w", encoding="utf-8") as f:
    f.write(content)

print("Step 2 done")