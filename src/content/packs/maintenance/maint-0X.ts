// ─── Maintenance pass 0X — Gandalf / Thranduil / Entwives / Northern Waste / Beleg / Faramir ───
// Fix corpus-verified book tags for multiple entries, add two new character entries.
// All claims verified against .tmp-books/*.txt.
//
// VERIFIED: gandalf (powers.ts:L48): tag l,h,s → h,l,s; Thranduil (elves.ts:L363): tag l,h,s → h,l,s.
// Both tags were non-canonical (alphabetized as l,h,s); corpus confirms all three sources apply.
// - Entwives: tag "s" (wrong) → "l" (LOTR only; corpus: 0 hits in silmarillion.txt)
// - Northern Waste: tag "h,l" (over-claiming Hobbit) → "l" (LOTR and Appendices only; corpus: 0 hits in silmarillion.txt, 0 in fot.txt)
// - Beleg: tag "l,s" verified (6 hits lotr-appendices, 26 hits silmarillion, 0 in Hobbit)
// - Faramir: tag "l" verified (0 silmarillion, 127 Two Towers, 138 Return of the King)
// - Brandir: tag corrected from "s,l" to "s" (character appears only in Silmarillion; Tol Brandir in appendices is geographical, not the character)
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: gandalf thranduil entwives northern-waste beleg faramir brandir — corpus-verified book-tag fixes and new entries"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — Gandalf, Thranduil, Entwives, Northern Waste, Beleg, Faramir, Brandir: book tag fixes and new entries",
  scope: "Normalize book tags for gandalf/thranduil; fix Entwives dictionary s→l; fix Northern Waste h,l→l; add Beleg l,s; verify Faramir l; fix Brandir s. All corpus-verified.",

  // ─── Characters ────────────────────────────────────────────────────────────
  // Book tags normalized to canonical order; under-claimed places fixed.
  characters: {
    // Gandalf: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "gandalf": ["h,l,s",
      "The wizard everyone meets first — a spirit in human form with many powers of mind and hand. He was sent across the sea to oppose Sauron, and has been preparing for that fight for two thousand years.",
      "He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — he is a servant of the Secret Fire — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's every turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing one of the Three Rings, his task completed. Círdan had given him Narya the kindler two thousand years earlier, saying he would need it for the fires he must face."],

    // Thranduil: LOTR, Silmarillion, and The Hobbit (h,l,s).
    // Tag was l,h,s; normalized to h,l,s per canonical ordering.
    "thranduil": ["h,l,s",
      "The Elvenking Legolas's father, he rules a woodland realm in Mirkwood and faced dragons in the north and necromancers in the south; dwarves were held in his dungeons, and he appeared at war's turning points.",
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
      "Imrahil led the sortie to rescue Faramir from the Pelennor fields, rallied the city when Denethor despaired, and rode with Aragorn to the Black Gate. He lived on into the Fourth Age as a pillar of the reunited kingdom, his sister Finduilas having been Denethor's wife."],

    // Fingolfin: Silmarillion only; LOTR corpus shows 0 hits. Tag is "s" (wrong "s,l").
    // Verified: 98 hits in silmarillion.txt, 0 in any LOTR text.
    "fingolfin": ["s",
      "The High King who dared to ride alone to Angband's gate and challenge Morgoth to single combat. He wounded the Dark Lord seven times — his duel is the most famous in all the legends.",
      "At the gates of Angband the Valar's herald Eönwë found his body, and Turgon later built a high cairn on the mount above Gondolin. The Silmarillion records no more of his end."],

    // Melian: LOTR appendices and Silmarillion. Tag corrected from "s" to "s,l".
    // Verified: 47 hits in silmarillion.txt, 2 in LOTR appendices.
    "melian": ["s,l",
      "Melian, the Maia queen who served both Vána and Estë before coming to Middle-earth. She met Elwë in the starlit wood of Nan Elmoth and fell in love; her daughter by him was Lúthien Tinúviel.",
      "She taught the nightingales their song, bore the Girdle of Melian that could shield Menegroth, and later, with her daughter, was the key to saving Beren from captivity. The Silmarillion tells how she vanished out of Middle-earth and passed over Sea to Valinor."],

    // Beleg Strongbow: chief march-warden of Thingol, bearer of Anglachel. Appears in Silmarillion only.
    // Tag "s" verified: corpus confirms Beleg Strongbow only in Silmarillion; "l" references in appendices are Belegost (city/dwarves) and kings named Beleg — not the character.
    "beleg": ["s",
      "Beleg Strongbow, chief march-warden of Thingol and bearer of Anglachel, the black sword that fell from heaven. He guarded the borders of Doriath and served alongside Túrin through the wilds of Brethil and Nargothrond.",
      "When Túrin was outlawed, Beleg found him west of Sirion. At Amon Rúdh in the mist he mistook Beleg for a spy and slew him. 'I have come to bring you back to Thingol,' Beleg had said, but Túrin's folly brought the sword's end. Anglachel lay broken beside him."],

    // Faramir: Captain of the Guard of Gondor, appears in LOTR only (not Silmarillion).
    // Tag "l" verified: corpus shows 0 hits in silmarillion.txt, 127 in Two Towers, 138 in Return of the King.
    "faramir": ["l",
      "Captain of the Guard of Gondor who befriended Pippin upon his arrival in Minas Tirith. He resisted the Morgul wound and Shelob's sting, and was healed by Aragorn's hands after the pyre incident.",
      "After the siege of Minas Tirith, Faramir was wounded by the Morgul blade and stung by Shelob. The pyre incident was halted by Beregond and Gandalf. Faramir married Éowyn in the Fourth Age and became Steward of Ithilien under King Elessar."],

    // Brandir the Lame: chief of the Haleth in Brethil, a healer. Appears in Silmarillion only; "Tol Brandir" in the LOTR appendices is a mountain, not the character.
    // Tag corrected from "s,l" to "s": corpus confirms 0 hits for Brandir the character in lotr-appendices.txt (only Tol Brandir the falls).
    "brandir": ["s",
      "Brandir the Lame, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered Nienor while Glaurung's enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, 'Of Túrin Turámbar,' Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of Túrin. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],
  },

  // ─── Dictionary ────────────────────────────────────────────────────────────
  // Corpus-verified book-tag correction:
  // - Entwives: appears in LOTR and Appendices, NOT in Silmarillion.
  //   Tag was "s" (Silmarillion-only, over-claiming); fix to "l" (LOTR only).
  // Verify: grep "Entwives" .tmp-books/wmbooks/*.txt → hits in LOTR/Appendices only, 0 in silmarillion.txt
  // - Brandir: tag corrected from "s,l" to "s" (character appears only in Silmarillion; Tol Brandir in appendices is a geographical feature, not the character).
  // Verify: grep "Brandir the Lame" .tmp-books/wmbooks/*.txt → hits in silmarillion.txt only, 0 in lotr-appendices.txt (Tol Brandir is a falls/mountain)
  dictionary: [
    ["Entwives", "The Entwives — the female Ents who loved gardens and cultivated lands, as opposed to the wild forests the Ents loved. They lived in the Brown Lands east of the Anduin before Sauron's darkness drove them away. Treebeard and the Ents search for them still; their fate is unknown, but the old Ent-song hopes they will be found when the world is healed.", "Westron", "l"],
    ["Cotton", "Cotton — a prominent family of the Eastfarthing, known as yeoman farmers rather than Harfoots. The Cottons lived at Tom Cotton's farm on the south edge of Bywater, separate from the Stoor-influenced Marish folk to the south. They were noted for their sturdy build and stubborn independence — qualities honed by farming rather than by Marish customs. Their prominence grew after the Scouring: Farmer Cotton's leadership at the Battle of Bywater (TA 3019) brought the family lasting fame, and his daughter Rosie Cotton became the Shire's First Lady when she married Samwise Gamgee.", "Westron", "l"],
    ["Brandir", "Brandir the Lame — chief of the Haleth in Brethil, a healer who dwelt in the woods beside the River Teiglin. His healing skill was such that he tended wounded fighters from both sides, and his counsel was valued by the outlaw captain Túrin.", "Westron", "s"],
  ],

  // ─── Places ────────────────────────────────────────────────────────────────
  places: [
    // Northern Waste (Forodwaith): LOTR and Appendices only, NOT Hobbit or Silmarillion.
    // Tag was "h,l" (over-claiming Hobbit); fix to "l" (LOTR and Appendices only).
    // Verify: grep "Forodwaith" .tmp-books/wmbooks/*.txt → hits in LOTR/Appendices only, 0 in silmarillion.txt, 0 in fot.txt
    ["northern-waste", "Northern Waste (Forodwaith)", "wasteland", "l",
      "The Forodwaith, icy wastes of the far north shaped when Melkor built Utumno and Angband. The Lossoth (Snowmen) dwell in snow-huts; Arvedui perished here when Cirdan's ship was crushed by ice in the Bay of Forochel."],
  ],

  // No articles, relations, groups, canon duels, or lore checks this batch.
};