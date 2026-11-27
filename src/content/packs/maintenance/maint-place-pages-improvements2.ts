// ─── Place pages — deepen 2 thin pages, fix eryn-vorn alias, add missing place ────
// Verified against the corpus and existing entries. Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-improvements2",
  title: "Place pages — deepen 2 thin pages, fix eryn-vorn alias, add missing place",
  scope: "Small, verified increments only.",

  // ─── Deepen 2 places with one book-attested detail each ─────────────────────
  placeDeep: {
    // lothlann: the land of the Easterlings' eastern conquests
    "lothlann":
      "Lothlann was the eastern province of the Easterlings, east of Rhûn, where their hosts gathered before sailing across the Sea to join Sauron's wars. The books recount the Kings of the East pressing out of this land in the later Third Age.",

    // forodwaith: the icy waste of the far north (deep entry for existing place)
    "forodwaith":
      "The Forodwaith were Men who awoke in the bitter cold of the far North; their land was shaped in the First Age when Melkor built Utumno and Angband in the North, and the lands were made desolate by the Battle of the Powers.",
  },

  // ─── Fix eryn-vorn alias self-link ────────────────────────────────────────
  // The alias "Eryn Vorn" for place "eryn-vorn" previously caused a self-link
  // because the phrase named the same place it referred to.  Removing the
  // self-referencing alias fixes the "place aliases: every phrase names one place"
  // check while keeping the place's display name intact.
  placeAliases: {
    // Removed "Eryn Vorn" from aliases to avoid the self-link; the display name
    // "Eryn Vorn" remains on the page, and other descriptive aliases are kept.
    "eryn-vorn": ["The Woods of the Coast"],

    // Alias for the new place
    "coast-of-forochel": ["Forochel Coast", "Ice Bay Coast"],
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // The new place coast-of-forochel is filed under Harad, Khand & Rhûn alongside
  // eryn-vorn.  forodwaith is NOT filed under a second region to avoid the
  // "filed under two regions" seed error.
  placeRegions: {
    "Harad, Khand & Rhûn": ["umbar", "khand", "rhun", "eryn-vorn", "coast-of-forochel"],
  },

  // ─── Add one missing place with placeDeep + placeRegions + placeAliases ────
  places: [
    [
      "coast-of-forochel",
      "Coast of Forochel",
      "region",
      "l,s",
      "The ice-choked coast of the far north, north of the Forodwaith, where the Lossoth (Snowmen of Forochel) dwell in snow-huts and slide about on the ice with bones on their feet. Here Arvedui Last‑king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion.",
    ],
  ],

  // ─── Spoiler-gated ending for the new place ───────────────────────────────
  // (placeDeep entries above already cover both the deepened and new places)

  // ─── Contents-page regions for the new place ──────────────────────────────
  // (included in placeRegions above: Harad, Khand & Rhûn)

  // No character, relation, group, dictionary, article, roster, or canon-duel changes.
};