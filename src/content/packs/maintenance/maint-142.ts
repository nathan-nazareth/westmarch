// ─── Character guide fixes ──────────────────────────────────────────────────
// Verified against .tmp-books/*.txt (Silmarillion, LotR, appendices).
// Small, verified increments only — tighten claims, fix errors, add detail.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-142",
  title: "Guide improvements: fire-drake-of-gondolin, herumor, erkenbrand, meneldor",
  scope: "Fix corpus errors in four thin entries: replace invented deep-text claims with book-attested detail; correct chronology and terminology; sharpen spoiler split.",

  characters: {
    // ─── Fire-drake of Gondolin ────────────────────────────────────────────
    // desc: replace "flame-dragons" with book term "fire-drakes"/"dragons of the brood of Glaurung";
    // move Gondolin's fall to deep; deep: replace invented claims (drakes crawled up north slope,
    // clearing way for orcs, bones cooling in ruin) with attested detail.
    "fire-drake-of-gondolin": ["s",
      "One of the fire-drakes of the North — a dragon of Glaurung's brood that Morgoth loosed upon Gondolin with his Balrogs, Orcs and wolves.",
      "Morgoth loosed upon Gondolin his Balrogs, his Orcs and his wolves; and with them came dragons of the brood of Glaurung, and they were become now many and terrible. The host of Morgoth came over the northern hills where the height was greatest and the watch least vigilant, at night upon the festival of the Gates of Summer. The fume of the burning, and the steam of the fair fountains of Gondolin withering in the flame of the dragons of the north, fell upon the vale of Tumladen in mournful mists. At the War of Wrath the Valar broke Angband and 'well-nigh all the dragons were destroyed, save two that fled into the East'."],

    // ─── Herumor ──────────────────────────────────────────────────────────────
    // desc: replace "old master-race" with book's "high race of Númenor"; fix chronology
    // (rose to power among the Haradrim during Sauron's first sojourn, before the Downfall);
    // deep: remove unsupported "ruling the wild Men with tales of lost glory" and Umbar/Aragorn
    // claim; add book-attested detail about rise to power among Haradrim and service to Sauron.
    "herumor": ["s",
      "One of the two renegades of the high race of Númenor who rose to power among the Haradrim — a great and cruel people dwelling south of Mordor beyond the mouths of Anduin.",
      "Herumor and Fuinur were of the high race of Númenor whose hearts were turned to darkness in the days of Sauron's sojourn in Middle-earth. They sailed east and made fortresses on the coasts, already bent to Sauron's will, and rose to power among the Haradrim. When Sauron saw his time he came against the new realm of Gondor, took Minas Ithil and destroyed the White Tree of Isildur; Herumor and Fuinur stood among the servants he gathered from the east and south. The Silmarillion records no more of Herumor; no tale tells his end."],

    // ─── Erkenbrand ───────────────────────────────────────────────────────────
    // desc: fix "horn-blowers" claim (Gandalf blew the horn, not Westfold horn-blowers);
    // deep: correct Fords of Isen account (Tale of Years says "Erkenbrand defeated" at
    // Second Battle of the Fords; he drew off men to Helm's Deep, held the Hornburg,
    // came down from the hills at the charge); remove unsupported "Éomer's reign" and
    // "his house kept the Westfold"; add book-attested detail about the Dunland oath.
    "erkenbrand": ["l",
      "Erkenbrand, master of Westfold on the borders of the Mark, who held the Hornburg at Helm's Gate and came down with the king's company at the dawn charge.",
      "Erkenbrand drew off those men he could gather towards his fastness in Helm's Deep. The Tale of Years records 'Second Battle of Fords of Isen. Erkenbrand defeated.' He dwelt in the Hornburg and had repaired the wall and made the fastness strong. At the charge, when Gandalf's horn sounded, he came down from the hills with the king's company. Afterwards he set the Dunland men to work and made them swear never again to pass the Fords of Isen in arms. The index at the back of the volume gives him pages in The Two Towers and one in the Appendices; the books do not record his death."],

    // ─── Meneldor ─────────────────────────────────────────────────────────────
    // deep: remove unsupported "The eagles returned to their northern eyries after the war".
    // The books say the eagles bore Frodo and Sam to Ithilien; they do not record
    // the eagles' return. Keep the safe summary and the attested rescue.
    "meneldor": ["l",
      "Meneldor, the swift young eagle — the third of the three eagles who lifted Frodo and Sam from Mount Doom's foot.",
      "He flew the last flight into Mordor beside Gwaihir and Landroval, and the three lifted Frodo and Sam from a low ashen hill at the Mountain's foot, bearing them far away out of the darkness and the fire to Ithilien. The index at the back of the volume gives Meneldor two pages, both in The Return of the King; the books do not say what became of the eagles after the rescue."],
  },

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