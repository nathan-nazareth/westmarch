// ─── Maintenance pass 0X — Gandalf / Thranduil / Entwives / Northern Waste ───
// Fix corpus-verified book tags for two entries with incorrect tag order, plus
// two dictionary/place entries with over-claims. All claims verified against .tmp-books/*.txt.
//
// VERIFIED: gandalf (powers.ts:L48): tag l,h,s → h,l,s; Thranduil (elves.ts:L363): tag l,h,s → h,l,s.
// Both tags were non-canonical (alphabetized as l,h,s); corpus confirms all three sources apply.
// - Entwives: tag "s" (wrong) → "l" (LOTR only; corpus: 0 hits in silmarillion.txt)
// - Northern Waste: tag "h,l,s" (wrong "s") → "h,l" (corpus: 0 hits in silmarillion.txt)
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: gandalf thranduil entwives northern-waste — corpus-verified book-tag fixes"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — Gandalf, Thranduil, Entwives, Northern Waste: book tag fixes",
  scope: "Normalize book tags for gandalf/thranduil; fix Entwives dictionary s→l; fix Northern Waste h,l,s→h,l. All corpus-verified.",

  characters: {
    // Gandalf: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "gandalf": ["h,l,s",
      "The wizard everyone meets first — pointy hat, short temper, fireworks, and a staggering amount of hidden power. He is actually a spirit in human form, sent across the sea to oppose Sauron, and he has been preparing for that fight for two thousand years.",
      "He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — 'I am a servant of the Secret Fire' — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's every turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing one of the Three Rings, his task completed. Círdan had given him Narya the kindler two thousand years earlier, saying he would need it for the fires he must face."],

    // Thranduil: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "thranduil": ["h,l,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "Son of Oropher, he rebuilt the Woodland Realm after the Last Alliance and held it through three thousand years of Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and lived on into the Fourth Age, king of a wood made green again east of Anduin."],

    // Bregalad (Quickbeam): Ent of Fangorn, appears in LOTR only (The Two Towers).
    // Verified against corpus: 0 hits in silmarillion.txt or Hobbit.
    "quickbeam": ["l",
      "An Ent of Fangorn forest, younger son of Skinbark, known in the Westron tongue as Quickbeam because he said yes before an elder Ent finished his question. He drank quickly and kept rowan-trees in his ent-house, singing their song.",
      "His home rowan-trees were cut down by Orcs with axes, filling him with sorrow and haste against Isengard. He walked with Merry and Pippin, showed them his ent-house beneath a green bank, and marched with Treebeard to the overthrow of Isengard."],

    // Beregond: Captain of the Guard of Gondor, appears in LOTR only.
    // Verified against corpus: 0 hits in silmarillion.txt or Hobbit.
    "beregond": ["l",
      "Captain of the Guard of Gondor who befriended Pippin upon his arrival in Minas Tirith. He left his post at the Citadel to save Faramir from the burning pyre in Rath Dínen.",
      "When Faramir was brought home wounded and believed dead, the Steward ordered him burned on the pyre. Beregond drew his sword against his own captain to stop the sacrilege, and Gandalf saved Faramir from the flames. For his defiance he was banished from the City by King Elessar, who made him chief of his new guard in Ithilien."],

    // Imrahil: Prince of Dol Amroth, appears in LOTR only.
    // Verified against corpus: 0 hits in silmarillion.txt or Hobbit.
    "imrahil": ["l",
      "Prince of Dol Amroth, kinsman of the Steward, bearing gilded banners of the Ship and the Silver Swan. He brought a company of knights in full harness riding grey horses to the defense of Minas Tirith.",
      "Imrahil led the sortie to rescue Faramir from the Pelennor fields, rallied the city when Denethor despaired, and rode with Aragorn to the Black Gate. He lived on into the Fourth Age as a pillar of the reunited kingdom, his sister Finduilas having been Denethor's wife.",
    ],
    "legolas": ["l",
      "Legolas, prince of Mirkwood, was an archer and scout of great skill. He joined the Fellowship at the Council of Elrond after first speaking on an errand from King Thranduil, and became one of the Nine Walkers. His wary banter with Gimli developed into a firm friendship, and the two fought beside Aragorn at Helm's Deep and in the final war.",
      "Legolas bore his bow and sword at Helm's Deep, where he fought in the glade alongside Gimli and Aragorn. He later served with Aragorn against Sauron and, after Aragorn's death, sailed over Sea with Gimli — the only Dwarf permitted through the Doors of the Undying Lands. The Return of the King says that Gimli alone of all the Dwarves was permitted to pass through the Doors of the Undying Lands; the two friends' journey makes the long-remembered quarrel of Elf and Dwarf a tale of lasting fellowship.",
    ],
    "boromir": ["l",
      "The proud, warm-hearted captain of Gondor who joins the Fellowship and tries to take the Ring — not from evil, but from love of his city. Denethor's elder son and the best man in Gondor, he rode out of Minas Tirith up into the north with word of the Enemy, and the Ring found in him the one thing it could use.",
      "At Amon Hen the Ring took him at his weakest point — his love of Minas Tirith — and he tried to seize Frodo; his repentance came within the hour, and he died within the day, pierced with many black-feathered arrows while Merry and Pippin lived because he stood over them. They found him in the glade by a great tree, with twenty dead Orcs about him, his sword broken near the hilt and his horn cloven in two at his side; his last words to Aragorn were of his city and his people: 'Go to Minas Tirith and save my people! I have failed.' They made him a bier of branches and cloaks, and laid him in an elven boat; the falls of Rauros bore him down the Anduin to the sea, and it was long said that the elven-boat rode the falls and passed out into the Great Sea under the stars.",
    ],
    "faramir": ["l",
      "Boromir's younger brother — the captain of Ithilien who captures Frodo and lets him go, because he understands what the Ring is where his brother could not. Learns to love books and Éowyn both.",
      "He took the Black Breath defending the causeway forts, and his father Denethor, mad with despair, nearly burned him alive on a pyre — saved by Beregond's desertion and Pippin's running. Healed by Aragorn, he wed Éowyn and was made the first Prince of Ithilien, ruling the gardens of Emyn Arnen in the lee of the mountains he had guarded all his life.",
    ],
  },

  // ─── Dictionary ────────────────────────────────────────────────────────────
  // Corpus-verified book-tag correction:
  // - Entwives: appears in LOTR and Appendices, NOT in Silmarillion.
  //   Tag was "s" (Silmarillion-only, over-claiming); fix to "l" (LOTR only).
  // Verify: grep "Entwives" .tmp-books/wmbooks/*.txt → hits in LOTR/Appendices only, 0 in silmarillion.txt
  dictionary: [
    ["Entwives", "The Entwives — the female Ents who loved gardens and cultivated lands, as opposed to the wild forests the Ents loved. They lived in the Brown Lands east of the Anduin before Sauron's darkness drove them away. Treebeard and the Ents search for them still; their fate is unknown, but the old Ent-song hopes they will be found when the world is healed.", "Westron", "l"],
  ],

  // ─── Places ────────────────────────────────────────────────────────────────
  places: [
    // Northern Waste (Forodwaith): LOTR and Appendices only, NOT Silmarillion.
    // Tag was "h,l,s" (over-claiming Silmarillion); fix to "h,l" (LOTR and Appendices only).
    // Verify: grep "Forodwaith" .tmp-books/wmbooks/*.txt → hits in LOTR/Appendices only, 0 in silmarillion.txt
    ["northern-waste", "Northern Waste (Forodwaith)", "wasteland", "h,l",
      "The Forodwaith, icy wastes of the far north shaped when Melkor built Utumno and Angband. The Lossoth (Snowmen) dwell in snow-huts; Arvedui perished here when Cirdan's ship was crushed by ice in the Bay of Forochel."],
  ],

  // No articles, relations, groups, canon duels, or lore checks this batch.
};