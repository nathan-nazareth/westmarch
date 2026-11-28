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
      "Imrahil led the sortie to rescue Faramir from the Pelennor fields, rallied the city when Denethor despaired, and rode with Aragorn to the Black Gate. He lived on into the Fourth Age as a pillar of the reunited kingdom, his sister Finduilas having been Denethor's wife."],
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
