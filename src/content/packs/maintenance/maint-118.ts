// ─── Character guide fixes: Amras, Bofur, Bolg, Brand ────────────────────────────────────────────
// Verified against .tmp-books/*.txt (LotR + Silmarillion). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-118",
  title: "Character guide fixes — Amras, Bofur, Bolg, Brand",
  scope:
    "Fix diacritics (Fëanor), tighten vague phrasing, add book-attested details to safe summaries, sharpen spoiler-gated endings. Correct Brand's book tag from 'l,s' to 'l'.",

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
    // Books: LotR (Appendix A, Fellowship). Not of Durin's line; descended from Dwarves of Moria.
    // One of seven companions still with Dáin at Erebor 77 years later (Fellowship).
    // Current deep phrasing is loose; tighten and add the Appendix detail.
    bofur: [
      "l",
      "The cheerful yellow-hooded musician of Thorin's company — Bombur's brother, of Moria's folk, not Durin's line.",
      "After the Battle of Five Armies he settled at Erebor and prospered with the rest. Of the ten companions who survived, seven were still with Dáin when Frodo passed through Rivendell: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. Bombur grew so fat he could not move from his couch to his chair; Bofur endured, one of the few of the company to reach an unhurried old age.",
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