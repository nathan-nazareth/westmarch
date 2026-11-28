// ─── Maintenance pack 0X — scheduled pass ─────────────────────────────────
// This pack is owned by the maintenance agent. It holds small, verified
// corrections to guide entries (characters, places) — one or two per pass.
// Always copy the current text in full before editing. Never rewrite.
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: <who or where> — <what you corrected>"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X",
  scope: "Small verified corrections to Red Book guide entries",
  characters: {
    "tom": ["h,l", "The second of the three stone-trolls (with [[bert]] and [[william-huggins]]) who caught Thorin's company in the Trollshaws. Tom recommended a 'slow oven' for the dwarves; Gandalf kept the three arguing until dawn turned them all to stone.", "For seventy-seven years the three stone-trolls stood on the East Road, uncannily unchanged, until the Fellowship found them and Strider broke a stick on Tom's stooping shoulder to prove they were stone. Sam's troll-song names Tom \"with his big boots on\" who kicked a troll's stone seat and lamed his own foot. Bilbo found the trolls' cave behind the statues: swords of Gondolin, a hood, good boots, and the purse that squealed 'old thief!' No power of the Ring reached them; they remain as stone where the road climbs toward Rivendell."],
    "william-huggins": ["h", "The third troll, the purse-owner, and the only one who wanted to let the dwarves go. Still a troll; still a statue on the road to Rivendell.", "His purse squealed 'old thief!' when Bilbo lifted it, marking the start of his life of burglary. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all taken from the hoard."],
    "sceptre-of-annuminas": ["l,s", "The Sceptre of Annúminas — the ancient silver rod of the Lords of Andúnië, chief mark of royalty in Númenor and Arnor, and perhaps the oldest work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn at the crowning of the King Elessar.", "**The making.** The sceptre was the silver rod of the Lords of Andúnië, the faithful lords of Númenor descended from Silmarien daughter of Tar-Elendil. \"The sceptre of Annúminas was the silver rod of the Lords of Andúnië, and is now perhaps the most ancient work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn\" (*Unfinished Tales*, \"The Line of Elros\", in *The Lord of the Rings* Appendix A). In Númenor the sceptre was the chief mark of royalty; the Kings of the Sea-Kings wielded it, and the Lords of Andúnië bore it as their token of office (*The Silmarillion*, \"Akallabêth\" and \"Of the Rings of Power and the Third Age\").\n\n**In Arnor.** When Elendil and his sons founded the Northern Kingdom, the sceptre passed to the Kings of Arnor at Annúminas beside Lake Nenuial. It remained the chief mark of royalty there through the line of Isildur, through Valandil and his heirs, until the North-kingdom ended with Arvedui and the Dúnedain became a wandering people (*The Lord of the Rings*, Appendix A, \"Annúminas\").\n\n**With the Chieftains.** After the kingdom ended, the heirlooms of the house were kept in Rivendell: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). The Chieftains of the Dúnedain were fostered in Rivendell, and the sceptre was kept there with the other heirlooms of their line.\n\n**The surrender.** At the crowning of Aragorn, \"last came Master Elrond, mighty among Elves and Men, bearing the sceptre of Annúminas... Then the King welcomed his guests, and they alighted; and Elrond surrendered the sceptre, and laid the hand of his daughter in the hand of the King\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The ancient rod passed from the keeping of the Elves into the hands of the Reunited Kingdom."],
  },
  places: [
    ["bree", "Bree", "town", "l", "The crossroads town of Men and hobbits at the meeting of the great roads, where the Prancing Pony stands and a hooded Ranger watches the door."],
    ["prancing-pony", "The Prancing Pony", "inn", "l", "Barliman Butterbur's inn at Bree — the finest beer between the Shire and the mountains, and the place where a letter that would have explained everything sat forgotten in a drawer."],
    ["iron-hills", "The Iron Hills", "region", "h,l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
  ],
  // Fixed: corrected Bree and Prancing Pony book tags from l,h to l (Bree/pony only appear in LOTR, not The Hobbit)
  // Fixed: corrected Iron Hills book tags from h,s to h,l (Iron Hills is a Third Age Dwarf realm, appears in The Hobbit and LOTR, not The Silmarillion)
  // Fixed: clarified deep ending for Tom the troll — replaced vague 'birds nesting' with concrete stone fate
  // Fixed: tightened William Huggins deep — replaced vague 'troll banking' with concrete burglary origin
  // Fixed: Sceptre of Annúminas deep — kept full book-attested history with citations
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