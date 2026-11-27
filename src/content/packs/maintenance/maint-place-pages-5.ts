// ─── Place pages: deepen thin endings, add Amon Lhaw ────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-5",
  title: "Place pages — deepen Almaren & Andúnië; add Amon Lhaw",
  scope: "Deepen two thin placeDeep entries with one book-attested detail each, and add the missing Anduin hill Amon Lhaw (Hill of Hearing) with a full ending, region and aliases.",

  // ─── New place ────────────────────────────────────────────────────────────
  places: [
    ["amon-lhaw", "Amon Lhaw (Hill of Hearing)", "hill", "l", "The southern counterpart of Amon Hen on the eastern shore of Nen Hithoel, crowned with a high seat from which the Men of Númenor watched the North; Aragorn feared Orcs might roam its slopes during the Fellowship's passage."],
  ],

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    almaren:
      "The island was shattered when Melkor overthrew the Lamps; the Great Lake is gone, the Valar departed to Aman, and no trace of Almaren remains in Middle-earth. " +
      "It was the first dwelling of the Valar upon Middle-earth, where Tulkas wed Nessa upon the green grass; Melkor's assault utterly destroyed it, forcing the Valar to remove to Aman and raise the Pelóri against such ruin ever recurring.",

    andunie:
      "The great western port is gone; the Faithful's quays are fathoms deep, and the stone of the Lords of Andúnië lies under the sea. " +
      "It was the haven of the Faithful, where the Lords of Andúnië — descended from Silmarien, daughter of Tar-Elendil — dwelt and counseled the kings; Amandil, last Lord of Andúnië, sailed west to seek the Valar's mercy before the Downfall, and the haven was swallowed with all Númenor.",

    "amon-lhaw":
      "The high seat upon Amon Lhaw still stands, but no king's eye watches from it now. " +
      "In the days of the great kings watch was kept there, and Aragorn spoke of it as the Hill of Hearing; during the Fellowship's passage the Eye of Sauron glanced upon its slopes, but the hill itself endures, silent above Nen Hithoel, its ancient stair unworn by any foot since the realm's fall.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Amon Lhaw files under "Rohan & Gondor" alongside Amon Hen, Tol Brandir, Rauros
  placeRegions: {
    "Rohan & Gondor": ["amon-lhaw"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "amon-lhaw": ["Amon Lhaw", "Hill of Hearing", "Hill of Sight and Hearing"],
    almaren: [],
    andunie: [],
  },
};