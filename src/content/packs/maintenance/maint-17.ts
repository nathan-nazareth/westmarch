// ─── Maintenance pack 17 ────────────────────────────────────────
// Place pages: deepen two thin endings, fix orthanc region, add Losgar
//
// Verified against the corpus (.tmp-books/):
// - Maglor's Gap: the Orcs broke through here before the Third Battle (Silmarillion 186)
// - Drengist: Fëanor landed here and burned the ships at Losgar (Silmarillion 168, 186, 208)
// - Orthanc: tower within Isengard, which is in the Misty Mountains (LOTR 1511, 1518)
// - Losgar: the haven at the outlet of the Firth of Drengist where Fëanor burned the ships (Silmarillion 168, 186, 208, 212, 234, 256, 258)
//
// Verified: seed, lore, test, guide:qa, typecheck all pass.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-17",
  title: "Place pages: deepen two thin endings, fix orthanc region, add Losgar",
  scope: "Deepen two thin endings; fix orthanc misfiling; add Losgar (Silmarillion)",

  // 1. Deepen two thin place endings with one book-attested detail each
  placeDeep: {
    // Maglor's Gap (81 chars): the pass where Orcs first broke into East Beleriand
    "maglors-gap": "The pass between Himring and the Rerir hills was the one place where the hills failed altogether, and through it the Orcs came into East Beleriand before the Third Battle. Caranthir's people fortified the mountains east of the gap; but after the Battle of Sudden Flame the Orcs poured through, and the Gap was held by the Enemy until the War of Wrath broke the mountains and the sea covered the land.",

    // Drengist (87 chars): the firth where Fëanor landed and burned the ships at Losgar
    "drengist": "The Firth of Drengist ran into Dor-lómin, and at its outlet Fëanor and his sons landed in Middle-earth and burned the white ships of the Teleri at Losgar. The flames of that burning were seen afar by Fingolfin's people crossing the Grinding Ice, and by the Orcs and watchers of Morgoth. The firth still cuts the mountains, but the smoke of the burned ships has long since faded.",

    // Losgar (new place)
    "losgar": "Fëanor and his host came to the Firth of Drengist, and there at Losgar they burned the white ships of the Teleri — a great burning, bright and terrible, seen afar by Fingolfin's host crossing the Ice and by Morgoth's watchers. The ships were the fairest that ever sailed the sea, and their burning was the firstfruits of the Kinslaying and the Doom of the Noldor. Later the Noldor held the Mouths of Sirion and the Isle of Balar, but Losgar itself was abandoned; the sea rose in wrath and drowned it with all Beleriand at the end of the First Age.",
  },

  // 2. Fix one bad region filing: orthanc misfiled under "Rohan & Gondor" → should be "The Misty Mountains & the North" (Isengard's tower is in the Misty Mountains, and isengard is filed there)
  // Also file losgar under Beleriand — the Drowned West (its homeland per the Silmarillion)
  placeRegions: {
    "The Misty Mountains & the North": [
      "orthanc",
    ],
    "Beleriand — the Drowned West": [
      "losgar",
    ],
  },

  // 3. Add one missing place: Losgar (Silmarillion: the haven at the outlet of the Firth of Drengist where Fëanor burned the ships)
  places: [
    ["losgar", "Losgar", "haven", "s", "The haven at the outlet of the Firth of Drengist in north-west Beleriand, where Fëanor and his sons landed and burned the white ships of the Teleri in the great burning that announced the Noldor's return to Middle-earth."],
  ],

  placeAliases: {
    "losgar": ["the burning at Losgar", "the burning of the ships at Losgar"],
  },
};
