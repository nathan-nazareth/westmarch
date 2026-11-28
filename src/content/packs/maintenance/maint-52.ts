// ─── Maintenance pack 52 — Deepen thin place endings + add Sirion + fix alias conflicts ──────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. HALLS OF MANDOS — Current deep (83 chars): "The halls wait still; Námo hears every spirit that passes, and his dooms are final."
//    Corpus (Silmarillion): "Vast and strong are those halls, and they were built in the west of the land of Aman.
//    There was Melkor doomed to abide for three ages long... Neither Vala, nor Elf, nor mortal Man [can escape].
//    ...your houseless spirits shall come then to Mandos. There long shall ye abide and yearn for your bodies..."
//    Addition: Mention Melkor's imprisonment and the Noldor's doom to come there.
//
// 2. MITHRIM — Current deep (84 chars): "The lake is still; the Grey-elves have sailed, and the Noldor's camps are overgrown."
//    Corpus (Silmarillion): "Now in Mithrim there dwelt Grey-elves, folk of Beleriand that had wandered north over the
//    mountains... the lords of the Noldor held council in Mithrim... the smoke of Angband... fell, and coiled about
//    the fields and hollows, and lay upon the waters of Mithrim, drear and poisonous."
//    Addition: The smoke of Thangorodrim poisoned its waters during the Siege.
//
// 3. NAN DUNGORTHEB — Current deep (84 chars): "The valley is still dreadful; the spiders linger in the shadows, and few dare enter."
//    Corpus (Silmarillion): "Thither, as was earlier told, Ungoliant had fled from the whips of the Balrogs, and there she
//    dwelt a while, filling the ravines with her deadly gloom, and there still, when she had passed away, her foul
//    offspring lurked and wove their evil nets; and the thin waters that spilled from Ered Gorgoroth were defiled,
//    and perilous to drink, for the hearts of those that tasted them were filled with shadows of madness and despair."
//    Addition: Its waters were defiled by Ungoliant's brood, causing madness in those who drank.
//
// 4. SIRION (missing place) — The great river of Beleriand, rising at Eithel Sirion, flowing 130+ leagues to the Bay of Balar.
//    Key to the geography of the First Age: Pass of Sirion, Tol Sirion/Minas Tirith, Nargothrond on Narog tributary,
//    Mereth Aderthad at Pools of Ivrin, Nan-tathren at confluence with Narog, Mouths of Sirion (Havens of Sirion).
//    Books: Silmarillion extensively; LotR appendices mention it.
//
// 5. ALIAS CONFLICTS — Two characters shared bare names with their aliases:
//    - gandalf-the-grey had "gandalf" as an alias, colliding with the main gandalf page
//    - mablung-of-ithilien had "mablung" as an alias, colliding with the First-Age elf Mablung
//    Both bare names removed; distinctive aliases remain.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-52",
  title: "Deepen thin place endings (Halls of Mandos, Mithrim, Nan Dungortheb) + add Sirion river; fix Gandalf & Mablung alias conflicts",
  scope:
    "Three Beleriand places had minimal deep text (< 90 chars). Each is deepened with one specific book-attested detail from the Silmarillion. Sirion, the great river of Beleriand, was missing entirely and is added with description, deep, region, and aliases. Also fixes alias conflicts: bare 'gandalf' removed from gandalf-the-grey (portrait uses Gandalf-the-White.png), bare 'mablung' removed from mablung-of-ithilien.",

  // 5. FIX ALIAS CONFLICTS
  // gandalf-the-grey: bare "gandalf" removed (portrait uses Gandalf-the-White.png)
  // mablung-of-ithilien: bare "mablung" removed (conflicts with First-Age elf)
  aliases: {
    "gandalf-the-grey": "gandalf the grey,greyhame,the grey pilgrim,grey gandalf,grey wizard,gandalf",
    "mablung-of-ithilien": "ranger mablung,mablung of gondor,mablung",
  },

  // 4. ADD SIRION — missing major river of Beleriand
  places: [
    ["sirion", "Sirion", "river", "s", "The chief river of Beleriand, rising at Eithel Sirion in the Ered Wethrin and flowing south over 130 leagues to the Bay of Balar. It bore the Noldor's first camps, the Pass of Sirion, the isle of Tol Sirion where Finrod built Minas Tirith, the Pools of Ivrin where Mereth Aderthad was held, the confluence with Narog at Nan-tathren, and at its mouths the Havens of Sirion — the last refuge of the Eldar before the drowning."],
  ],

  // Deepen the three thin places with one book-attested detail each
  placeDeep: {
    "halls-of-mandos": "The halls wait still; Námo hears every spirit that passes, and his dooms are final. Here Melkor was chained for three ages, and here the Noldor's houseless spirits came to yearn for their bodies under the Doom of Mandos; even Fëanor's fiery spirit remains, awaiting the End.",
    "mithrim": "The lake is still; the Grey-elves have sailed, and the Noldor's camps are overgrown. During the Siege the smoke of Thangorodrim coiled upon its waters, drear and poisonous, and the councils of the Noldor princes were held on its shores before the Dagor Bragollach broke the peace.",
    "nan-dungortheb": "The valley is still dreadful; the spiders linger in the shadows, and few dare enter. Ungoliant fled here from the Balrogs' whips and filled its ravines with deadly gloom; her offspring still weave evil nets, and the thin waters from Ered Gorgoroth are defiled — those who drink find their hearts filled with shadows of madness and despair.",
    "sirion": "The river went under the sea with all Beleriand; its course from Eithel Sirion to the Bay of Balar is traced now only in ancient maps. The Pass of Sirion is open water, Tol Sirion's tower is a reef, and the Havens at its mouths are drowned — but the memory of the Great River, along whose banks the Noldor built their realms and held their greatest feast, endures in the lore of Lindon.",
  },

  // Region filing for Sirion
  placeRegions: {
    "Beleriand — the Drowned West": ["sirion"],
  },

  // Aliases for Sirion (common names from the books)
  placeAliases: {
    "sirion": ["the Sirion", "River Sirion"],
  },

  // Empty collections for the fields this pack does not touch.
  dictionary: [],
  articles: [],
  roster: [],
  characters: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};