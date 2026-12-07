// ─── Place pages — fix region, deepen thin pages, add missing Tol Morwen ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-fix",
  title: "Place pages — fix cuivienen/helcar region to Harad, deepen eregion & nurn, add tol-morwen",
  scope: "Fix 1 invalid region filing, deepen 2 thin pages with book-attested details, add 1 missing place.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: cuivienen and helcar were filed under "The Far East" which is not
  // a valid BASE_PLACE_REGIONS key. They lie in the far east of Middle-earth,
  // north of Rhûn beneath the Orocarni — file under "Harad, Khand & Rhûn".
  // Add: tol-morwen under "Beleriand — the Drowned West" (it stands in the
  // sea where Beleriand drowned).
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Beleriand — the Drowned West": ["tol-morwen"],
  },

  // ─── New place ──────────────────────────────────────────────────────────────
  places: [
    [
      "tol-morwen",
      "Tol Morwen",
      "island",
      "s",
      "The island in the western sea where the Stone of the Hapless stands, marking the grave of Morwen Eledhwen above Cabed Naeramarth. It was never defiled by Morgoth nor ever thrown down, though the sea drowned all the land of Beleriand (*The Silmarillion*, \"Of Húrin and Huor\")."
    ],
  ],

  // ─── Deep text for new and revised places ───────────────────────────────────
  placeDeep: {
    // Fix region filing for cuivienen and helcar — deep text unchanged,
    // but the region mapping above moves them to a valid BASE_PLACE_REGIONS key.

    // Deepen eregion with one book-attested detail: the Gwaith-i-Mírdain,
    // their friendship with Moria, and the forging of the Rings of Power.
    // *The Fellowship of the Ring*, "The Council of Elrond"; *The Silmarillion*,
    // "Of the Rings of Power and the Third Age": "Eregion was nigh to the great
    // mansions of the Dwarves that were named Khazad-dûm... the Gwaith-i-Mírdain,
    // the Elven-smiths, were the greatest of craftsmen... Celebrimbor was their lord."
    eregion:
      "The realm is ruins; the Gwaith-i-Mírdain are gone, the forges cold, and only the stones of Ost-in-Edhil remain. " +
      "In the Second Age the Elven-smiths of Eregion, the Gwaith-i-Mírdain, befriended the Dwarves of Khazad-dûm and together they made the Doors of Durin; " +
      "Celebrimbor was their lord, and there the Rings of Power were forged until Sauron came in fair guise as Annatar (*The Fellowship of the Ring*, \"The Council of Elrond\"; *The Silmarillion*, \"Of the Rings of Power and the Third Age\").",

    // Deepen nurn with one book-attested detail: the freed slaves given the
    // lands about Lake Núrnen. *The Return of the King*, "The Field of Cormallen":
    // "the slaves of Mordor he released and gave to them all the lands about Lake Núrnen to be their own"
    nurn:
      "The slaves are free; the Sea of Núrnen is theirs, the fields feed their own folk, and Sauron's yoke is broken forever. " +
      "After the Downfall, Aragorn released the slaves of Mordor and gave them all the lands about Lake Núrnen to be their own (*The Return of the King*, \"The Field of Cormallen\").",

    // New place: tol-morwen deep ending with book-attested detail.
    "tol-morwen":
      "The Stone of the Hapless stands alone in the water beyond the new coasts; it was never defiled by Morgoth, nor ever thrown down, though the sea drowned all the land. " +
      "Here lies Morwen Eledhwen, and here Húrin buried her above Cabed Naeramarth; a seer of Brethil sang that the stone would endure though Beleriand drowned (*The Silmarillion*, \"Of Húrin and Huor\").",
  },

  // ─── Place aliases for the new place ────────────────────────────────────────
  placeAliases: {
    "tol-morwen": ["the Stone of the Hapless", "Morwen's Isle", "Morwen Eledhwen's grave"],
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