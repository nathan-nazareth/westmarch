// ─── Maintenance pack 72 — thin First-Age place endings & a missing mere ──
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. Add the missing place ramdal (the Wall's End): place row + placeDeep
//      + placeRegions + placeAliases, all book-attested. The southern end of
//      the Long Wall (Andram) that fell from Nargothrond across East
//      Beleriand, beyond which stood Amon Ereb.
//   2. Add the missing place taras (Mount Taras): place row + placeDeep +
//      placeRegions + placeAliases, all book-attested. The promontory of
//      Nevrast beneath whose slopes Turgon built Vinyamar beside the sea.
//   3. Add the missing place linaewen (the mere of Nevrast): place row +
//      placeDeep + placeRegions + placeAliases, all book-attested.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-72",
  title: "Add Ramdal, Taras and Linaewen",
  scope:
    "Three missing First-Age places added with book-attested place rows, endings, region filings and aliases.",

  places: [
    // Ramdal — the Wall's End, the southern terminus of the Long Wall
    // (Andram) that fell from Nargothrond across East Beleriand, attested
    // in the Silmarillion (Of the Noldor in Beleriand).
    ["ramdal", "Ramdal (the Wall's End)", "landmark", "s",
      "The southern end of the Long Wall that ran from Nargothrond to Ramdal, in East Beleriand; beyond it stood Amon Ereb, a single hill of great extent and gentle slopes."],

    // Taras — Mount Taras, the promontory of Nevrast, attested in the
    // Silmarillion (Of the Noldor in Beleriand).
    ["taras", "Mount Taras", "mountain", "s",
      "The promontory in the south-west of Nevrast, beneath whose slopes Turgon built Vinyamar beside the sea; to it Ulmo and Ossë had been wont to come in days of old."],

    // Linaewen — the great mere of Nevrast, named in the Silmarillion
    // (Of the Noldor in Beleriand) for the multitude of birds that dwelt
    // there.
    ["linaewen", "Linaewen", "lake", "s",
      "The great mere in the midst of Nevrast, with no certain shores, encircled by wide marshes; it was named Linaewen for the multitude of birds that dwelt there, of such as love tall reeds and shallow pools."],
  ],

  placeDeep: {
    // ramdal: the ending behind the lamp — the Wall's End, Amon Ereb,
    // Denethor's death and Maedhros's last stronghold, then the drowning.
    "ramdal": "The Wall's End — the southern terminus of the Long Wall that fell from Nargothrond to Ramdal, in East Beleriand. Beyond it stood Amon Ereb, a single hill of great extent and gentle slopes; there Denethor lord of the Nandor was slain leading his folk to the aid of Thingol against the first great Orc-raid, and there Maedhros dwelt after the great defeat, keeping a watch and some strength of war upon it with the Green-elves. Ramdal and Amon Ereb went under the sea with all the east; the Wall's End is drowned now.",

    // taras: the ending behind the lamp — Mount Taras, Vinyamar, the
    // mingling of Noldor and Sindar, the emptying of Nevrast.
    "taras": "Mount Taras stood upon a promontory in the south-west of Nevrast, and to it Ulmo and Ossë had been wont to come in days of old. Turgon dwelt long in the halls he named Vinyamar beneath it, beside the sea, and there the mingling of the Noldor and the Sindar came to pass soonest of all the lands of the North. When at last Turgon departed for Gondolin he left Vinyamar empty, and Nevrast was desolate and remained empty of living folk until the ruin of Beleriand; the promontory is a seabed now.",

    // linaewen: the ending behind the lamp — the mere of Nevrast, emptied
    // with the land.
    "linaewen": "The mere of Nevrast, named for the birds that loved its reeds and shallow pools. When Turgon left for Gondolin and his people followed, Nevrast was desolate and remained empty of living folk; the mere dried with the land, and the reeds that sheltered its birds are gone. Linaewen is seabed now, with all the Hither Shore.",
  },

  placeRegions: {
    "Beleriand — the Drowned West": ["ramdal", "taras", "linaewen"],
  },

  placeAliases: {
    "ramdal": ["the Wall's End"],
    "taras": ["the promontory of Nevrast"],
    "linaewen": ["the mere of Nevrast", "Lake of the Birds"],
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