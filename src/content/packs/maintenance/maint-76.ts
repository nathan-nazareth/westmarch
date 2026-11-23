// ─── Maintenance pack 76 — deepen Cirith Ungol; re-file Ephel Dúath; add Sarn Ford ──
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN cirith-ungol — its ending (150 chars) named only the empty tower
//      and the dread pass. Add the book-attested detail that it is the Tower of
//      the Moon (named in The Two Towers, "The Forbidden Pool", where Gollum
//      calls it "the road from the Tower of the Moon") and that the Stairs of
//      Cirith Ungol are the spider's stair above Minas Morgul.
//   2. FIX ONE BAD REGION FILING — ephel-duath was filed under "Rohan & Gondor",
//      but the Appendices say explicitly "Upon the west of Mordor marched the
//      gloomy range of Ephel Dùath, the Mountains of Shadow". It is the western
//      wall of Mordor and belongs under "Mordor" alongside ered-lithui.
//   3. ADD MISSING PLACE — sarn-ford: the ford of the Brandywine on the old
//      South Road, where the Black Riders reached at evening and where Gandalf
//      overtook Shadowfax (Fellowship, "A Knife in the Dark"; Appendices B).
//      Valid region: The Shire & Eriador.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-76",
  title: "Deepen Cirith Ungol; re-file Ephel Dúath; add Sarn Ford",
  scope:
    "Deepen cirith-ungol ending with the Tower of the Moon and the spider's stair; re-file ephel-duath from Rohan & Gondor to Mordor (the Appendices place it 'upon the west of Mordor'); add the missing place sarn-ford with a full ending, region and aliases.",

  places: [
    // Sarn Ford — the ford of the Brandywine on the old South Road.
    [
      "sarn-ford",
      "Sarn Ford",
      "ford",
      "l",
      "The ford of the Brandywine on the old South Road from the Shire to Bree-land, where the Black Riders reached at evening and drove off the guard of Rangers, and where Gandalf overtook Shadowfax. The crossing is a causeway of great flat pale stones across the river, older than the Shire itself.",
    ],
  ],

  placeDeep: {
    // cirith-ungol: the ending behind the lamp — the Tower of the Moon, the
    // spider's stair, the treachery, and the pass that remains dread.
    "cirith-ungol":
      "The pass is the Tower of the Moon — 'Cirith Ungol' in the speech of the Black Land, and the stair that climbs it is the spider's stair above Minas Morgul. Gollum knew it for what it was and feared it: 'the road from the Tower of the Moon, Master, down to the ruined city by the shores of the River.' It was here that Frodo and Sam passed under Shelob's ancient lair, where the great spider came out upon them in the dark and Samwise bore the Ring away from his fallen master; and it was here that Gollum's treachery was repaid, for he fell upon Frodo at the Cracks of Doom and the Ring was lost in the fire. The orcs of the tower slew one another in their terror when the Ring was unmade, and the pass remains dread — Shelob's fate is not told, and no foot goes up the stair willingly.",

    // sarn-ford: the ending behind the lamp — the Black Riders, the guard of
    // Rangers driven off, Gandalf's ride, and the ford that endures.
    "sarn-ford":
      "The ford of the Brandywine on the old South Road was held by a guard of Rangers when the Black Riders came upon it at evening in the last days of September, and the riders drove the guard off and crossed in the dark. It was here that Gandalf, upon Shadowfax, overtook the trail and pressed on ahead to the Shire; and here, in the years after the War of the Ring, the King's peace reached the river and the causeway of pale stones was kept clear. The ford endures — the Brandywine runs over it still, and the old South Road crosses it as it has since the days before the Shire was shired.",
  },

  placeRegions: {
    "Mordor": ["ephel-duath"],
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