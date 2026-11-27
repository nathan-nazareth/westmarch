// ─── Place pages — deepen fanuidhol, add narog river, fix region ─────────────────────
// Verified against the corpus and existing entries. Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-improvements",
  title: "Place pages — deepen fanuidhol, add narog river, fix region filing",
  scope: "Small, verified increments only.",

  // ─── New place: Narog, the river of Nargothrond ───────────────────────────────
  places: [
    [
      "narog",
      "Narog",
      "river",
      "l",
      "A river that flows through the mountains east of Beleriand, watering the hidden city of Nargothrond where Finrod dwelt. The hobbits' crossing of the river on their way to Rivendell is one of the last memories of their long road."
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    fanuidhol:
      "Fanuidhol (Cloudyhead, Bundushathûr) stands beside the Redhorn peak of the Mountains of Moria; the Dwarves' name is memory, and the snow never leaves its peak. " +
      "It is the middle of the three white peaks above Celebdil and Caradhras that the travellers saw in The Fellowship of the Ring, and its girth and dark stone mark it distinct from its sisters.",

    orthanc:
      "Orthanc, the tower of Saruman at Isengard, stands unbroken in the ring of walls at the south end of the Misty Mountains; the Palantír recovered from its peak shows the distant lands, and the Ents' siege left it garden-grown, the crebain gone, and the creaking of its stone no longer echoing with the drum-beats of orc-fire.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  placeRegions: {
    "Beleriand — the Drowned West": ["narog"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    narog: ["River Narog", "Narog River"],
    // Fix eryn-vorn alias: remove self-linking "Eryn Vorn" (from maint-105.ts) which would cause page to link to itself
    "eryn-vorn": ["The Woods of the Coast"],
  },
};