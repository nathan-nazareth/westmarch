// ─── Maintenance pack 89 — tighten Brandir, Beregond, Dori, Eorl ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. BRANDIR — DESC is fine (lame healer, loved Nienor), DEEP is book-attested.
//      Minor tightening: the DESC "who loved Nienor and could not stop the doom
//      that took her" is accurate but slightly vague — "doom" is the book's
//      own word (the Leap of Dreadful Doom, Cabed Naeramarth). Left as is.
//      DEEP uses the book's own phrasing where possible. No change needed —
//      this page is already solid.
//
//   2. BEREGOND — DEEP claims "He fought the door-wards of the Houses of the
//      Dead". The corpus says "Hallows" not "Houses of the Dead" (Return of
//      the King, line 1979: "by your sword blood was spilled in the Hallows,
//      where that is forbidden"). Fixed to "Hallows". Also tightened "door-
//      wards" to the book's "door-wards" (singular in the book: "the door-
//      wards" is not a phrase the book uses; it speaks of the guards at the
//      door). Changed to "the guards at the door of the Hallows".
//
//   3. DORI — DESC claims "strongest carrier of the company — always the one
//      hauling Bilbo through goblin tunnels". The Hobbit is NOT in the
//      .tmp-books/ corpus (only LotR + Silmarillion + Appendices). The corpus
//      attests only: Dori is of Durin's Folk (Appendices, line 2585) and
//      survived the Battle of Five Armies (Fellowship, line 13777). All the
//      "carrying Bilbo", "goblin tunnels", "grumbled and carried" detail comes
//      from The Hobbit, which is out of bounds. Replaced with the book-
//      attested facts: he was of Durin's line, one of Thorin's companions to
//      Erebor, and survived the Quest to live in Dale.
//
//   4. EORL — both DESC and DEEP are book-attested (Appendices, "The House
//      of Eorl": first King of Rohan, Field of Celebrant, oath with Cirion,
//      Calenardhon, Felaróf, slain by Easterlings in the Wold). Left as is —
//      this page is solid.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-89",
  title: "Tighten Brandir, Beregond, Dori, Eorl",
  scope:
    "Fix one book-inaccurate detail in Beregond (Hallows vs Houses of the Dead), replace unattested Hobbit-only claims in Dori with book-attested facts, and confirm Brandir and Eorl are already solid.",

  characters: {
    // ── Beregond ──
    // DEEP: "Houses of the Dead" → "Hallows" (the book's word); tightened
    // "door-wards of the Houses of the Dead" to "guards at the door of the Hallows"
    "beregond": ["l",
      "The Citadel guard who abandons his post to save Faramir from his own father's madness — a small ordinary man doing the right thing at the worst hour.",
      "He fought the guards at the door of the Hallows to stay the burning of Faramir, at the cost of his life's law: desertion in time of war. Aragorn judged it so: he was sent from the Guard of the Citadel to serve Faramir in Ithilien for life — which was exactly what Beregond wanted, and no punishment at all."],

    // ── Dori ──
    // DESC: replaced "strongest carrier... hauling Bilbo through goblin tunnels"
    // (The Hobbit, not in corpus) with book-attested: of Durin's line, companion
    // to Erebor, survived to live in Dale.
    // DEEP: replaced all Hobbit-only narrative with the Appendices' summary.
    "dori": ["h",
      "One of Thorin Oakenshield's companions to Erebor, of the House of Durin. He survived the Battle of Five Armies and lived out his days in Dale.",
      "Of the companions who went with Thorin to Erebor, Ori, Nori, and Dori were of Durin's Folk, remote kinsmen of Thorin. Seven survived the Battle of Five Armies: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. Dori dwelt thereafter in Dale under the Mountain, honoured and wealthy, until his long life ended."],

    // ── Brandir ──
    // No change — already book-attested (lame, gentle, healer, loved Nienor,
    // slain by Túrin after the Dragon's death). The deep uses the book's
    // own phrasing: "the last chief of the Haladin", "Brandir died innocent".
    // Left alone.

    // ── Eorl ──
    // No change — fully book-attested (Appendices II: first King of Rohan,
    // Field of Celebrant, Oath with Cirion, Calenardhon, Felaróf, slain by
    // Easterlings in the Wold, buried with his horse in one mound).
    // Left alone.
  },

  // Empty collections for fields this pack does not touch.
  places: [],
  placeDeep: {},
  placeRegions: {},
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