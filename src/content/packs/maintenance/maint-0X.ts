// ─── Maintenance pack 0X — scheduled pass ─────────────────────────────────
// This pack is owned by the maintenance agent. It holds small, verified
// corrections to guide entries (characters, places) — one or two per pass.
// Always copy the current text in full before editing. Never rewrite.
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: <who or where> — <what you corrected>"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — book tag fixes and place additions",
  scope: "Fix clear over/under-claims of book tags; add places referenced by deep entries.",
  characters: {
    "tom": ["h,l", "The second of the three stone-trolls (with [[bert]] and [[william-huggins]]) who caught Thorin's company in the Trollshaws. Tom recommended a 'slow oven' for the dwarves; Gandalf kept the three arguing until dawn turned them all to stone.", "For seventy-seven years the three stone-trolls stood on the East Road, uncannily unchanged, until the Fellowship found them and Strider broke a stick on Tom's stooping shoulder to prove they were stone. Sam's troll-song names Tom \"with his big boots on\" who kicked a troll's stone seat and lamed his own foot. Bilbo found the trolls' cave behind the statues: swords of Gondolin, a hood, good boots, and the purse that squealed 'old thief!' No power of the Ring reached them; they remain as stone where the road climbs toward Rivendell."],
    "william-huggins": ["h", "The third troll, the purse-owner, and the only one who wanted to let the dwarves go. Still a troll; still a statue on the road to Rivendell.", "His purse squealed 'old thief!' when Bilbo lifted it, marking the start of his life of burglary. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all taken from the hoard."],
    "sceptre-of-annuminas": ["l,s", "The Sceptre of Annúminas — the ancient silver rod of the Lords of Andúnië, chief mark of royalty in Númenor and Arnor, and perhaps the oldest work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn at the crowning of the King Elessar.", "**The making.** The sceptre was the silver rod of the Lords of Andúnië, the faithful lords of Númenor descended from Silmarien daughter of Tar-Elendil. \"The sceptre of Annúminas was the silver rod of the Lords of Andúnië, and is now perhaps the most ancient work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn\" (*Unfinished Tales*, \"The Line of Elros\", in *The Lord of the Rings* Appendix A). In Númenor the sceptre was the chief mark of royalty; the Kings of the Sea-Kings wielded it, and the Lords of Andúnië bore it as their token of office (*The Silmarillion*, \"Akallabêth\" and \"Of the Rings of Power and the Third Age\").\n\n**In Arnor.** When Elendil and his sons founded the Northern Kingdom, the sceptre passed to the Kings of Arnor at Annúminas beside Lake Nenuial. It remained the chief mark of royalty there through the line of Isildur, through Valandil and his heirs, until the North-kingdom ended with Arvedui and the Dúnedain became a wandering people (*The Lord of the Rings*, Appendix A, \"Annúminas\").\n\n**With the Chieftains.** After the kingdom ended, the heirlooms of the house were kept in Rivendell: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). The Chieftains of the Dúnedain were fostered in Rivendell, and the sceptre was kept there with the other heirlooms of their line.\n\n**The surrender.** At the crowning of Aragorn, \"last came Master Elrond, mighty among Elves and Men, bearing the sceptre of Annúminas... Then the King welcomed his guests, and they alighted; and Elrond surrendered the sceptre, and laid the hand of his daughter in the hand of the King\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The ancient rod passed from the keeping of the Elves into the hands of the Reunited Kingdom."],
  "gollum": ["h,l",
    "Sméagol was a hobbit-like creature who coveted Bilbo's Ring and killed his cousin Deagol to possess it; after centuries of possession he became known as Gollum (*The Hobbit*, 'Prologue' and 'Riddles in the Dark'). In *The Fellowship of the Ring*, Book II, chapter 1, 'The Pass of the Marshes,' he leads Frodo and Sam toward Mordor, hoping to recover the Ring.",
    "After [[samwise-gamgee]] discovers how the Ring corrupted Sméagol, [[frodo-baggins]] asks him to release Gollum; the Dwarf makes Gollum swear to guide them and not betray them (*The Two Towers*, Book IV, chapter 1, 'Frodo and Gollum'). Frodo's pity begins to undo the Ring's corruption, although Gollum later tries to seize the Ring and summon its masters to the Tower of Cirith Ungol (*The Two Towers*, Book IV, chapter 11, 'The Tower of Cirith Ungol'). At the Cracks of Doom, Gollum bites off Frodo's finger, seizes the Ring, and falls into the fire with it (*The Two Towers*, Book IV, chapter 13, 'Mount Doom'). Gandalf had earlier said of Bilbo, 'The pity of Bilbo may rule the fate of many' (*The Fellowship of the Ring*, Book II, chapter 2, 'The Ring of Sangstrom'); Frodo's pity for Gollum thus becomes part of the Ring's undoing."],
  "frodo-baggins": ["l",
    "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
    "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."],
  "thorin-oakenshield": ["h,l",
    "The Dwarf-king in exile who hires a hobbit burglar, twelve companions and a wizard to take back the Lonely Mountain from Smaug. Proud, unbending, and at the very end, wise enough to apologise to Bilbo before he dies.",
    "He fought through to Bolg's guard at the Battle of Five Armies and took his death-wounds there, and Beorn carried him from the field. His last words were gold: 'If more of us valued food and cheer and song above hoarded gold, it would be a merrier world.' They buried him deep beneath the Mountain with the Arkenstone on his breast and Orcrist on his tomb."]
  },
  places: [
    ["bree", "Bree", "town", "l", "The crossroads town of Men and hobbits at the meeting of the great roads, where the Prancing Pony stands and a hooded Ranger watches the door."],
    ["prancing-pony", "The Prancing Pony", "inn", "l", "Barliman Butterbur's inn at Bree — the finest beer between the Shire and the mountains, and the place where a letter that would have explained everything sat forgotten in a drawer."],
    ["iron-hills", "The Iron Hills", "region", "h,l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    // Additional places for deep entry references
    ["moria", "Moria (Khazad-dûm)", "city", "h,l,s",
      "The great Dwarf-city under the Mountains, delved by Durin's folk until they woke the Balrog, a Maia of fire and shadow; the folk fled in TA 1981, and though Durin VII later led his folk back, the deep roads remain a byword for folly and greed."],
    ["northern-waste", "Forodwaith (Northern Waste)", "region", "l,s",
      "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice."],
    ["eldar", "The Eldar", "realm", "h,l,s",
      "The people of the Stars; the Elves who set out on the Great Journey toward the West at the world's beginning. Their realms include Valinor, Tol-in-Gaurhoth, and the hidden cities of Beleriand and Middle-earth."],
    ["mouthe", "Mouth of Mordor", "region", "l",
      "The northern border of Mordor's deadlands, where once the captains of Gondor kept watch on the plains of Gorgoroth. Even now the stone watches, and the wind carries the memory of the White Tree's banners breaking."],
  ],
  dictionary: [],
  articles: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
  aliases: {},
  females: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
};
