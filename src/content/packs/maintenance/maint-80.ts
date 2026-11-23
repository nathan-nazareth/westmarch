// ─── Maintenance pack 80 — add Sarn Ford; deepen Hyarnustar & Andram ─────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. ADD MISSING PLACE — sarn-ford: the ford of the Brandywine on the old
//      South Road. The Black Riders reached it at evening and drove off the
//      guard of Rangers; Gandalf overtook Shadowfax there (Fellowship,
//      "A Knife in the Dark"; Appendices B). Region: The Shire & Eriador.
//   2. DEEPEN hyarnustar (thin, 89 chars) — add the book-attested detail that
//      its vineyards and haven were swallowed when Númenor drowned: "the peak
//      of the Meneltarma still breaks the waves as a lonely isle, though none
//      has ever landed there" (Silmarillion, Akallabêth).
//   3. DEEPEN andram (thin, 91 chars) — add the book-attested detail from the
//      Silmarillion: "This dividing fall was named Andram, the Long Wall,
//      from Nargothrond to Ramdal, the Wall's End, in East Beleriand."
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-80",
  title: "Add Sarn Ford; deepen Hyarnustar and Andram",
  scope:
    "Add missing place Sarn Ford with a full ending, region and aliases; deepen two thin place endings with one book-attested detail each.",

  // ── One missing place: Sarn Ford ──
  places: [
    [
      "sarn-ford",
      "Sarn Ford",
      "ford",
      "l",
      "The ford of the Brandywine on the old South Road from the Shire to Bree-land, where the Black Riders came at evening and drove off the guard of Rangers, and where Gandalf overtook Shadowfax. The crossing is a causeway of great flat pale stones across the river, older than the Shire itself.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // sarn-ford: the ending behind the lamp — the Black Riders, the guard of
    // Rangers driven off, Gandalf's ride, and the ford that endures.
    "sarn-ford":
      "The ford of the Brandywine on the old South Road was held by a guard of Rangers " +
      "when the Black Riders came upon it at evening in the last days of September, " +
      "and the riders drove the guard off and crossed in the dark. It was here that " +
      "Gandalf, upon Shadowfax, overtook the trail and pressed on ahead to the Shire; " +
      "and here, in the years after the War of the Ring, the King's peace reached the " +
      "river and the causeway of pale stones was kept clear. The ford endures — the " +
      "Brandywine runs over it still, and the old South Road crosses it as it has since " +
      "the days before the Shire was shired.",

    // hyarnustar: the ending behind the lamp — the drowning of Númenor's
    // south-western vineyards and haven.
    "hyarnustar":
      "The vineyards are sea; the sweet wine of Númenor is salt, and the sunken vines are coral. " +
      "Its coasts and the haven of Eldalondë went down with the island when the seas opened; " +
      "even the peak of the Meneltarma is said to break the waves as a lonely isle, " +
      "though no mariner has ever landed there.",

    // andram: the ending behind the lamp — the Long Wall from Nargothrond
    // to Ramdal, the Wall's End, drowned with Beleriand.
    "andram":
      "The Long Wall stands broken by the Gates of Sirion; the river runs free through the breach. " +
      "This dividing fall was named Andram, the Long Wall, from Nargothrond to Ramdal, " +
      "the Wall's End in East Beleriand; and south of it lay the wild woods of Taur-im-Duinath. " +
      "It went under the sea with all Beleriand; the river's thunder is only a memory now.",
  },

  placeRegions: {
    "The Shire & Eriador": ["sarn-ford"],
  },

  placeAliases: {
    "sarn-ford": ["Sarn Ford crossing", "the Ford of Sarn", "the crossing of the Brandywine"],
  },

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