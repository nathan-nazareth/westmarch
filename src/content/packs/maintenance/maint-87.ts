// ─── Maintenance pack 87 — tighten Angrod, Aegnor and Barliman Butterbur ───
// OWN THIS FILE ALONE.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. AENOR / ANGROD — both deep entries made claims the corpus does not
//      support:
//        • aegnor: "He loved the mortal woman Andreth, and would not wed her …
//          their story, told in Morgoth's Ring" — Andreth appears NOWHERE in
//          .tmp-books/ (grep -i "Andreth" → 0 hits), and neither does
//          "Morgoth's Ring". That is the History of Middle-earth, not the
//          Red Book's own corpus; per the brief it is out of bounds.
//        • angrod: "Finarfin's eldest warrior son" — the Silmarillion names
//          Finarfin's sons as "Finrod the faithful (who was afterwards named
//          Felagund, Lord of Caves), Orodreth, Angrod, and Aegnor" (Ch. 5,
//          "Of the Return of the Noldor" / ch. 9), so Angrod is the THIRD,
//          not the eldest. "who carried the first warnings to the sons of
//          Fëanor" is likewise unattested.
//      Both replaced with the books' own words: the two held the northern
//      slopes of Dorthonion as vassals of their brother Finrod, and "alone
//      were of like mind with the King" when Fingolfin would assault Angband,
//      "for they dwelt in regions whence Thangorodrim could be descried, and
//      the threat of Morgoth was present to their thought" (Ch. 15, "Of the
//      Ruin of Beleriand"). Both fell at the Dagor Bragollach.
//
//   2. BARLIMAN BUTTERBUR — deep claimed "he was promised a pipe of the
//      year's best pipe-weed, from the King's gardens, every year". No such
//      promise is in the corpus: grep -i "pipe of the year", "year's best
//      pipe-weed", "King's gardens" across .tmp-books/ returns 0 hits. The
//      books' own ending for him is the 3019 conversation at the Prancing
//      Pony — Gandalf's "There is a king again, Barliman. He will soon be
//      turning his mind this way", and Butterbur's "We don't want no
//      outsiders at Bree … we want to be let alone" (The Return of the King,
//      "The Scouring of the Shire"). Replaced.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-87",
  title: "Tighten Angrod, Aegnor and Barliman Butterbur",
  scope:
    "Replace unattested claims in three guide entries with book-attested detail: Aegnor's Andreth story and Angrod's 'eldest son' / 'first warnings' (neither in the corpus), and Butterbur's promised annual pipe of pipe-weed (no such promise in the books).",


  characters: {
    // ── Aegnor ──
    // DESC: dropped the unattested "fair and brave in battle" and the
    // Andreth claim. Added the attested detail that he and Angrod held
    // Dorthonion's northern slopes, where Thangorodrim could be descried.
    "aegnor": ["s",
      "One of Finarfin's four sons, who with his brother Angrod held the northern slopes of Dorthonion — the marches from which Thangorodrim could be descried, and the threat of Morgoth was present to their thought. He met his end in the Battle of Sudden Flame alongside his brother.",
      "He and Angrod dwelt on the northern slopes of Dorthonion, vassals of their brother Finrod, lord of Nargothrond, and their people were few, for the land was barren and the great highlands behind were deemed a bulwark that Morgoth would not lightly seek to cross. Alone among the chieftains of the Noldor they were of like mind with Fingolfin when he would assault Angband — 'for they dwelt in regions whence Thangorodrim could be descried, and the threat of Morgoth was present to their thought.' The night of Sudden Flame took them both, and with them the northern line of the House of Finarfin."],

    // ── Angrod ──
    // DESC: "eldest warrior son" → third of Finarfin's four sons; dropped the
    // unattested "carried the first warnings to the sons of Fëanor".
    "angrod": ["s",
      "Finarfin's son, brother of Finrod, Orodreth and Aegnor. With Aegnor he held Dorthonion's northern slopes, vassal of his brother Finrod, and was slain with him in the flames of Dagor Bragollach.",
      "He and Aegnor dwelt on the northern slopes of Dorthonion, vassals of their brother Finrod, lord of Nargothrond, and their people were few, for the land was barren and the great highlands behind were deemed a bulwark that Morgoth would not lightly seek to cross. Alone among the chieftains of the Noldor they were of like mind with Fingolfin when he would assault Angband — 'for they dwelt in regions whence Thangorodrim could be descried, and the threat of Morgoth was present to their thought.' The night of Sudden Flame took them both, and with them the northern line of the House of Finarfin."],

    // ── Barliman Butterbur ──
    // DEEP: dropped the promised annual pipe of pipe-weed "from the King's
    // gardens" — no such promise is in the corpus. Replaced with the books'
    // own 3019 conversation.
    "barliman-butterbur": ["l",
      "The flustered innkeeper of the Prancing Pony at Bree — forgetful, loyal, and the reason the hobbits met Aragorn. 'One thing drives out another.'",
      "His forgotten letter — Gandalf's letter to Frodo, which Butterbur never sent — nearly cost the Ring-bearers their lives; had Aragorn not been at the Inn, the hobbits would have gone on into the wild with no guide. In TA 3019, before the hobbits' return, Gandalf sat by his fire and told him: 'There is a king again, Barliman. He will soon be turning his mind this way.' Butterbur's answer was the whole of Bree: 'We don't want no outsiders at Bree, nor near Bree at all. We want to be let alone.' Yet he had kept the hobbits, and the King remembered."],
  },

  // Empty collections for fields this pack does not touch.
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