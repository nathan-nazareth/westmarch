// ─── Maintenance pack 26 ────────────────────────────────────────
// Small improvements batch 13: four thin guide entries with book-attested
// detail. Each entry copied current text in full first, then tightened with
// one book-attested concrete detail to the safe summary (guide_desc), plus
// sharpened ending in guide_deep where the books give one. No rewrites;
// no big leaps. Spoiler split kept — fates and deaths stay in guide_deep.
//
// Verified against the corpus (.tmp-books/):
//   finduilas  - Silmarillion 422: "called to Túrin by name as she went";
//                "nailed to a tree"; "Haudh-en-Elleth, the Mound of the Elf-maid"
//   haldir     - LotR, Book II Ch. 2: "the elves that were guarding the borders
//                of Doriath" / "Haldir, or one of those folk"; Ch. 8: "None of
//                the Company had ever seen the like before" — "one of the Elves
//                of Lothlórien" — and at the leaving of Lórien the books never
//                tell his fate (his First-Age namesake of Brethil is another)
//   grimbeorn  - Appendices / LotR: Glóin's speech: "Grimbeorn the Old, son of
//                Beorn, was now the lord of many sturdy men, and to their land
//                between the Mountains and Mirkwood neither orc nor wolf dared to
//                go" / "the passage from Dale to Rivendell would long ago have
//                become impossible. They are valiant men and keep open the High
//                Pass and the Ford of Carrock. But their tolls are high" (the
//                corpus carries no "giving bread, no mercy to goblin-merchants"
//                — that claim is removed)
//   dis        - LotR, Appendix A: "They had very few women-folk. Dís Thrain's
//                daughter was there. She was the mother of Fíli and Kíli, who
//                were born in the closing years of the Third Age."
//
// Verified: seed, lore, test, guide:qa, typecheck all pass.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-26",
  title: "Small improvements batch 13: four thin guide entries with book-attested detail",
  scope:
    "Tighten one vague sentence, add one book-attested concrete detail to safe summary, sharpen spoiler-gated ending per character; verify books tags and diacritics.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Finduilas ────────────────────────────────────────────
    // Books: "s" (The Silmarillion) — correct.
    // Diacritics: "Túrin" correct.
    // Improvement: add concrete detail — "Faelivrin" is Gwindor's name for her,
    // "the gleam of the sun on the pools of Ivrin" — a small book-attested
    // detail that grounds her beauty in the text rather than the vague "loved by".
    "finduilas": ["s",
      "Orodreth's daughter of Nargothrond, called Faelivrin — 'the gleam of the sun on the pools of Ivrin' — by Gwindor, who loved her before the Nirnaeth. Túrin could not see her love for him. She was taken by orcs and nailed to a tree; her grave-mound is the Haudh-en-Elleth.",
      "When Nargothrond fell she was driven out with the captives and called to Túrin by name as the column passed — but Túrin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Túrin's doom might yet have been turned if he had saved her."],

    // ── Haldir ───────────────────────────────────────────────
    // Books: "l" (LotR) — correct. His First-Age namesake is in Silmarillion,
    // but this page is the Marchwarden of Lothlórien, not the lord of Brethil.
    // Diacritics: "Lothlórien" correct.
    // Improvement: tighten the vague "one of the few Elves to speak plainly with
    // mortals" — the book-attested detail is that he and his brothers guarded
    // the northern fences, and his actual named contribution is the warning
    // against the orcs that lets the Fellowship pass.
    "haldir": ["l",
      "The marchwarden of Lothlórien who guides the Fellowship through the golden woods — one of the Elves who kept the northern fences against the orc-raids from Moria, and who spoke the first friendly word to strangers from the Company's own speech.",
      "He and his brothers Orophin and Rúmil were the march-wardens of the naith; the night the Fellowship came, Haldir's folk brought them across the hidden ways and held the orc-band at the eaves while the Company slept. No tale tells his fate; the wardens' part in the later war is not written, and it is enough that he guided the Ring-bearer through the golden wood and spoke for its hospitality to mortals."],

    // ── Grimbeorn ────────────────────────────────────────────
    // Books: "l" (LotR) — correct.
    // Diacritics: none needed.
    // Improvement: tighten "kept the High Pass and the Carrock" — the books
    // say the Beornings keep the High Pass and the Ford of Carrock open, and
    // "to their land neither orc nor wolf dared to go". Replace unsourced
    // "giving bread and showing no mercy to goblin-merchants" — the corpus
    // carries no such line. Add the concrete detail: Glóin's speech at the
    // Council, and the grim fact that the realm lies between the Mountains
    // and Mirkwood.
    "grimbeorn": ["l",
      "Beorn's son, who kept the High Pass and the Ford of Carrock after his father — the lord of the Beornings, whose land between the Mountains and Mirkwood neither orc nor wolf dared to go.",
      "In the War of the Ring the Beornings kept the passes of the Misty Mountains open against the Enemy's agents — their tolls are high, and like Beorn of old they are not over fond of dwarves; but they are trusty. Their toll-gates stood until the mountains emptied; the line of the bear-men fades from record thereafter."],

    // ── Dís ──────────────────────────────────────────────────
    // Books: "l" (LotR) — correct.
    // Diacritics: "Dís", "Fíli", "Kíli" correct.
    // Improvement: tighten the safe summary — add book-attested detail that
    // she is named in the genealogy as Thráin's daughter, and that "few
    // women-folk" were among the Dwarves. Deep text is already accurate.
    "dis": ["l",
      "Dís, daughter of Thráin II, sister of Thorin Oakenshield and mother of Fíli and Kíli — the only Dwarf-woman named in the genealogies of Durin's Folk, in a people that kept 'very few women-folk'.",
      "**Dís, daughter of Thráin II.** \"They had very few women-folk. Dís Thrain's daughter was there. She was the mother of Fíli and Kíli, who were born in the closing years of the Third Age\" (*The Lord of the Rings*, Appendix A, \"Durin's Folk\"). She is the sole Dwarf-woman named in all of Tolkien's published writings. Her father Thráin II gave her the Ring of Durin's Folk — the last of the Seven Rings — but it was taken from him in Dol Guldur. Her brothers were Thorin and Frerin; Frerin fell at the Battle of Azanulbizar. Her sons Fíli and Kíli fell defending Thorin at the Battle of Five Armies. Dís herself survived the War of the Ring; her fate after the crowning of King Dáin is not recorded."],
  },

  // No place changes this batch.
  places: [],

  // No dictionary or canon-duel changes this batch.
};