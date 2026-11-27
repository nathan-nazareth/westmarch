// ─── Place pages: deepen thin endings, add Hoarwell ─────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-6",
  title: "Place pages — deepen Amon Hen & Amon Rûdh endings; add Hoarwell (Mitheithel)",
  scope: "Deepen Amon Hen and Amon Rûdh spoiler-gated endings with book-attested details; add Hoarwell (Mitheithel) river with region, deep ending, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // amon-hen: add book-attested detail — the high seat was made in the days
    // of the great kings; Frodo sat on the Seat of Seeing and saw visions
    // (FoTR, "The Breaking of the Fellowship", "The Seat of Seeing")
    "amon-hen":
      "The Seat of Seeing on the hill has stood unused since Boromir's fall; the hills are quiet now, save for the trees closing over the battlegrounds. " +
      "In the days of the great kings a high seat stood here on a wide flat circle paved with mighty flags, surrounded by a crumbling battlement. " +
      "Frodo climbed the stair and sat upon the ancient chair, and the world seemed to shrink: he saw wide uncharted lands, the Great River like a ribbon, " +
      "the Misty Mountains small and hard as broken teeth, Orthanc a black spike, and the falls of Rauros plunging into a foaming pit.",

    // amon-rudh: add book-attested detail — the hill was crowned with seregon
    // (blood-red flower); the House of Ransom (Bar-en-Danwedh) was the hidden
    // halls of the Petty-Dwarves; Mîm betrayed Túrin to Orcs
    // (Silmarillion, "Túrin Turambar", "Of the Ruin of Doriath")
    "amon-rudh":
      "Mîm's house of ransom on the bald hill was betrayed, burned and emptied by orcs in Túrin's last year there. The petty-dwarves' last home drowned with Beleriand. " +
      "The hill's crown was mantled with seregon, a blood-red flower that bloomed on the stone. Within, the hidden halls of Bar-en-Danwedh — the House of Ransom — " +
      "had been delved by Petty-Dwarves long before the Noldor returned. Mîm led Túrin's outlaws there, but later betrayed them to Orcs, guiding the enemy by secret paths. " +
      "Many were slain on the hill-top, their blood mingling with the seregon; Túrin was captured, and Beleg was slain by his own hand in the rescue attempt.",

    // hoarwell: book-attested detail — the river flows from the Ettenmoors,
    // joined by the Glanduin above Tharbad; the Last Bridge is the only crossing
    // (FoTR, "A Knife in the Dark"; ROTK Appendix B)
    "hoarwell":
      "The river still flows from the Ettenmoors past the Last Bridge, where the Great East Road crosses, and down through Eriador. The Glanduin joins it above Tharbad, and together they become the Greyflood. No tale tells the river's end; it runs on into the Sea, its ancient name Mitheithel remembered only by the Elves.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Add hoarwell to "The Shire & Eriador"
  placeRegions: {
    "The Shire & Eriador": ["hoarwell"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    hoarwell: ["Hoarwell", "Mitheithel", "River Hoarwell", "River Mitheithel"],
  },

  // ─── New place: Hoarwell (Mitheithel) ─────────────────────────────────────
  places: [
    [
      "hoarwell",
      "Hoarwell (Mitheithel)",
      "river",
      "l",
      "The river flowing down from the Ettenmoors through Eriador, called Mitheithel by the Elves and Hoarwell by Men. It joins the Loudwater (Bruinen) in the south to form the Greyflood (Gwathló). The Great East Road crosses it at the Last Bridge (Bridge of Mitheithel), the only crossing for many miles.",
    ],
  ],
};