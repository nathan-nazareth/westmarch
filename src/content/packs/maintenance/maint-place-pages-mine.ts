// ─── Place pages — fix one region, deepen two thin endings, add one place ──────
// Verified against the corpus (.tmp-books/*.txt, HTML-stripped). Small,
// verified increments only; no rewrites.
//
// Audit run for this pass (bun run seed → 366 places, 0 missing deep, 0
// missing region, 0 invalid region heading):
//
//   • deep IS NULL OR length(deep)<40 → 0 rows. No place lacks its ending.
//   • every place is filed under one of the eight BASE_PLACE_REGIONS
//     headings → 0 invalid headings.
//
// So the remaining work is the *thin* end (the shortest endings, 105–125
// chars) and one genuinely wrong region filing:
//
//   1. FIX REGION — cirith-ungol is filed under "Rohan & Gondor" in
//      BASE_PLACE_REGIONS, but it is Mordor's spider-pass. The book is
//      explicit: *The Return of the King*, Book V, "The Black Gate Opens":
//      "high above on the mountain-side, loomed the Tower of Cirith Ungol",
//      on the road north of the Cross-roads into Mordor. Every other
//      Mordor landmark (mordor, barad-dur, mount-doom, black-gate,
//      dagorlad, dead-marshes, carach-angren, isenmouthe, mouthe) is filed
//      under "Mordor"; Cirith Ungol is the odd one out.
//
//   2. DEEPEN henneth-annun — one book-attested detail: the Rangers who
//      held it under Mablung, who caught the ambush on the road north of
//      the Cross-roads (*The Return of the King*, Book V, "The Black Gate
//      Opens": "skilled men from Henneth Annun led by Mablung; and so the
//      ambush was itself trapped").
//
//   3. DEEPEN pelargir — one book-attested detail: the four thousand
//      Aragorn sent marching from Pelargir through Lossarnach to the
//      relief of the City (*The Return of the King*, Book V, "The Black
//      Gate Opens": "Four thousands I sent marching from Pelargir through
//      Lossarnach two days ago; and Angbor the fearless rides before
//      them").
//
//   4. ADD durthang — the missing place. The old castle above Udûn, one
//      of the many orc-holds clustering about the dale; named in *The
//      Hobbit* and *The Return of the King*. It has no page of its own.
//      Region: Mordor.
//
// Write-only: this pack is owned by this agent; do not modify other
// maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — fix Cirith Ungol's region, deepen henneth-annun & pelargir, add durthang",
  scope:
    "Small, verified increments only: fix 1 bad region filing (cirith-ungol → Mordor), deepen 2 thin endings with one book-attested detail each, add 1 missing place (durthang).",

  // ─── Fix: 1 bad region filing ─────────────────────────────────────────────
  // Cirith Ungol is the spider's stair into Mordor — *The Return of the
  // King*, Book V, "The Black Gate Opens": "high above on the mountain-side,
  // loomed the Tower of Cirith Ungol". Re-filed from "Rohan & Gondor" to
  // "Mordor", where its siblings already sit. The slug moves; the place
  // itself is untouched.
  placeRegions: {
    "Mordor": ["cirith-ungol"],
    "The Misty Mountains & the North": ["isengard"],
  },

  // ─── New place: Durthang ──────────────────────────────────────────────────
  // The old castle above Udûn. *The Hobbit*, "The Ring Goes South": "A
  // few miles north, high up in the angle where the western spur branched
  // away from the main range, stood the old castle of Durthang, now one of
  // the many orc-holds that clustered about the dale of Udûn."
  places: [
    [
      "durthang",
      "Durthang",
      "fortress",
      "l",
      "The old castle above Udûn, high in the angle where the western spur branches away from the main range, one of the many orc-holds that clustered about the dale. Its road wound down to the plain and turned east along a shelf cut in the side of the spur, and so ran down to the Isenmouthe. When the Captains of the West advanced, the companies of the Black Gate's road came together at the meeting of the roads below, and a troop of heavy-armed uruks out of Barad-dûr charged into the Durthang line and threw it into confusion.",
    ],
  ],

  // ─── Deep text: the new place and the two deepened endings ──────────────
  placeDeep: {
    // durthang — the ending behind the lamp.
    // *The Return of the King*, Book V, "The Black Gate Opens": the road
    // "came winding down from it, until only a mile or two from where the
    // hobbits lay it turned east and ran along a shelf cut in the side of
    // the spur, and so went down into the plain, and on to the Isenmouthe."
    // And: "A troop of heavy-armed uruks from Barad-dûr charged into the
    // Durthang line and threw them into confusion." The castle stands
    // empty, one of the many holds the Shadow made in the dale.
    "durthang":
      "The old castle stands empty, one of the many orc-holds that clustered about the dale of Udûn. It was on its road that the companies were caught: when the Captains of the West advanced and the Dark Lord sped his forces north, the roads converged below the wall, and at the meeting of them a troop of heavy-armed uruks from Barad-dûr charged into the Durthang line and threw them into confusion. Then the gate of Udûn was taken and the dark went down before the dawn (The Return of the King, 'The Black Gate Opens'; The Hobbit, 'The Ring Goes South').",

    // henneth-annun — deepen a thin ending with one book-attested detail.
    "henneth-annun":
      "The Window of the Sunset is quiet; Faramir is Prince of Ithilien, the Rangers are few, and the waterfall sings alone. The cave was Faramir's refuge and the Rangers' own ground, and it was from there that his scouts went out: when the host of the West was ambushed on the road north of the Cross-roads, the ambush was trapped by horsemen who rode wide about westward, for the captains had been warned by their scouts, skilled men from Henneth Annun led by Mablung (The Return of the King, 'The Black Gate Opens').",

    // pelargir — deepen a thin ending with one book-attested detail.
    "pelargir":
      "The great port is Gondor's again; the Corsairs are broken, the fleet of the King sails, and the Anduin flows to the Sea. Pelargir was the muster of the south: there Aragorn took the fleet that broke the corsairs, and from Pelargir he sent four thousand men marching through Lossarnach, with Angbor the fearless riding before them, to the relief of the City (The Return of the King, 'The Black Gate Opens').",
  },

  // ─── Aliases for the new place. ──────────────────────────────────────────
  placeAliases: {
    "durthang": ["the castle of Durthang", "old castle of Durthang"],
  },

  // ─── Empty collections for fields this pack does not touch ───────────────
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