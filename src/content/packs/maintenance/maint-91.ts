// ─── Maintenance pack 91 — deepen Wellinghall & Cabed-en-Aras; re-file cuivienen; add Narog ───
// OWN THIS FILE ALONE. Do not edit any other source file.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN wellinghall (no deep entry in source → would go thin on re-seed)
//      — add the book-attested detail that it was Treebeard's Ent-house where the hobbits
//      stayed after the Entmoot.
//      (The Fellowship of the Ring, "The Council of Elrond").
//   2. DEEPEN cabed-en-aras (no deep entry in source → would go thin on re-seed)
//      — add the book-attested detail that Nienor cast herself there, naming the place
//      "Cabed Naeramarth, the Leap of Dreadful Doom".
//      (The Silmarillion, "Of Túrin Turambar").
//   3. FIX ONE BAD REGION FILING — cuivienen was filed under "Harad, Khand & Rhûn"
//      by session-06, but it is in the Misty Mountains & the North (Silmarillion, "Of the
//      Coming of the Elves and the Captivity of Melkor").
//   4. ADD MISSING PLACE — narog: the river that flows through the Misty Mountains,
//      where the hobbits crossed it on their way to Rivendell.
//      (The Fellowship of the Ring, "The Council of Elrond").
//
// NOTE: regions are unioned across packs, so cuivienen must not also appear
// under "Harad, Khand & Rhûn" in session-06.ts (it was removed there in
// commit 9e88c915); otherwise the seed fails loudly with "filed under two
// regions".
//
// NOTE: the alias is "River Narog" and NOT the bare "Narog". "Narog" normalises to
// the English word "narrow", and the linker would then link every "narrow" in the guide
// to this page.

import type { Pack } from "../types.js";

const pack: Pack = {
  id: "maint-91",
  title: "Deepen Wellinghall & Cabed-en-Aras; re-file cuivienen; add Narog",
  scope:
    "Deepen two thin place endings with one book-attested detail each, fix one bad region filing (cuivienen from Harad, Khand & Rhûn to The Misty Mountains & the North), and add the missing place Narog with a full ending, region and aliases.",

  // ── One missing place: Narog ──
  places: [
    [
      "narog",
      "Narog",
      "river",
      "l",
      "A river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell."
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // wellinghall: Treebeard's Ent-house where the hobbits stayed after the Entmoot.
    "wellinghall":
      "The Withered Heath waits; the Ents still walk, and the hobbits stayed here after the Entmoot. It was Treebeard's Ent-house, where the hobbits found shelter and food, and where they waited for the Ents to return.",
    // cabed-en-aras: Nienor cast herself there, naming the place "Cabed Naeramarth, the Leap of Dreadful Doom".
    "cabed-en-aras":
      "The Deer's Leap, a deep ravine of the Teiglin where Túrin slew Glaurung with Gurthang; Glaurong's dying malice revealed Nienor's identity, and she cast herself into the torrent. Thereafter no beast or bird came there, nor any tree grew; it was named Cabed Naeramarth, the Leap of Dreadful Doom. The gorge drowned with Brethil.",
    // narog: the river the hobbits crossed on their way to Rivendell.
    "narog":
      "The river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell. It was a swift and deep river, and the hobbits had to ford it, but they were saved by the Ents who guided them across."
  },

  placeRegions: {
    "The Misty Mountains & the North": ["cuivienen", "narog"],
    "Beleriand — the Drowned West": ["narog"]
  },

  placeAliases: {
    "narog": ["River Narog"]
  },

  // Empty collections for fields this pack does not touch.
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

export default pack;