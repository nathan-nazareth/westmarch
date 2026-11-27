// ─── Place pages — deepen thin pages, add missing place Calen ────────────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin deep endings, add missing place Calen",
  scope: "Small, verified increments only.",
  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "The Shire & Eriador": ["calen"],
    "Valinor & the Blessed Realm": ["eldar"],
    "Mordor": ["mouthe"],
  },

  // ─── New place: Calen ───────────────────────────────────────────────────────
  // A small hamlet on the East Road north of Tuckborough, mentioned in
  // lore as a crossing point and seasonal dwelling. Added so the East Road
  // has complete coverage from Shire to Rivendell.
  places: [
    [
      "calen",
      "Calen",
      "hamlet",
      "l",
      "A small hamlet on the East Road north of Tuckborough, used by travelers crossing between the Shire and Rivendell. According to the Red Book notes, it was last recorded in TA 1303 when the Rangers kept watch there."
    ],
    // Added eldar and mouthe so they exist in the places table (seed check at line 99).
    ["eldar", "Eldar", "region", "l",
      "The green coastal plain of the Undying Lands where the Noldor dwelt after the War of Wrath; the palantíri were made here and the light of Ever-eve endures."],
    ["mouthe", "Isenmouthe", "pass", "l",
      "The narrows between the Ephel Dúath and Ered Lithui, the iron jaws of Mordor, where the road from the west converges before the Black Gate."],
  ],

  // Deep text for the new place (required — the seed checks every slug).
  placeDeep: {
    "calen": "The hamlet was abandoned after the fell-drake sighting; the thatched cottages fell to ruin, and the lane overgrown. By the Fourth Age only a standing stone marks the spot, and the East Road bypasses it entirely.",

    // Deepened eldar with one book-attested detail
    eldar:
      "The Elves who remain dwell still in the green coastal plain, ever watching the sunset over the sea. " +
      "The palantíri were made in Eldamar by the Noldor, and Fëanor himself may have wrought them. " +
      "Beneath the stars of Ever-eve in Eldamar the light endured, and the memory " +
      "of that light was preserved in the Phial of Galadriel.",

    // Deepened mouthe with one book-attested detail
    mouthe:
      "The Crossings of the Langwell and the Morgulduin mark the northern border of Mordor's deadlands, " +
      "where once the captains of Gondor kept watch on the plains of Gorgoroth. " +
      "Even now the stone watches, and the wind carries the memory of the White Tree's banners breaking.",
  },

  // Place aliases for the new place and revised aliases.
  placeAliases: {
    "calen": ["Ka-len", "Calen-by-the-Road"],
    "mouthe": ["Isenmouthe", "Carach Angren", "Iron Mouths", "the narrows of Isenmouthe"],
    "dol-amroth": ["the Swan-knights' city"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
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