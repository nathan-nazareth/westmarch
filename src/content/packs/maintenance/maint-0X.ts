// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims found by corpus sweep that maint-01.ts missed.
// Rule: copy current text in full; only change the books tag.
//
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   witch-king-of-angmar: 0 hits in Silmarillion — tag should be l, not l,s
//   mouth-of-sauron:     0 hits in Silmarillion — tag should be l, not l,s
//   durins-bane:         0 hits in Silmarillion — tag should be l, not l,s

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batch 2",
  scope: "Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane — none appear in the Silmarillion corpus.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Powers ──
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazg\u00fbl \u2014 the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king \u2014 likely a N\u00famen\u00f3rean lord \u2014 who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, E\u00e4rnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond \u2014 and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; \u00c9owyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."],
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-d\u00fbr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black N\u00famen\u00f3reans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again \u2014 Sauron had raised Barad-d\u00fbr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth \u2014 and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms \u2014 withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' \u2014 and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],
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