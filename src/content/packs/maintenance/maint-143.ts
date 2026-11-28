// ─── Guide fixes: amdir, voronwe, erestor ──────────────────────────────────
// Verified against .tmp-books/silmarillion.txt + .tmp-books/lotrCombined.txt + appendices
// Amdir: not in any published book → empty tag, desc/deep rewritten to note this
// Voronwe: in Silmarillion Ch. 23 — tag 's' correct, content accurate, minor tightening
// Erestor: in LotR only — tag 'l' correct, content accurate, minor tightening

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-143",
  title: "Guide fixes: amdir, voronwe, erestor",
  scope: "Fix Amdir (non-book character), tighten Voronwe and Erestor entries.",

  characters: {
    "amdir": [
      "",
      "Amdír (also called Malgalad) is not named in The Hobbit, The Lord of the Rings, or The Silmarillion. He appears only in Unfinished Tales and The History of Middle-earth as a king of Lórien who fell in the Battle of the Dagorlad.",
      "The published books do not mention Amdír. In Unfinished Tales ('The History of Galadriel and Celeborn') and The War of the Jewels he is named as a Sindarin lord who ruled Lórien in the Second Age, led an army from Lórien and Eriador against Sauron in SA 1700, and was slain with most of his host in the Battle of the Dagorlad (not the Last Alliance). His son Amroth succeeded him. The published Lord of the Rings and Silmarillion give no account of Lórien's rulers between the First Age and Celeborn and Galadriel."
    ],
    "voronwe": [
      "s",
      "The mariner who alone survived Ulmo's storm and guided the mortal Tuor to the hidden gates of Gondolin. Turgon sent him as a messenger to Valinor; Ulmo wrecked the fleet, and Voronwë alone was cast back to Middle-earth.",
      "Voronwë, son of Aranwë, sailed in the last of the seven ships Turgon sent westward. When it foundered in a great storm within sight of land, Ulmo saved him alone and cast him ashore in Nevrast. There he met Tuor at Vinyamar and, recognizing the arms Turgon had left there, guided him through the Fell Winter to the hidden door of Gondolin, where Tuor delivered Ulmo's warning. The Silmarillion tells no more of Voronwë; no tale records his death or later fate. (*The Silmarillion*, Ch. 23, 'Of Tuor and the Fall of Gondolin')"
    ],
    "erestor": [
      "l",
      "Erestor was the chief counsellor of Elrond's household at Rivendell. At the Council of Elrond he pressed the problem of the Ring's disposal and asked Gandalf whether Tom Bombadil might keep it harmless.",
      "The Fellowship of the Ring (Book II, Ch. 3, 'The Council of Elrond') introduces Erestor as chief of Elrond's counsellors beside Glorfindel. He urges sending the Ring to Bombadil, and when Gandalf rejects that course, asks who can read the riddle of the Ring, then concludes the only paths are to hide it or unmake it — both beyond their power. In The Return of the King (Book V, Ch. 8, 'The Steward and the King') he rides with Glorfindel and the household of Rivendell to Minas Tirith for Aragorn and Arwen's wedding. The books do not state his later fate or departure over Sea."
    ],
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