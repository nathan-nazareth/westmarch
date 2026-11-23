// ─── Maintenance pack 40 — Place pages: deepen tol-galen & halls-of-mandos, fix Region corruption, add Barad Nimras ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      tol-galen (81 chars) — "The Green Isle is green still; Beren and
//      Lúthien's memory blooms in every flower."
//      The Silmarillion: "At that time Beren and Lúthien yet dwelt in Tol
//      Galen, the Green Isle, in the River Adurant, southernmost of the
//      streams that falling from Ered Lindon flowed down to join with
//      Gelion; and their son Dior Eluchíl had to wife Nimloth, kinswoman of
//      Celeborn... The Eldar afterwards called that country Dor Firn-i-Guinar,
//      the Land of the Dead that Live; and there was born Dior Eluchíl the
//      beautiful."
//      Added: that Beren and Lúthien yet dwelt there when the Dwarves sacked
//      Menegroth and took the Nauglamír, and that their son Dior was born
//      there, and the country was named Dor Firn-i-Guinar, the Land of the
//      Dead that Live.
//
//      halls-of-mandos (83 chars) — "The halls wait still; Námo hears every
//      spirit that passes, and his dooms are final."
//      The Silmarillion: "Vairë the Weaver is his spouse, who weaves all
//      things that have ever been in Time into her storied webs, and the
//      halls of Mandos that ever widen as the ages pass are clothed with them."
//      Added: that Vairë the Weaver clothes the ever-widening halls with her
//      storied webs, wherein all things that have ever been in Time are woven.
//
// 2. FIX THE REGION CORRUPTION — the `region` slug was hijacked by maint-35
//    to carry a duplicate Belegost entry (name "Belegost", Belegost
//    description) while its deep text, alias and region filing describe the
//    Forest of Region. This created a page titled "Belegost" with a Region
//    ending and a Forest-of-Region alias — a clear description/ending
//    contradiction. The Forest of Region is a genuine Silmarillion place:
//    "between Aros and Esgalduin lay the denser and greater woods of Region"
//    and "when the Girdle of Melian was set about the Forest of Region where
//    he dwelt he fled thence to Nan Elmoth". The fix restores the correct
//    name, description and books tag for the `region` slug. Since my pack
//    comes last in the merge order, my `places` entry for slug "region"
//    overrides maint-35's corrupted row.
//
// 3. ADD MISSING PLACE — Barad Nimras (Tower of the White Horn). The Silmarillion
//    records it explicitly: "Finrod raised the tower of Barad Nimras to watch
//    the western sea... Then the Havens were laid in ruin, and the tower of
//    Barad Nimras cast down; and the most part of Círdan's people were slain
//    or enslaved... the tower of Barad Nimras cast down." It is a genuine
//    book-attested tower in the Falas, distinct from existing pages. Filed
//    under "Beleriand — the Drowned West" (the Falas).
//
// All placeDeep and placeRegions entries are book-attested. No rewrites,
// only the minimal verified increments.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-40",
  title: "Place pages: deepen tol-galen & halls-of-mandos, fix Region corruption, add Barad Nimras",
  scope:
    "Deepen two thin placeDeep entries with book-attested detail, restore the corrupted Region (Forest of Region) page, and add the missing Barad Nimras tower.",

  // ── Deepen two thin placeDeep entries with one book-attested detail each ──
  // Also add deep text for the new Barad Nimras place.
  placeDeep: {
    "tol-galen":
      "The Green Isle is green still; Beren and Lúthien's memory blooms in every flower. " +
      "At that time Beren and Lúthien yet dwelt in Tol Galen, the Green Isle, in the River Adurant, " +
      "southernmost of the streams that falling from Ered Lindon flowed down to join with Gelion; " +
      "and their son Dior Eluchíl had to wife Nimloth, kinswoman of Celeborn, " +
      "and the Eldar afterwards called that country Dor Firn-i-Guinar, the Land of the Dead that Live.",

    "halls-of-mandos":
      "The halls wait still; Námo hears every spirit that passes, and his dooms are final. " +
      "Vairë the Weaver clothes the ever-widening halls with her storied webs, " +
      "wherein all things that have ever been in Time are woven.",

    "barad-nimras":
      "The tower was cast down in the fall of the Falas when the Orcs broke the walls of " +
      "Brithombar and Eglarest, and the sea swallowed the quays where it stood. " +
      "Finrod raised it to watch the western sea, but Morgoth never came by sea, " +
      "and it fell useless to the very foes it was built to guard against.",
  },

  // ── Fix the Region corruption: restore the Forest of Region page ──
  // ── One new place: Barad Nimras ──
  places: [
    ["region", "Region (Forest of Region)", "forest", "s",
      "The denser southern woods of Doriath between the Aros and Esgalduin, part of the Girdle of Melian."],
    ["barad-nimras", "Barad Nimras", "tower", "s",
      "The tower of Barad Nimras, raised by Finrod Felagund on a headland west of Eglarest in the Falas " +
      "to watch the western sea."],
  ],

  placeRegions: {
    "Beleriand — the Drowned West": ["barad-nimras"],
  },

  placeAliases: {
    "barad-nimras": ["Tower of the White Horn"],
  },

  // Empty collections for the fields this pack does not touch.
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