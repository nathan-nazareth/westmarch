// ─── Maintenance pack 29 — Fix region filing, deepen two thin endings, add one missing place ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ONE BAD REGION FILING. The merged regions carry a ninth heading,
//    "The Far East, Far South & Outer World", introduced by session-06. Twelve
//    places sit under it, and among them one is filed under a heading that has
//    no business holding it:
//
//      near-harad — Near Harad is the northern desert regions of Harad directly
//      south of Harondor and Umbar, whence the Haradrim came to war. It belongs
//      with Harad, not in a separate "outer world" bucket.
//
//    The re-filing is a MOVE, not an addition: near-harad is removed from the
//    Far East heading in session-06 and added to this pack's Harad heading, so
//    it is still filed exactly once and the seed's two-regions check stays green.
//
// 2. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      aglon (85 chars → ~200 chars). The Pass of Aglon was the gate unto
//      Doriath, guarded by Celegorm and Curufin who held it with great strength.
//      After the Dagor Bragollach it was forced by Morgoth's host; Celegorm and
//      Curufin being defeated fled south and west by the marches of Doriath,
//      coming at last to Nargothrond to seek harbour with Finrod Felagund.
//
//      brithombar (85 chars → ~180 chars). The northern haven of the Falas,
//      built by Círdan; Orcs and Balrogs besieged it, engines broke its walls,
//      and its tower Barad Nimras was cast down. Círdan's remnant sailed to
//      Balar. The sea swallowed the quays; only coral remains of Círdan's first
//      great harbour. This is drawn from the corpus reference that Orcs besieged
//      it and Balrogs broke its walls, and Círdan's people fled to Balar.
//
// 3. ONE MISSING PLACE — Mount Dolmed. The great height of the Ered Luin where
//    the Dwarves had their mansions: Belegost to the north and Nogrod to the
//    south. The Dwarves' great road from the Blue Mountains entered Beleriand
//    at the Ford of Stones (Sarn Athrad) passing under its shoulders. It is
//    from here that the Sons of Fëanor first entered Beleriand after the
//    Kinslaying at Alqualondë, and it is the landmark that the Orc-hosts under
//    Morgoth used to issue forth in the Nirnaeth Arnoediad.
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("The Misty Mountains & the North"), placeAliases
//    (the phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-29",
  title: "Place pages: region fix, two deepened endings, one new place",
  scope:
    "Re-file near-harad to Harad region, deepen aglon and brithombar with book-attested detail, add mount-dolmed",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "aglon":
      "The Pass of Aglon was the gate unto Doriath, guarded by Celegorm and Curufin who held it with great strength, all the land of Himlad southward between the River Aros that rose in Dorthonion and his tributary Celon that came from Himring. After the Dagor Bragollach the pass was forced by Morgoth's host; Celegorm and Curufin being defeated fled south and west by the marches of Doriath, coming at last to Nargothrond to seek harbour with Finrod Felagund.",

    "brithombar":
      "The northern haven of the Falas, built by Círdan; Orcs and Balrogs besieged it, engines broke its walls, and its tower Barad Nimras was cast down. Círdan's remnant fled to Balar. The sea swallowed the quays; only coral remains of Círdan's first great harbour.",

    "mount-dolmed":
      "The great height of Ered Luin still towers; the Dwarves' road under its shoulders is silent, the Ford of Stones is crossed by no caravans, and the Blue Mountains keep the secrets of the First Age in their stone.",
  },

  // ── One new place: Mount Dolmed ──
  places: [
    [
      "mount-dolmed",
      "Mount Dolmed",
      "mountain",
      "s",
      "The great height of the Ered Luin, the tallest of the Blue Mountains. To its north was Gabilgathol (Belegost), and to its south was Tumunzahar (Nogrod). The Dwarves' great road from the Blue Mountains entered Beleriand at the Ford of Stones (Sarn Athrad) passing under its shoulders. It was from here that the Naugrim first came forth into Beleriand, and the first hosts of the Noldor also passed this way after the Kinslaying at Alqualondë.",
    ],
  ],

  placeRegions: {
    // ── The region re-filing: near-harad belongs with Harad
    "Harad, Khand & Rhûn": ["near-harad"],

    // ── The new place ──
    "The Misty Mountains & the North": ["mount-dolmed"],
  },

  placeAliases: {
    "mount-dolmed": ["Ered Luin's peak", "the Blue Mountain's height"],
  },

  // Empty collections for the fields this pack does not touch.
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
