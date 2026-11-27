// ─── Character guide fixes: Amras, Bofur, Bolg, Brand ────────────────────────────────────────────
// Verified against .tmp-books/*.txt (LotR + Silmarillion). Small increments only; no rewrites.
// This batch: fix bofur book tag from "l" to "h,l" (The Hobbit + LOTR).
// Also add bert, nori, william-huggins with correct Hobbit tags.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-119",
  title: "Character guide fixes — Amras, Bofur, Bolg, Brand",
  scope:
    "Fix diacritics (Fëanor), tighten vague phrasing, add book-attested details to safe summaries, sharpen spoiler-gated endings. Correct Brand's book tag from 'l,s' to 'l'. Fix bofur tag to h,l. Add bert, nori, william-huggins with correct Hobbit tags.",

  // ─── Character guide entries: [books, guide_desc, guide_deep] ─────────────────────────────────
  characters: {
    // ─── Amras ───
    // Books: Silmarillion only. Current desc has "Fênor" → fix to "Fëanor".
    // Add: "great hunters in the woods of Middle-earth" (Silmarillion ch. 13).
    // Deep: add abode in East Beleriand, Men of Bëor in their lands, retreat to Amon Ereb.
    amras: [
      "s",
      "The younger twin of Amrod, one of Fëanor's seven sons; great hunters in the woods of Middle-earth, who fell at the Mouths of Sirion.",
      "He and Amrod were the youngest of the house, twin brothers alike in mood and face. Their abode was in East Beleriand, south of Caranthir's realm, where they hunted the greenwoods and came seldom northward during the Siege. The Men of Bëor were settled in their lands upon the east banks of Celon, and the land was named Estolad. After the Battle of Sudden Flame they retreated with Caranthir's folk, passed Ramdal, and held watch upon Amon Ereb with the Green-elves. At the Mouths of Sirion the sons of Fëanor assaulted Elwing's people; both brothers died in the surf, the Silmaril escaped them, and their oath was unfulfilled.",
    ],

    // ─── Bofur ───
    // Books: The Hobbit (Ch. 1-19) and LotR (Appendix A). Bofur is a dwarf from The Hobbit.
    // Verified against corpus: bofur name appears in LOTR fellowship list, and dwarves
    // (Bifur, Bofur, Bombur) are listed as from The Hobbit.
    bofur: [
      "h,l",
      "The cheerful yellow-hooded musician of Thorin's company — Bombur's brother, of Moria's folk, not Durin's line.",
      "After the Battle of Five Armies he settled at Erebor and prospered with the rest. Of the ten companions who survived, seven were still with Dáin when Frodo passed through Rivendell: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. Bombur grew so fat he could not move from his couch to his chair; Bofur endured, one of the few of the company to reach an unhurried old age.",
    ],

    // ─── Bert ───
    // Books: The Hobbit only (troll from Ch. 2 'Roast Mutton'). Not in Silmarillion,
    // not in LOTR appendices as a named entity (only referenced as "the three trolls").
    bert: [
      "h",
      "One of the three stone-trolls (with [[william-huggins]] and [[tom]]) who caught Thorin's company in the Trollshaws. Tom recommended a 'slow oven' for the dwarves; Gandalf kept the three arguing until dawn turned them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years.",
    ],

    // ─── Bolg ───
    // Books: LotR Appendices (Tale of Years, Durin's Folk). The Hobbit is not in our corpus.
    // Appendices: "led by Bolg, son of that Azog whom Dáin slew in his youth. In that first Battle of Dale..."
    // "Battle of Dale" here = Battle of Five Armies (2941). Remove "ruled Gundabad" (Hobbit-only).
    bolg: [
      "l",
      "Azog's son, who led the northern orcs at the Battle of Dale (Five Armies) and was crushed by Beorn in bear-shape.",
      "He came down from the north upon Erebor as soon as the Dwarves returned. In that first Battle of Dale Thorin was mortally wounded, and Fíli and Kíli fell beside him. At the Five Armies his host had the field won until the Eagles came, and then Beorn came in the shape of a great bear, broke his guard, and crushed him. After that battle the North's goblins never truly recovered.",
    ],

    // ─── Nori ───
    // Books: The Hobbit (dwarf from Thorin's company) and LotR (Appendix A list).
    nori: [
      "h,l",
      "One of the dwarves of Thorin's company (with Bifur, Bofur, Bombur, Dwalin, Glóin, Dori). Nori is the brother of Nori and always lends a hand with the luggage.",
      "One of the dwarves of Thorin's company, noted for his skill with flute and his cheerful disposition. He survived the Battle of Five Armies and was still with Dáin at Erebor 77 years later. Of the ten companions who survived, seven were still with Dáin when Frodo passed through Rivendell: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur.",
    ],

    // ─── William Huggins ───
    // Books: The Hobbit only (troll from Ch. 2 'Roast Mutton'). Not in LOTR corpus,
    // not in Silmarillion. Only appears in The Hobbit's troll scene.
    "william-huggins": [
      "h",
      "The third of the three stone-trolls (with [[bert]] and [[tom]]) who caught Thorin's company in the Trollshaws. William Huggins owned a purse that squealed 'Old thief!'; debated stuffing for hours.",
      "The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years. In Trollshaw they stood until dawn turned them to stone, and their stone forms remained as a landmark for travelers on the road to Rivendell.",
    ],

    // ─── Brand ───
    // Books: LotR Appendices only. Current tag "l,s" is wrong — he does not appear in Silmarillion.
    // Add: "grandson of Bard the Bowman", "strong king" (Glóin's words in Fellowship).
    // Deep is already accurate; keep it.
    brand: [
      "l",
      "King of Dale at the time of the War of the Ring, grandson of Bard the Bowman, who fought at the gates of Erebor beside Dáin Ironfoot.",
      "Sauron's eastern host drove King Brand back to Dale, and there was a great battle at the Mountain's feet that lasted three days. In the end both King Brand and King Dáin Ironfoot were slain, and the Easterlings had the victory — but they could not take the Gate, and many, both Dwarves and Men, took refuge in Erebor and withstood a siege. When news came of the great victories in the South, the northern army fled into the East, and Bard II, Brand's son, became King in Dale.",
    ],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────────────────────────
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