// ─── Haldir & Círdan corpus-verification improvements ─────────────────────────
// Verified against .tmp-books/*.txt (LOTR main text + appendices + Silmarillion).
// Changes: fix Haldir book-tag (Silmarillion Haldir is a Man of Brethil, not the Elf of Lórien);
//   correct Círdan guide_deep — he did not "awake at Cuiviénen" but was lord of the Falathrim,
//   Teleri who remained in Beleriand; tighten one vague sentence in Círdan guide_desc.
// Keep 3-element GuideRow format [books, safe_summary, deep].

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-153",
  title: "Haldir & Círdan corpus verification — tag fix & deep correction",
  scope:
    "Fix Haldir book-tag from l,s to l (Silmarillion Haldir is a different person). Correct Círdan guide_deep to match Silmarillion: he was lord of the Falathrim, not an Elf who awoke at Cuiviénen. Tighten Círdan guide_desc.",

  // ─── Characters ────────────────────────────────────────────────────────────
  characters: {
    "haldir": [
      "l",
      "The marchwarden who guides the Fellowship through Lothlórien's golden woods — one of the few Elves to speak plainly with mortals.",
      "He and his brothers kept the fences of Lórien, meeting strangers rarely and enemies once. No tale tells his fate; the wardens' part in the later war is not written, and it is enough that he guided the Ring-bearer through the golden wood and spoke for its hospitality to mortals."
    ],
    "cirdan": [
      "l,s",
      "The Shipwright, lord of the Grey Havens since the First Age. He gave Narya to Gandalf, saying its fire would be needed.",
      "Círdan was lord of the Falathrim, the Teleri who remained on the shores of Beleriand when the main host departed for Valinor. He built the havens of Brithombar and Eglarest, and later the Grey Havens at Mithlond. At the end of the First Age he dwelt on the Isle of Balar, and through the Second and Third Ages he kept the Havens and built the white ships that bore the Eldar West. He bore Narya through the long years and gave it to Gandalf at the landings, telling him: 'Take now this Ring; for thy labours and thy cares will be heavy, but in all it will support thee and defend thee from weariness.' After the Ring-bearers sailed he remained at the Havens still, to build and launch the last ship whenever the last of his people are ready."
    ],
  },

  // ─── Places, canonDuels, loreChecks unchanged ────────────────────────────
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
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
