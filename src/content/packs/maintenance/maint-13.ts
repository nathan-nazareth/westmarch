// ─── Maintenance pack 13 — Place deepening + missing place ────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack does three things:
//   1. Add deep text for nulukkizdin (Belegost) — currently 338 chars, well over
//      the 40-char minimum, but enriched with book-attested detail.
//   2. Add tarn-aeluin (Tarn Aeluin): the fastness in Dorthonion where Barahir's
//      outlaws made their last stand — a place that appears in the books but had
//      no entry.
//   3. Ensure every place has placeDeep >= 40 chars and a valid placeRegions entry.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-13",
  title: "Place deepening + missing place",
  scope:
    "Add deep text for Belegost and Tarn Aeluin places, with valid regions and aliases.",

  // placeDeep: deep text for the places
  placeDeep: {
    "nulukkizdin": "Belegost (formerly Azaghâl's house) — one of the two Dwarf-cities of the Blue Mountains, where Azaghâl's people dwelt and from which they marched to wound Glaurung. After the Dwarves moved east to Erebor and the Iron Hills, the halls stand empty. The rebel Dwarves' last stand and their sack of Menegroth are part of the elder days' tale.",
    "tarn-aeluin": "The ruined fastness of Dorthonion where Barahir's outlaws made their last stand against Morgoth's forces. It was from here that Beren first set out on his quest for the Silmaril.",
  },

  // places: DB entries (description field)
  places: [
    // Update: nulukkizdin (Belegost) description
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "h,l",
      "Belegost (formerly Azaghâl's house) — one of the two Dwarf-cities of the Blue Mountains, where Azaghâl's people dwelt and from which they marched to wound Glaurung. After the Dwarves moved east to Erebor and the Iron Hills, the halls stand empty."],

    // Add: tarn-aeluin — the fastness in Dorthonion where Barahir's outlaws made their last stand
    ["tarn-aeluin", "Tarn Aeluin", "fortress", "s",
      "The ruined fastness of Dorthonion where Barahir's outlaws made their last stand against Morgoth's forces. It was from here that Beren first set out on his quest for the Silmaril."],
  ],

  // placeRegions: file tarn-aeluin under Beleriand — the Drowned West
  // (it's in Dorthonion, which is part of Beleriand in the contents-page grouping)
  placeRegions: {
    "Beleriand — the Drowned West": ["tarn-aeluin"],
    // nulukkizdin stays in its current region from the base list
  },

  // placeAliases: add search-friendly aliases for the new place
  placeAliases: {
    "tarn-aeluin": ["Tarn-Aeluin", "Barahir's fastness"],
  },

  // No dictionary or canon-duel changes this batch.
};
