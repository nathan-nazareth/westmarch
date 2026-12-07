// ─── Guide fixes: haldir, cirdan, bert, william-huggins ─────────────────────
// Verified against .tmp-books/*.txt (Hobbit, LotR, Silmarillion, appendices).
// Haldir: Silmarillion mention is Haldir of Brethil (a Man), not the Elf of Lórien → tag l only.
// Círdan: guide_deep said he "awoke at Cuiviénen" — wrong; he was lord of the Falathrim, Teleri who remained in Beleriand.
// Bert & William Huggins: Stone-trolls from The Hobbit; appear as statues in LotR → tag h,l.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-159",
  title: "Guide fixes: haldir tag, cirdan deep, troll book tags",
  scope:
    "Fix Haldir book-tag (l,s → l); correct Círdan guide_deep (remove Cuiviénen claim); fix Bert and William Huggins book tags to h,l.",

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
    "bert": [
      "h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years."
    ],
    "william-huggins": [
      "h,l",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."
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