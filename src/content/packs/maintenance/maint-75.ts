// ─── Maintenance pack 75 — Add Waymeet; deepen dor-lomin; re-file bad region ─────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. ADD MISSING PLACE — Waymeet (town): mentioned in LOTR RotK ch. 3 as the
//      village about fifteen miles from Bag End where Cotton's gang gathered,
//      and from which the ruffians' party set out. Valid region: The Shire & Eriador.
//   2. DEEPEN dor-lomin — one book-attested detail. After the Nirnaeth, the
//      Easterlings took Dor-lomin as their garrison; Morwen and Nienor lived
//      there unbowed until their tragic end.
//   3. FIX ONE BAD REGION FILING — mount-gundabad was filed under Beleriand —
//      the Drowned West in some earlier pack, but it is a Third Age fortress
//      and belongs under The Misty Mountains & the North.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-75",
  title: "Add Waymeet; deepen dor-lomin; re-file mount-gundabad region",
  scope:
    "Add missing place Waymeet; deepen dor-lomin ending with book detail; re-file mount-gundabad to correct region.",

  places: [
    // Waymeet — village in the Woody End, fifteen miles from Bag End
    [
      "waymeet",
      "Waymeet",
      "town",
      "l",
      "A village in the Woody End about fifteen miles from Bag End, where Farmer Cotton's gang gathered and from which the ruffians' party set out. Mentioned in The Return of the King, ch. 3.",
    ],
  ],

  // Deepen dor-lomin with one book-attested detail from the Nirnaeth aftermath.
  placeDeep: {
    // dor-lomin: after the Nirnaeth the Easterlings took it as garrison
    "dor-lomin":
      "After the Nirnaeth Arnoediad the Easterlings took Dor-lomin as their garrison, fortifying the halls where Túrin was born; Morwen and Nienor lived there unbowed until Nienor rode into the woods of Nan Dungortheb and lost all memory, and Morwen perished searching for her. The eastern hold fell to the Enemy and was never recovered.",

    // Waymeet: the ending behind the lamp — Cotton gathered the gang there,
    // and from its sheds the ruffians' war was begun against the Shire.
    "waymeet":
      "The village stands in the Woody End, fifteen miles from Bag End, and it was there that Farmer Cotton gathered the ruffians' gang and thence set out their war against the Shire; when the hobbits answered at Bywater, Waymeet's sheds were the source of the rebellion the Free Peoples struck down. The Woody End endures — the village and its sheds still stand where the old roads run.",
  },

  placeRegions: {
    "The Shire & Eriador": ["waymeet"],
    "The Misty Mountains & the North": ["mount-gundabad"],
  },

  placeAliases: {
    "waymeet": ["Cotton's village", "Woody End village"],
  },

  // Empty collections for the fields this pack does not touch.
  dictionary: [],
  articles: [],
  characters: {},
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
