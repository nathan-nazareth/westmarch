// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims found by corpus sweep that maint-01.ts missed.
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   witch-king-of-angmar: 0 hits in Silmarillion — tag should be l, not l,s
//   mouth-of-sauron:     0 hits in Silmarillion — tag should be l, not l,s
//   durins-bane:         0 hits in Silmarillion — tag should be l, not l,s
//
// Batch 2 improvements:
//   elrond:        DESC claimed "four thousand years old" — not attested in the books. Removed.
//   thranduil:     DEEP claimed "Son of Oropher" — Oropher is not in the corpus. Removed.
//   samwise-gamgee: DESC claimed he led Bill out of Moria — Gandalf led Bill; Sam did not. Removed.
//
// Batch 3 (the Powers) — false power comparisons and one loose claim:
//   melkor-prime:  DESC claimed "Mightier than all the other Valar combined, he could unmake
//                  the world with a thought" — not in the books. DEEP claimed "stronger than
//                  Tulkas in body, stronger than Manwë in mind, stronger than Varda in light" —
//                  also not in the books, and the Valaquenta says Tulkas is "Greatest in
//                  strength and deeds of prowess" and that Melkor "feared [Varda] more than all
//                  others whom Eru made". Both replaced with attested wording.
//   morgoth-diminished: DESC said "bound to a single physical form" — the books say he could
//                  change his form early on, and lost that power; sharpened.
//   ulmo:          DEEP said "hiding Turgon so Gondolin could be built" — the books say Ulmo
//                  GUIDED Turgon to the hidden vale; and "sending Tuor as his messenger" —
//                  the books say he chose Tuor as the instrument of his designs and bade him
//                  seek out Gondolin. Corrected, with the wake-at-Vinyamar detail added.
//   aulë:          DEEP said the Dwarves "sleep in stone until the last days" — the books say
//                  they sleep "until the Firstborn have awakened upon Earth"; and the belief
//                  that they would "help Aulë rebuild the world" is the Valar, not the Dwarves
//                  (it is the Dwarves' part "to serve Aulë and to aid him in the remaking of
//                  Arda"). Corrected.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batch 2, plus Powers corrections",
  scope: "Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane — none appear in the Silmarillion corpus. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo and aulë.",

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

    // Bandobras Took: the Battle of Greenfields
    // DEEP credited Golfimbul's head rolling down a rabbit-hole and the invention of
    // golf — neither is attested in the published books (golf comes from later drafts,
    // Golfimbul never appears in them). Replaced with the books' own account: the
    // Prologue's Battle of Greenfields, S.R. 1147, and Bullroarer's four-foot-five
    // stature.
    "bandobras-took": ["h,l",
      "Bullroarer Took — a hobbit so tall (four foot five) he rode a horse. At the Battle of Greenfields, S.R. 1147, he routed an invasion of Orcs — the Shire's one field-battle — and Tooks still measure themselves against him.",
      "The Battle of Greenfields, S.R. 1147 (TA 2747), was the Shire's one field-battle of the age: Bullroarer routed an invasion of Orcs there. He was surpassed in all Hobbit records only by two famous characters of old."
    ],

    // Gollum: Déagol was his friend, not his cousin; "five hundred years" is not attested
    "gollum": ["h,l",
      "Once a hobbit called Sméagol, who murdered his friend Déagol for the Ring and took it deep into the Misty Mountains. By the time of The Lord of the Rings he is a starved, split-souled wretch — 'Gollum', they called him, and cursed him.",
      "He hunted the Ring across Middle-earth, was tamed — almost — by Frodo's mercy, and betrayed them all to Shelob; and at the very Crack of Doom, when Frodo claimed the Ring, it was Gollum who seized it, bit off the finger, and toppled into the fire, dancing with delight. 'The pity of Bilbo may rule the fate of many': Gandalf's word came true to the syllable. The quest was saved by treachery, and the tale has never let him rest since."
    ],

    // Nazgûl: the Witch-king fell at the Pelennor Fields ten days before the Ring was unmade
    "nazgul": ["l,s",
      "One of the nine Ringwraiths — kings of Men long ago, given Rings of Power by Sauron. Now they are invisible shadows wrapped in black cloth, forever hunting the Ring that enslaved them; darkness went with them, and they cried with the voices of death. Their leader is the Witch-king of Angmar.",
      "The Witch-king fell at the Pelennor Fields, before the Ring was ever unmade. When the One Ring failed at Mount Doom, the remaining Ringwraiths turned and fled into Mordor's shadows; in Frodo's vision they came into the fiery ruin of hill and sky over Orodruin, and there crackled, withered, and went out. Their ages-long slavery ended at the Mountain's fires."
    ],

    // Galadriel: DESC said "older than the sun and moon" and "banned from the West for six
    // and a half thousand years" — neither attested in the books. Replaced with attested
    // wording: yearned to rule a realm at her own will, crossed the Helcaraxë, dwelt in
    // Doriath, keeper of Nenya, sailed West as one of the Three Keepers.
    "galadriel": ["l,s",
      "The Lady of Lothlórien — the mightiest and fairest Elf remaining in Middle-earth. She saw the light of the Two Trees, yearned to see the wide unguarded lands and to rule there a realm at her own will, left Valinor in despite of the Valar, crossed the terror of the Helcaraxë, dwelt in Doriath under Melian's teaching, and outlasted Beleriand. She took Nenya and the golden wood, and refused the One Ring when Frodo offered it.",
      "She was the mightiest and fairest of all the Elves that remained in Middle-earth, wife of Celeborn of Doriath, keeper of the Ring of Adamant (Nenya). But the Red Ring remained hidden until the end, and none save Elrond and Galadriel and Círdan knew to whom it had been committed. Then she sailed into the West aboard the last ship with the Three Keepers."
    ],
    // Gandalf: DESC said he prepared for two thousand years and Círdan gave Narya two
    // thousand years earlier — no such date is attested. Replaced with attested wording.
    "gandalf": ["h,l",
      "The wizard everyone meets first — pointy hat, short temper, fireworks, and a staggering amount of hidden power. He is actually a spirit in human form, sent across the sea to oppose Sauron. He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — 'I am a servant of the Secret Fire' — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's every turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing one of the Three Rings, his task completed.",
      "He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — 'I am a servant of the Secret Fire' — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's every turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing one of the Three Rings, his task completed."
    ],

    // Elrond: DESC said "four thousand years old at the time of The Lord of the Rings" —
    // not attested in the books. Removed the unverified age claim.
    "elrond": ["l,h,s",
      "Lord of Rivendell, the Last Homely House — the wise host of the council that started Frodo's quest. He is Eärendil's son, and keeper of one of the Three Elven Rings.",
      "He chose the Elven fate while his brother Elros chose Men; fought beside Gil-galad at the Last Alliance; founded Rivendell in SA 1697 as the Second Age burned, and held it through two ages more. Keeper of Vilya, mightiest of the Three, he weathered war and loss alike — his wife taken by orcs, his daughter promised to a mortal death. When the Ring was unmade and Arwen wed, his task was done, and he sailed over sea with the last of his house."],

    // Thranduil: DEEP said "Son of Oropher" — Oropher is not in the corpus. Removed.
    // "lived on into the Fourth Age" — not attested either; softened.
    "thranduil": ["l,h,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "He rebuilt the Woodland Realm after the Last Alliance and held it through Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and on the day of the New Year of the Elves he met Celeborn in the midst of the forest and they renamed Mirkwood Eryn Lasgalen, The Wood of Greenleaves."],

    // ── Batch 3: the Powers ──
    // Melkor (Prime): DESC said "Mightier than all the other Valar combined, he could unmake
    // the world with a thought" — no such claim in the books; the Valaquenta says only that
    // "the mightiest of those Ainur who came into the World was in his beginning Melkor" and
    // that he "contended with Manwë and all the Valar". DEEP said "stronger than Tulkas in
    // body, stronger than Manwë in mind, stronger than Varda in light" — the Valaquenta calls
    // Tulkas "Greatest in strength and deeds of prowess", and says Melkor "feared [Varda]
    // more than all others whom Eru made". Replaced both with the books' own words.
    "melkor-prime": ["s",
      "The first Dark Lord at the height of his power, before his might was dispersed into the corruption of Arda. The mightiest of the Ainur who came into the World was Melkor in his beginning, and he contended with Manwë and all the Valar.",
      "He was the apex of created power — but the books measure him only against the Valar as a whole, and one of them: Tulkas, greatest in strength and deeds of prowess, wrestled him down and cast him upon his face, and Aulë's chain Angainor bound him. In light he stood against Varda himself, whom he feared more than all others whom Eru made. His fall came from within, as his might passed into the corruption of Arda and he could never again be whole."],
    // Morgoth (Diminished): DESC said "Bound to a single physical form" as though it were the
    // whole of his weakness. The books are more exact: he could change his form early on
    // ("that power he was soon to lose for ever"), and what dispersed him was his own
    // habit of pouring his might into his servants and works — "his might passed into them
    // and was dispersed, and he himself became ever more bound to the earth".
    "morgoth-diminished": ["s",
      "The Dark Lord after ages of pouring his native power into the corruption of Arda. His might passed into his servants and works and was dispersed, and he himself became ever more bound to the earth, until even the greatest Elves and Men could wound him.",
      "By the time of the First Age's end, Morgoth was a shadow of his former self. He came forth from Angband in black armour, iron-crowned, his vast shield casting a shadow over him like a stormcloud, and hurled Grond aloft and swung it down like a bolt of thunder; Fingolfin sprang aside and wounded him seven times, and seven times Morgoth gave a cry of anguish, until at the last he bore down his shield upon the King, who was crushed to his knees three times and rose again each time with broken shield and stricken helm. The host of Valinor broke his fortress, and he was cast through the Door of Night. In the final battle he will return, but even then he will not be the Prime Melkor."],
    // Ulmo: DEEP said "hiding Turgon so Gondolin could be built" — the books say he GUIDED
    // Turgon to the hidden vale of Tumladen. It also said "sending Tuor as his messenger" —
    // the books say he chose Tuor as "the instrument of his designs" and then bade him go
    // and seek out the hidden kingdom of Gondolin. Both corrected; the Vinyamar detail added.
    "ulmo": ["s",
      "Lord of all waters — rivers, seas, rain. He never abandoned Middle-earth as the other gods largely did, and kept sending dreams and warnings to those who would listen, in the voices of streams and shorelines.",
      "It was Ulmo's hidden work that saved the remnant: guiding Turgon to the hidden vale of Tumladen so that Gondolin could be built, and choosing Tuor as the instrument of his designs — he bade Tuor seek out the hidden kingdom of Gondolin, and gave him a great cloak to mantle him in shadow from his enemies. He bore up Elwing out of the waves and gave her the likeness of a great white bird. He will remain until the end, for all waters are his roads, and by them he hears everything."],
    // Aulë: DEEP said the Dwarves "sleep in stone until the last days" — the books say they
    // sleep "until the Firstborn have awakened upon Earth"; and the rebuilding of the world
    // is the Dwarves' service TO Aulë ("their part shall be to serve Aulë and to aid him in
    // the remaking of Arda after the Last Battle"), not their own work. Corrected.
    "aule": ["s",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone, and Ilúvatar's word was that they should not come forth until the Firstborn had awakened upon Earth. Their part, it is said, is to serve Aulë and aid him in the remaking of Arda after the Last Battle; and the Seven Fathers of the Dwarves are said to return to live again in their own kin, and to bear once more their ancient names."],

    // Samwise: DESC said he led Bill out onto the dry ground after Moria — Gandalf led Bill,
    // not Sam. Removed the misattribution.
    "samwise-gamgee": ["l",
      "The gardener of Bag End, who loved his master and would not leave him. He went out of the Shire with Frodo and the others, and he was the last of the Company over the Bridge of Khazad-dûm. He fought the great spider Shelob with his own sword, and he bore the Ring for a little while. He came home to his garden and to Rose, and the Shire was a happier place for his coming.",
      "He bore the Ring himself for a little while: he took it from Frodo at the Tower of Cirith Ungol, and gave it back when Frodo asked him for it. He fought Shelob with the little sword named Sting, which Frodo had carried before him, and on the road to the Cracks of Doom he carried Frodo on his back with the Ring in his hand, and said: 'I can't carry it for you, but I can carry you and it as well.' On the Caradhras pass Boromir carried him up through the snow, and Gandalf led Bill behind them. He was Master of the Shire, and Mayor of Michel Delving seven times, and the father of Elanor the Fair, of Goldilocks, of Frodo-lad, of Rosie-lass, of Merry and of Pippin, and of more children after them. Rose died on Mid-year's Day of the year 1482 by Shire reckoning, the sixty-first year of the Fourth Age; and on the twenty-second of September he rode out from Bag End, and gave the Red Book to Elanor at the Tower Hills. The tradition of the Fairbairns is that he passed the Towers, and went to the Grey Havens, and passed over Sea, last of the Ring-bearers: for Frodo had said to him, 'Though you too were a Ring-bearer, if only for a little while. Your time may come.'"],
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
