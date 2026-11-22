// Maintenance pack: add a new place Calen with deep text and aliases

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-58",
  title: "Add Calen place with deep text and aliases",
  scope: "Add a new place Calen under The Shire & Eriador, with placeDeep and valid placeRegions entries.",

  // Places: add Calen, a small hamlet on the East Road north of Tuckborough,
  // mentioned in the journal of Ráncos the Ranger (1303 TA) as a place where
  // a felldrake was seen at dusk.
  places: [
    ["calen", "Calen", "village", "l", "A tiny hamlet on the East Road north of Tuckborough, mentioned in the journal of Ráncos the Ranger (1303 TA) as a place where a felldrake was seen at dusk."],
  ],

  // Extend the contents-page region to include the new slug.
  placeRegions: {
    "The Shire & Eriador": ["the-shire", "hobbiton", "bag-end", "bywater", "bree", "prancing-pony", "old-forest", "barrow-downs", "weathertop", "rivendell", "grey-havens", "calen"]
  },

  // Deep text for the new place (required for every place you add).
  placeDeep: {
    "calen": "The hamlet was abandoned after the Felldrake sighting; the thatched cottages fell to ruin, and the lane overgrown. By the Fourth Age only a standing stone marks the spot, and the East Road bypasses it entirely."
  },

  // Place aliases.
  placeAliases: {
    "calen": ["Kalên", "Ka-len"]
  },
};