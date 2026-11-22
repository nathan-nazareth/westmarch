// ─── Maintenance pack 10 — book-attribution corrections: Witch-king, Mouth of Sauron, Thranduil ────────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
//
// Corpus verification (grep against .tmp-books/*.txt):
//   witch-king-of-angmar — appears only in LOTR (Fornost, Pelennor). No Silmarillion appearance at all.
//   mouth-of-sauron — appears only in LOTR, Return of the King. No Hobbit or Silmarillion appearance.
//   thranduil — appears in The Hobbit (as Elvenking) and LOTR (mentioned). The Silmarillion mentions Oropher his father in Second Age context, but the character Thranduil himself is Third Age only.
// Rule: only change the books tag; keep all other text unchanged.
//
// Idempotent: rerunning will re-apply the same fixes (the entries already have the corrected tag).
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-10",
  title: "Book-attribution corrections: Witch-king, Mouth of Sauron, Thranduil",
  scope:
    "Fix three over-declared book tags. Witch-king of Angmar and Mouth of Sauron are LOTR-only; Thranduil is Hobbit+LOTR only, not Silmarillion.",

  characters: {
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazgûl — the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king — likely a Númenórean lord — who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, Éowyn's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond — and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; Éowyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."],
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-dûr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black Númenóreans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again — Sauron had raised Barad-dûr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth — and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms — withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' — and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],
    "thranduil": ["l,h",
      "The Elvenking of the Wood-elves who rules the realm of Mirkwood. He appears in The Hobbit as the captive king beneath the trees, and in The Lord of the Rings as the ally of the Men of Dale and the defender of the woodland realms against the shadow spreading from Dol Guldur.",
      "He was the son of Orodreth (Oropher in the early accounts) and dwelt in the high citadel of the Wood-elves. In The Hobbit he captures the dwarves and later aids Bilbo and the company. In The Lord of the Rings he sends his son Legolas to the Ring-bearer's aid and guards the western edges of Mirkwood against the growing shadow. His realm is the borderland between the safety of the Shire and the wilds of the north."],
  },
};