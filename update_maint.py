import re

with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

# 1. Update cirdan entry
old_cirdan = r'''    "cirdan": ["l,s",
      "The Shipwright, lord of the Havens — he gave Gandalf his Ring of fire, Narya.",
      "Círdan was lord of the Falathrim, the first mariners of Middle-earth, and remained by the sea while the other Elves went west. He built the seven swift ships for Turgon and the last ship that bore Elrond and the Ring-bearers. He bore Narya through the dark years and gave it to Mithrandir at the Havens, telling him its fire would be needed. After the Ring-bearers sailed he remained at the Havens still, to guard them until the last ship sails."
    ],'''

new_cirdan = '''    "cirdan": ["l,s",
      "The Shipwright, lord of the Havens — he gave Gandalf his Ring of fire, Narya. One of the three greatest of the Eldar who held the Three Rings, mighty among the Wise.",
      "Círdan was lord of the Falathrim, the first mariners in Middle-earth and the first makers of ships, and remained by the sea while the other Elves went west. At Turgon's bidding he built the seven swift ships that sought Valinor, and he made the white ship that bore Elrond and the Ring-bearers away. He held the Ring of Fire and surrendered it to Mithrandir at the Grey Havens, saying: 'For this is the Ring of Fire, and with it you may rekindle hearts in a world that grows chill. But as for me, my heart is with the Sea, and I will dwell by the grey shores, guarding the Havens until the last ship sails. I will await you.' He greeted the Ring-bearers at the gates of the Grey Havens, saying 'All is now ready,' and led them to the white ship he had made ready. The Prologue of The Fellowship says some say he dwells there still, until the Last Ship sets sail into the West."
    ],'''

content = re.sub(re.escape(r'''    "cirdan": ["l,s",
      "The Shipwright, lord of the Havens — he gave Gandalf his Ring of fire, Narya.",
      "Círdan was lord of the Falathrim, the first mariners of Middle-earth, and remained by the sea while the other Elves went west. He built the seven swift ships for Turgon and the last ship that bore Elrond and the Ring-bearers. He bore Narya through the dark years and gave it to Mithrandir at the Havens, telling him its fire would be needed. After the Ring-bearers sailed he remained at the Havens still, to guard them until the last ship sails."
    ],'''), new_cirdan, content)

# 2. Add damrod, deorwine, elfhelm after cirdan and before galadriel
insertion_marker = '    ],\n    "galadriel": ["l,s",'
new_entries = '''    ],
    "damrod": ["l",
      "Ranger of Ithilien, one of Faramir's two men who ambushed a Haradrim regiment on the road above the Cross-roads and carried the hobbits blindfolded to the boats.",
      "With Mablung of Ithilien he kept watch on the road where it passes through the cloven way, and the Haradrim were taken in the trap; one Southron captain fell with green arrow-feathers in his neck below a golden collar. Then the Mûmak crashed out of the trees, its war-tower smashed in its furious passage through the woods, and a mighty warrior of the Swertings still clung to its neck; arrows skipped and snapped harmlessly about its triple hide, and what became of it Sam never heard. The books name Damrod no further after the ambush — he has no page in The Return of the King, where Mablung of Ithilien has one."
    ],
    "deorwine": ["l",
      "Chief of the King's household knights of the Mark, who rode with Théoden to the Pelennor.",
      "Seven of the King's household knights fell at the Pelennor, and Déorwine their chief was among them; they were laid apart from their foes and the fell beast, and spears were set about them. A maker in Rohan made a song of the Mounds of Mundburg, naming him: 'Dúnhere and Déorwine, doughty Grimbold, Herefara and Herubrand, Horn and Fastred, fought and fell there in a far country: in the Mounds of Mundburg under mould they lie with their league-fellows, lords of Gondor.'"
    ],
    "elfhelm": ["l",
      "Théoden's marshal, who commanded the éored that carried Merry to the Rammas and led his company on the right when they passed the wall.",
      "Gandalf sent him with many Riders to Edoras to hold Meduseld while the host rode north, so he was not at the Fords of Isen. At the Rammas Théoden set his company on the right when they passed the wall, and his men were among the siege-engines hewing and slaying. Three thousand of the Rohirrim were put under his command to waylay the West Road against the enemy in Anôrien, and at the Field of Mordor he stood with Éowyn and many knights of the Mark before the barrier before the City."
    ],'''

content = content.replace(
    '    ],\n    "galadriel": ["l,s",',
    '    ],\n    "damrod": ["l",\n      "Ranger of Ithilien, one of Faramir\'s two men who ambushed a Haradrim regiment on the road above the Cross-roads and carried the hobbits blindfolded to the boats.",\n      "With Mablung of Ithilien he kept watch on the road where it passes through the cloven way, and the Haradrim were taken in the trap; one Southron captain fell with green arrow-feathers in his neck below a golden collar. Then the Mûmak crashed out of the trees, its war-tower smashed in its furious passage through the woods, and a mighty warrior of the Swertings still clung to its neck; arrows skipped and snapped harmlessly about its triple hide, and what became of it Sam never heard. The books name Damrod no further after the ambush — he has no page in The Return of the King, where Mablung of Ithilien has one."\n    ],\n    "deorwine": ["l",\n      "Chief of the King\'s household knights of the Mark, who rode with Théoden to the Pelennor.",\n      "Seven of the King\'s household knights fell at the Pelennor, and Déorwine their chief was among them; they were laid apart from their foes and the fell beast, and spears were set about them. A maker in Rohan made a song of the Mounds of Mundburg, naming him: \'Dúnhere and Déorwine, doughty Grimbold, Herefara and Herubrand, Horn and Fastred, fought and fell there in a far country: in the Mounds of Mundburg under mould they lie with their league-fellows, lords of Gondor.\'"\n    ],\n    "elfhelm": ["l",\n      "Théoden\'s marshal, who commanded the éored that carried Merry to the Rammas and led his company on the right when they passed the wall.",\n      "Gandalf sent him with many Riders to Edoras to hold Meduseld while the host rode north, so he was not at the Fords of Isen. At the Rammas Théoden set his company on the right when they passed the wall, and his men were among the siege-engines hewing and slaying. Three thousand of the Rohirrim were put under his command to waylay the West Road against the enemy in Anôrien, and at the Field of Mordor he stood with Éowyn and many knights of the Mark before the barrier before the City.\"\n    ],\n    \"galadriel\": [\"l,s\",]

content = content.replace(
    '    ],\n    \"galadriel\": ["l,s",',
    new_entries
)

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.write(content)

print("Done!")
EOF
python3 /home/nathan/westmarch/update_maint.py