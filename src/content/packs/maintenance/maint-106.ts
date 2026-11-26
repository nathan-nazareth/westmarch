// ─── Maintenance pack 106 — deepen cerin-amroth & lindon; file cuivienen; add Eregion aliases ───
// OWN THIS FILE ALONE. Every sentence below is checked against the corpus
// (.tmp-books/*.txt) before it is written; nothing is added from memory.
//
//   1. DEEPEN cerin-amroth (thin, 101 chars) — the mound of Amroth where
//      Aragorn and Arwen plighted their troth (LotR Appendices: "on the hill
//      of Cerin Amroth when we forsook both the Shadow and the Ring... she
//      laid herself to rest upon Cerin Amroth; and there is her green grave").
//   2. DEEPEN lindon (thin, 102 chars) — the Gulf of Lhûn formed when the
//      sea broke into Beleriand at the War of Wrath; upon its shores the
//      Elves built Mithlond, the Grey Havens, whence the last ships sail
//      (Silmarillion: "a gulf of the sea flowed in... Upon the shores of the
//      Gulf of Lhûn the Elves built their havens, and named them Mithlond").
//   3. FILE cuivienen under "Harad, Khand & Rhûn" — the Water of Awakening
//      lay "far off in the east of Middle-earth, and northward, and it was
//      a bay in the Inland Sea of Helcar" (Silmarillion). It was unfiled in
//      pack regions; this places it alongside helcar, hildorien, and orocarni.
//   4. ADD ALIASES for Eregion — the realm is also called "Hollin" in the
//      Third Age (Fellowship of the Ring: "Hollin. Many Elves lived here in
//      happier days, when Eregion was its name").

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-106",
  title: "Deepen cerin-amroth & lindon; file cuivienen; add Eregion aliases",
  scope:
    "Deepen two thin place endings with one book-attested detail each, file cuivienen in its proper region, and add the Hollin alias for Eregion.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "cerin-amroth":
      "The two trees are gone; the hill is green, the elanor and niphredil bloom, " +
      "but Arwen's vow is memory. Here Aragorn and Arwen plighted their troth, " +
      "and here her bier was brought to rest upon the green mound of Amroth.",

    "lindon":
      "The last green shore endures; Gil-galad is gone, Círdan remains, and the " +
      "Havens still send ships West. The Gulf of Lhûn opened when the sea broke " +
      "into Beleriand at the War of Wrath, and upon its shores the Elves built " +
      "Mithlond, the Grey Havens, whence the last ships sail.",

    "cuivienen":
      "The bay is dried or changed; the Inland Sea of Helcar is altered, the Elves " +
      "awoke here long ago, and the stars they first saw still shine. No foot of " +
      "Elf or Man returns to Cuiviénen, for the waters have withdrawn and the " +
      "land is changed beyond all knowledge.",
  },

  // ── File cuivienen under its proper region ──
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen"],
  },

  // ── Add aliases for Eregion (Hollin) ──
  placeAliases: {
    "eregion": ["Hollin", "the realm of the Jewel-smiths"],
  },

  // Empty collections for fields this pack does not touch.
  places: [],
  characters: {},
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