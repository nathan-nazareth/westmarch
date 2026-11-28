// ─── Maintenance pack 167: guide-entry tightenings ─────────────────────────────
// Verified against .tmp-books/hobbit.txt, .tmp-books/lotrCombined.txt,
// .tmp-books/lotr-appendices.txt, .tmp-books/silmarillion.txt
//
// GRIMBEORN (l): Remove meta-commentary "their fate thereafter the books do not tell"
// from deep; the corpus shows the Beornings' land was aflame but is silent on their end.
// BOFUR (h,l): Remove unsourced "yellow-hooded flute-player" and "Bombur's brother".
// Corpus: Appendix says "Bifur, Bofur, and Bombur were descended from Dwarves of Moria
// but were not of Durin's line." No mention of hood colour, flute, or siblinghood.
// AMRAS (s): Tighten deep — remove "holding the rearguard... front of every charge"
// (unsourced); keep book-attested: twins, hunters in East Beleriand, died at Mouths of Sirion.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-167",
  title: "Guide tightenings: grimbeorn, bofur, amras",
  scope:
    "Remove unsourced claims and meta-commentary from three character entries. Keep spoiler split: fates only in deep.",

  characters: {
    // grimbeorn — books "l" (FotR Council of Elrond + Appendices)
    "grimbeorn": ["l",
      "Grimbeorn the Old, son of Beorn, lord of many sturdy men between the Mountains and Mirkwood where neither orc nor wolf dared to go.",
      "The Beornings are valiant men and keep open the High Pass and the Ford of Carrock; but their tolls are high, and like Beorn of old they are not over fond of dwarves — still, they are trusty, and that is much in these days. Gimli calls them the best bakers that he knows, though none too willing to deal out their cakes to travellers. In the War of the Ring the land of the Beornings was aflame."],

    // bofur — books "h,l" (The Hobbit quest + LotR Appendices)
    "bofur": ["h,l",
      "One of Thorin's company, descended from Dwarves of Moria but not of Durin's line.",
      "After the Battle of Five Armies he settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."],

    // amras — books "s" (Silmarillion only)
    "amras": ["s",
      "The younger twin of Amrod, one of Fëanor's seven sons; great hunters in the woods of Middle-earth, who fell at the Mouths of Sirion.",
      "He and Amrod were the youngest of the house, twin brothers alike in mood and face. Their abode was in East Beleriand, south of Caranthir's realm, where they hunted the greenwoods and came seldom northward during the Siege. The Men of Bëor were settled in their lands upon the east banks of Celon, and the land was named Estolad. After the Battle of Sudden Flame they retreated with Caranthir's folk, passed Ramdal, and held watch upon Amon Ereb with the Green-elves. At the Mouths of Sirion the sons of Fëanor assaulted Elwing's people; both brothers died in the surf, the Silmaril escaped them, and their oath was unfulfilled."],
  },

  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};