// ─── Maintenance pack 66 — Book-tag corrections (characters & places) ──────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. BERÚTHIEL — tagged "s" but Berúthiel appears ONLY in LOTR Appendix A (Tarannon's cat-queen);
//    the Silmarillion does not name her. Fix: s → l.
// 2. AMDÍR — tagged "s" but Amdír (Malgalad) of Lórien appears ONLY in LOTR Appendix A
//    (Last Alliance) and Unfinished Tales; the Silmarillion corpus has 0 hits. Fix: s → l.
// 3. DURIN'S BANE — tagged "l,s" but the name "Durin's Bane" does not appear in the Silmarillion;
//    it appears in LOTR (Fellowship) and Appendices. Fix: l,s → l.
// 4. MIRRORMERE — tagged "s" but Mirrormere / Kheled-zâram appears in LOTR (Fellowship: "the
//    sacred lake beneath Celebdil") and not in the Silmarillion corpus. Fix: s → l.
// 5. THARBAD — tagged "s" but Tharbad appears in LOTR (Fellowship + Appendices) and not in the
//    Silmarillion corpus. Fix: s → l.
//
// Each change is tag-only; descriptions and deep text copied verbatim from current source.
//
// To register: import pack as m66 from "./maintenance/maint-66.js" in src/content/packs/index.ts
// and append m66 to the PACKS array.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-66",
  title: "Book-tag corrections: Berúthiel, Amdír, Durin's Bane, Mirrormere, Tharbad",
  scope:
    "Fix five clear book-tag over-claims of 's' where the corpus shows LOTR only. Tag-only changes; text copied verbatim.",

  characters: {
    "beruthiel": ["l",
      "Queen Berúthiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black Númenórean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Berúthiel, she was standing at the stern, watching Gondor diminish."],

    "amdir": ["l",
      "The king of Lórien before its golden age, who met his end with two-thirds of his army on the plain of Dagorlad fighting Sauron.",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground."],

    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],
  },

  places: [
    ["mirrormere", "Mirrormere (Kheled-zâram)", "lake", "l",
      "The sacred lake beneath Celebdil in Dimrill Dale, where Durin saw the crown of stars, and the Dwarves' holiest site."],
    ["tharbad", "Tharbad", "city", "l",
      "The ruined city on the Gwathló, once a great port of the Númenóreans, abandoned and marshy by the Third Age."],
  ],

  placeDeep: {
    "mirrormere": "The lake is sacred still; Durin's crown of stars reflects in the dark water, and the Dwarves bow their heads.",
    "tharbad": "The city is marsh and ruin; the bridge is gone, the quays are silt, and the Gwathló flows past unmourned.",
  },

  placeRegions: {},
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
