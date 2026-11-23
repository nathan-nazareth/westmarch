// ─── Maintenance pack 39 — Character pages: tighten Nori, Elrohir, Grór ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. NORI — desc and deep were identical (spoiler-split failure); vague trailing
//    sentence "The books never quite explain what he did ...".
//    Corpus (FotR / LOTR Appendices): Of the ten companions who survived the
//    Battle of Five Armies, seven remained with Dáin under the Mountain in
//    TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur.
//    Footnote in Unfinished Tales: Nori and Dori were of the House of Durin,
//    more remote kinsmen of Thorin.
//    Improvement: safe summary with book-attested detail; deep holds the fate.
//
// 2. ELROHIR — desc "The other twin" too thin; "never forgave" paraphrased.
//    Corpus: Celebrían was waylaid in the Redhorn Pass, rescued by Elladan
//    and Elrohir, but suffered torment and a poisoned wound; "they forgot
//    never their mother's torment in the dens of the orcs" (FoT).
//    Deep lacked concrete War of the Ring deeds.
//    Corpus: Rode with Halbarad's 30 to the muster of Rohan; gave Aragorn
//    the silver horn at the Stone of Erech; spoke at the war council:
//    "From the North we came with this purpose, and from Elrond our father
//    we brought this very counsel. We will not turn back"; rode at Pelennor
//    and Black Gate with stars on their brow; rode first with silver banner
//    at the coronation. Ultimate fate (West or remaining) not told in books.
//    Improvement: sharpen desc with FoT wording; deep with concrete War deeds.
//
// 3. GRÓR — desc "founder of the Dwarf-kingdom of the Iron Hills" over-claims;
//    Corpus: "Grór, Dáin's son, went away with many followers to the Iron
//    Hills" (Unfinished Tales / HoME). "Thrór returns to Erebor. Grór his
//    brother goes to the Iron Hills" (chronology). His son Náin led the
//    Iron Hills host that turned the day at Azanulbizar; his grandson Dáin
//    Ironfoot came from the Iron Hills to the Battle of Five Armies and
//    became King under the Mountain. Deep "answered every war" is a vague
//    generalization.
//    Improvement: tighten desc; deep with book-attested concrete ending.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-39",
  title: "Character pages: tighten Nori, Elrohir, Grór",
  scope:
    "Fix Nori's duplicated desc/deep with book-attested fate; sharpen Elrohir's desc and deep with concrete War of the Ring deeds from the books; tighten Grór's over-claim and add book-attested ending from the Appendices.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Nori ────────────────────────────────────────────────────────────────
    "nori": [
      "h,l",
      "One of Thorin Oakenshield's company, of the House of Durin and a more remote kinsman of Thorin. He survived the Battle of Five Armies and was still with King Dáin under the Mountain in the year of the War.",
      "Of the ten companions who survived the Battle of Five Armies, seven remained with Dáin under the Mountain in TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. The books do not record Nori's death."
    ],

    // ── Elrohir ─────────────────────────────────────────────────────────────
    "elrohir": [
      "l",
      "The younger of Elrond's twin sons. He and Elladan rescued their mother Celebrían from orcs in the Redhorn Pass, but she had suffered torment and a poisoned wound; they forgot never her torment in the dens of the orcs.",
      "In the War of the Ring he rode with Halbarad's thirty to the muster of Rohan; at the Stone of Erech he gave Aragorn the silver horn; at the war council he spoke: 'From the North we came with this purpose, and from Elrond our father we brought this very counsel. We will not turn back.' He rode at the Pelennor and the Black Gate with stars on their brow, and at the coronation rode first with a banner of silver. Whether he passed West or remained in Middle-earth is not told in the books."
    ],

    // ── Grór ────────────────────────────────────────────────────────────────
    "gror": [
      "l",
      "Dáin I's son and Thrór's brother, who led many of Durin's folk east to the Iron Hills; grandfather of Dáin Ironfoot.",
      "His son Náin led the Iron Hills host that turned the day at Azanulbizar, driving the Orcs to the very threshold of Moria. His grandson Dáin Ironfoot came from the Iron Hills to the Battle of Five Armies and became King under the Mountain."
    ],
  },

  // Empty collections for the fields this pack does not touch.
  places: [],
  placeDeep: {},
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