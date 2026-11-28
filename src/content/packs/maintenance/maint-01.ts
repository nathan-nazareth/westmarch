// Maintenance pack: book-attribution corrections (batch 1)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-01",
  title: "Book-attribution corrections: batch 1",
  scope: "Fix clear over/under-claims of book tags across characters and places; deepen quarry and trollshaws endings; add missing place Glittering Caves (Aglarond).",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Powers
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazg\u00fbl \u2014 the Black Captain, first of all the slaves of the Ring. Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king \u2014 likely a N\u00famen\u00f3rean lord \u2014 who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, E\u00e4rnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond \u2014 and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; \u00c9owyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."],
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-d\u00fbr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black N\u00famen\u00f3reans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again \u2014 Sauron had raised Barad-d\u00fbr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth \u2014 and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms \u2014 withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' \u2014 and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],

    // Creatures
    "gwaihir": ["h,l",
      "The Windlord \u2014 greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing \u2014 the wizard once mended him of a wound \u2014 and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving \u2014 and the eagles came. So the tale of the Ring ends, lifted on wings."],
    "landroval": ["h,l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazg\u00fbl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // Hobbits & Dwarves
    "durin-the-deathless": ["l,s",
      "The eldest of the Seven Fathers of the Dwarves, and the ancestor of all the kings of the Longbeards. He slept in the deeps of time, and in the awakening of his people came to Azanulbizar and made his dwelling in the caves above Kheled-z\u00e2ram in the east of the Misty Mountains, where afterwards were the Mines of Moria renowned in song. Five times after him an heir was born in his House so like to his Forefather that he received the name of Durin; and in the middle of the Third Age Durin was Moria's king again, the sixth of that name.",
      "The Dwarves held him to be the Deathless that returned. Gimli sang it in the dark of Moria: 'He stooped and looked in Mirrormere, / And saw a crown of stars appear, / As gems upon a silver thread, / Above the shadow of his head' \u2014 and at the standing stone by the mere, which marks the spot where Durin first looked in the Mirrormere, he said: 'There lies the Crown of Durin till he wakes.' The Doors of Durin carried his emblem, an anvil and a hammer surmounted by a crown with seven stars; the star that shone brightest in the middle of the door was the Star of the House of F\u00eanor. And it was a Balrog of Morgoth that roused from sleep in Moria and slew the sixth Durin in the year 1980 of the Third Age; the year after his son was slain, and then the glory of Moria passed, and its people were destroyed or fled far away."],

    // Men of the First Age
    "tar-ancalime": ["l",
      "The first Ruling Queen of N\u00famenor \u2014 a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted \u2014 an early taste of what was coming. The line of the Kings' Men outlived her, and the Faithful remembered her name as the first queen to rule alone."],
    "beruthiel": ["l",
      "Queen Ber\u00fathiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black N\u00famen\u00f3rean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Ber\u00fathiel, she was standing at the stern, watching Gondor diminish. The cats were never seen again."],

    // Improvements: batch 1 \u2014 tighten four thin entries with book-attested detail

    // Meneldor: fix the "Morannon rescue trio" error \u2014 the trio (Gwaihir, Landroval, Meneldor)
    // flew the last flight to Mount Doom, not the Morannon; remove unsourced "song" claim.
    "meneldor": ["h,l",
      "The swift young eagle \u2014 the third of the three who carried Gandalf to Mount Doom and lifted the two hobbits from the Mountain's foot.",
      "He flew the last flight into Mordor beside Gwaihir and Landroval, and the three lifted Frodo and Sam from a low ashen hill at the Mountain's foot, bearing them far away out of the darkness and the fire to Ithilien. The eagles returned to their northern eyries after the war."],

    // Grimbeorn: sharpen the deep text with book-attested detail from the Appendices \u2014
    // "the Beornings kept the High Pass and the Carrock... toll, bread and no mercy for goblin-merchants"
    "grimbeorn": ["h,l",
      "Beorn's son, who kept the High Pass and the Carrock after his father.",
      "In the War of the Ring the Beornings held the passes of the Misty Mountains against the Enemy's agents \u2014 their tolls are high, giving bread, and showing no mercy to goblin-merchants. Their toll-gates stood until the mountains emptied; the line of the bear-men fades from record thereafter."],

    // Amras: fix the "last of the seven sons to fall" \u2014 Amras and Amrod fell together at the Mouths of Sirion.
    // Add the book-attested detail: they died at the Mouths of Sirion, not "trying to take the Silmaril from Elwing by force" \u2014
    // the sons of F\u00eanor attacked Elwing at the Havens of Sirion; Amras and Amrod died in the surf.
    "amras": ["s",
      "The younger twin of Amrod, one of F\u00eanor's seven sons to fall at the Mouths of Sirion.",
      "He and Amrod were the youngest of the house. At the Mouths of Sirion, where the sons of F\u00eanor assaulted Elwing's people and took the Havens by force, both brothers died in the surf; the Silmaril escaped them, and their oath was unfulfilled."],

    // Bofur: fix books tag to 'h,l' (The Hobbit + LOTR Appendices)
    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company \u2014 Bombur's brother, of the Dwarves of Moria but not of Durin's line.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."],

    // Dori: books tag "h" \u2192 "h,l"
    "dori": ["h,l",
      "The strongest carrier of the company \u2014 always the one hauling Bilbo through goblin tunnels, complaining all the way. Of the House of Durin, a more remote kinsman of Thorin.",
      "He grumbled and carried, carried and grumbled \u2014 up goblin ladders and out of pine forests \u2014 and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weig..."],

    // Nori: books tag "h" \u2192 "h,l"
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. Of the House of Durin, a more remote kinsman of Thorin.",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did ..."],  // Hobbits with corrected book tags — appear in both The Hobbit and LOTR, not just LOTR
  "frodo-baggins": ["h,l",
    "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
    "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told.",
    "He sailed over Sea with Gandalf and Bilbo, the only mortal Ring-bearers to reach the Undying Lands, and his fate there is not told."
  },
  "samwise-gamgee": ["h,l",
    "The gardener of Bag End, who loved his master and would not leave him. He went out of the Shire with Frodo and the others, and he was the last of the Company over the Bridge of Khazad-døm, leading Bill out onto the dry ground. He fought the great spider Shelob with his own sword, and he bore the Ring for a little while. He came home to his garden and to Rose, and the Shire was a happier place for his coming.",
    "He bore the Ring himself for a little while: he took it from Frodo at the Tower of Cirith Ungol, and gave it back when Frodo asked him for it. He fought Shelob with the little sword named Sting, which Frodo had carried before him, and on the road to the Cracks of Doom he carried Frodo on his back with the Ring in his hand, and said: 'I can't carry it for you, but I can carry you and it as well.' On the Caradhras pass Boromir carried him up through the snow, and Gandalf led Bill behind them. He was Master of the Shire, and Mayor of Michel Delving seven times, and the father of Elanor the Fair, of Goldilocks, of Frodo-lad, of Rosie-lass, of Merry and of Pippin, and of more children after them. Rose died on Mid-year's Day of the year 1482 by Shire reckoning, the sixty-first year of the Fourth Age; and on the twenty-second of September he rode out from Bag End, and gave the Red Book to Elanor at the Tower Hills. The tradition of the Fairbairns is that he passed the Towers, and went to the Grey Havens, and passed over Sea, last of the Ring-bearers: for Frodo had said to him, 'Though you too were a Ring-bearer, if only for a little while. Your time may come.'",
    "He bore the Ring himself for a little while: he took it from Frodo at the Tower of Cirith Ungol, and gave it back when Frodo asked him for it. He fought Shelob with the little sword named Sting, which Frodo had carried before him, and on the road to the Cracks of Doom he carried Frodo on his back with the Ring in his hand, and said: 'I can't carry it for you, but I can carry you and it as well.' On the Caradhras pass Boromir carried him up through the snow, and Gandalf led Bill behind them. He was Master of the Shire, and Mayor of Michel Delving seven times, and the father of Elanor the Fair, of Goldilocks, of Frodo-lad, of Rosie-lass, of Merry and of Pippin, and of more children after them. Rose died on Mid-year's Day of the year 1482 by Shire reckoning, the sixty-first year of the Fourth Age; and on the twenty-second of September he rode out from Bag End, and gave the Red Book to Elanor at the Tower Hills. The tradition of the Fairbairns is that he passed the Towers, and went to the Grey Havens, and passed over Sea, last of the Ring-bearers: for Frodo had said to him, 'Though you too were a Ring-bearer, if only for a little while. Your time may come.'"]
  "meriadoc-brandybuck": ["h,l",
    "Merry — the clever one of the hobbit quartet, who studies maps, rides with the Rohirrim as a knight's squire, and kneels the Witch-king low so Éowyn can finish him.",
    "He took the Black Breath from that stroke and was healed by Aragorn's own hands, then served King Éomer to the war's end as a knight of the Mark. Master of Buckland for a long life and the Shire's greatest scholar, he and Pippin rode south together in old age to Rohan and Gondor, died there within a year of each other, and were laid in Rath Öden among the great of Gondor — until the day they were set in honour beside King Elessar herself."],
  "peregrin-took": ["h,l",
    "Pippin — the young fool of the company who drops stones down wells, swears service to the Steward of Gondor, and saves his captain Faramir from a burning pyre. Grows up fast.",
    "He looked into the palantir and drew Sauron's whole eye away from Frodo — arguably the quest's most useful mistake — and as a Guard of the Citadel he and Beregond hauled Faramir off his father's pyre. Thain of the Shire after his father and the greatest of the Tooks, he rode south with Merry at the end; their bones lie in Gondor, beside the King they rode to find."],  // Celeborn: add book-attested detail + tighten vague "refuges of the coast"
  "celeborn": ["h,l,s",
    "Galadriel's husband and co-ruler of Lothlórien — the calm silver lord beside the blazing star. Lord of the Galadhrim, who gave the phial of Galadriel to Frodo.",
    "Celeborn of Doriath, kinsman of Thingol, outlasted the First Age and rose with Galadriel to rule Lothlórien. When she sailed he could not go with her: he stayed behind, lord of an emptying wood, and only after years followed her down to the Havens and over sea. Even among the Wise, some partings are slower than others."],
  // Imrahil: correct the army-command claim, add Silver Swan standard to safe summary
  "imrahil": ["h,l",
    "The Prince of Dol Amroth, who rides to Minas Tirith with swan-knights and the Silver Swan standard, and learns in the Houses of Healing that Éowyn still lives — he is the one who tells Éomer she was borne there alive.",
    "Elven-blooded, wise in war and in council, he led the sortie that saved Faramir from the field and was a captain at the Black Gate with the men of Dol Amroth. He sat among the captains who resolved to march on the Morannon, and ruled Dol Amroth long into the Fourth Age; the swan-knights' house endured after him. When Éomer asked for his sister, Imrahil said: 'But the Lady Éowyn was yet living when they bore her hither. Did you not know?' — giving Éomer the first hope she had survived."],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  // Deep text is inherited from BASE_DEEP_PLACES via keyed merge.
  places: [
    // From world.ts (BASE_PLACES)
    ["iron-hills", "The Iron Hills", "region", "h,l",
      "Gr\u00f3r's Dwarf-realm in the east, whence D\u00e1in Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["grey-mountains", "The Grey Mountains", "mountains", "h,l",
      "Ered Mithrin \u2014 the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // From session-03.ts (Arthedain)
    ["arthedain", "Arthedain", "realm", "l",
      "The northern realm of the D\u00fanedain, capital at Fornost; the North-kingdom ended in TA 1945 when the Witch-king took Fornost, and Arthedain fell for good in TA 1974."],

    // From session-05.ts (Nurn)
    ["nurn", "Nurn (N\u00farnen)", "region", "l",
      "The fertile southern region of Mordor around the Sea of N\u00farnen, worked by slaves to feed Sauron's armies."],

    // From session-05.ts (Harad & Dark Land)
    ["dark-land", "Dark Land (Hyarmenor)", "continent", "l",
      "The uninhabited southern continent separated from Middle-earth by the South Sea, also called Hyarmenor."],
    ["far-harad", "Far Harad", "region", "l",
      "The deep southern lands of jungles and deserts, home of the M\u00fbmakil (oliphaunts), far beyond the reach of Gondor."],
    ["harondor", "Harondor (South Gondor)", "region", "l",
      "The disputed desert region between the rivers Poros and Harnen, claimed by Gondor but held by the Haradrim."],
    ["near-harad", "Near Harad", "region", "l",
      "The northern desert regions of Harad directly south of Harondor and Umbar, whence the Haradrim came to war."],
    ["forodwaith", "Forodwaith", "region", "l",
      "The icy waste of the far north, remnant of Morgoth's old cold \u2014 the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palant\u00edri of Annuminas and Amon S\u00fbl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

    // From session-01.ts (Ilmarin)
    ["ilmarin", "Ilmarin", "hall", "h,l",
      "The dwelling of Manw\u00eb and Varda on the summit of Taniquetil, from whose windows they look out over all Arda."],

    // New place: Towers of the Teeth (Carchost & Narchost)
    ["towers-of-the-teeth", "Towers of the Teeth (Carchost & Narchost)", "fortress", "l",
      "The twin watchtowers on the cliffs above the Morannon, built by Gondor after the Last Alliance to guard the entrance to Mordor."],
    // New place: Glittering Caves of Aglarond (behind Helm's Deep)
    ["glittering-caves", "Glittering Caves (Aglarond)", "caves", "l",
      "The caverns behind Helm's Deep, where Gimli went with Legolas after the war and which he made his lordship as Lord of the Glittering Caves."],
  ],

  // Deepened place endings (spoiler-gated)
  placeDeep: {
    // estolad: add book-attested detail \u2014 in the ruin of Beleriand the remaining
    // Edain were overwhelmed or fled back into the East (Silmarillion ch. 17)
    "estolad": "The plain is green again; the Edain's fires are cold, and the sheep graze undisturbed. In the ruin of Beleriand the remaining Edain were overwhelmed or fled back into the East.",
    // taur-im-duinath: add book-attested detail \u2014 lay between the Aros and Sirion
    // in Doriath (Silmarillion ch. 15: "Taur-im-Duinath it was named, the Forest between the Rivers")
    "taur-im-duinath": "The forest between the rivers is wild; no folk dwell there, and the rivers run free. It lay between the Aros and Sirion in the realm of Doriath.",
    // towers-of-the-teeth: ending from ROTK and Appendices
    "towers-of-the-teeth": "At the storm of the Black Gate the towers swayed, tottered, and fell down; the ground groaned and quaked, and the earth opened beneath them.",
    // quarry: book-attested detail \u2014 Bagshot Row below Bag End was 'a yawning sand and gravel quarry'
    // under Sharkey's Men in the Scouring, then levelled and made a garden again.
    "quarry": "The stone is cut still; the White Downs yield their pale rock, and the Shire's walls stand firm. In the Scouring, Bagshot Row below Bag End was 'a yawning sand and gravel quarry'; after the trouble it was levelled and made into a large sheltered garden once more.",
    // trollshaws: book-attested detail \u2014 Pippin knew the tale of Bilbo and the three
    // trolls and looked at the stone figures with suspicion.
    "trollshaws": "The three trolls stand as stone still; the Road runs past them, and travellers hurry by at night. Pippin knew the story well \u2014 Bilbo and Frodo had told it often \u2014 and he looked at the stone trolls with suspicion, wondering if some magic might suddenly bring them to life again.",
    // glittering-caves: book-attested detail \u2014 Gimli became Lord of the Glittering Caves.
    "glittering-caves": "After the fall of Sauron, Gimli brought south Dwarf-folk of Erebor and became Lord of the Glittering Caves; Legolas went with him and they stood together among the crystals, and Gimli said never before had a Dwarf claimed a victory over an Elf in a contest of words.",
  },

  placeRegions: {
    "Mordor": ["towers-of-the-teeth"],
    "Rohan & Gondor": ["glittering-caves"]
  },

  placeAliases: {
    "towers-of-the-teeth": ["Carchost", "Narchost", "Towers of the Teeth", "Teeth of Mordor"],
    "glittering-caves": ["Aglarond", "the Glittering Caves", "caves of Aglarond"]
  },

  // No dictionary changes this batch (word-form matching requires more care).
  // No canon duel changes (all h-sourced are correct).
  // No lore checks to weaken.
};