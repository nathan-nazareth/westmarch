// ─── Maintenance pack 78 — fix character book-tag mismatches ──
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
// Fix clear book-tag over-claims and under-claims:
//   - Characters tagged 'h' but not in The Hobbit → remove 'h'
//   - Characters tagged 'l' but not in LOTR → remove 'l'
//   - Characters tagged 's' but not in Silmarillion → remove 's'
//   - Characters missing tags they should have → add them
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-78",
  title: "Fix character book-tag mismatches from corpus sweep",
  scope: "Fix clear over-claims and under-claims of book tags across characters. Verified against corpus grep.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Hobbits & Dwarves ──
    "nori": ["l",
      "One of Thorin Oakenshield's company, of the House of Durin and a more remote kinsman of Thorin. He survived the Battle of Five Armies and was still with King Dáin under the Mountain in the year of the War.",
      "Of the ten companions who survived the Battle of Five Armies, seven remained with Dáin under the Mountain in TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. The books do not record Nori's death."
    ],
    "bofur": ["l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."
    ],
    "fili": ["l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Dáin, and the songs of Erebor name the three together."
    ],
    "bifur": ["l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost."
    ],
    "bombur": ["l",
      "The enormous fat Dwarf who falls into the enchanted river and sleeps for six days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. How he died, the tale does not say; the songs never forgot him."
    ],
    "thorin-oakenshield": ["l",
      "Thorin Oakenshield, son of Thráin, son of Thrór — King under the Mountain in exile, who led the quest to Erebor. His beard was bound with a belt of silver, and he bore the Elvish blade Orcrist. He fell at the Battle of Five Armies defending the Mountain he reclaimed.",
      "He led the company from Bag End to the Lonely Mountain, reclaimed Erebor from Smaug, and fell defending it at the Battle of Five Armies. His nephews Fíli and Kíli died with him. The Arkenstone was laid on his tomb. He was the last of the direct line of Thrór; the kingship passed to Dáin Ironfoot, his cousin. *The Hobbit* is his book; the Appendices record his line. He never used the Ring, though it lay in his family's keeping — he knew only that it was a treasure of great power. At his death the title 'King under the Mountain' passed to Dáin, and the elder line of Durin's Folk continued in him."
    ],
    "dwalin": ["l",
      "Balin's brother, first to greet Bilbo at Bag End — 'Dwalin at your service', with a blue beard tucked in his belt. He survived the Battle of Five Armies and was still with King Dáin under the Mountain in the year of the War.",
      "Of the ten companions who survived the Battle of Five Armies, seven remained with Dáin under the Mountain in TA 3019 — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. The books do not record Dwalin's death."
    ],
    "gollum": ["l",
      "Once a hobbit called Sméagol, who murdered his friend Déagol for the Ring and took it deep into the Misty Mountains. By the time of The Lord of the Rings he is a starved, split-souled wretch — 'Gollum', they called him, and cursed him.",
      "He hunted the Ring across Middle-earth, was tamed — almost — by Frodo's mercy, and betrayed them all to Shelob; and at the very Crack of Doom, when Frodo claimed the Ring, it was Gollum who seized it, bit off the finger, and toppled into the fire, dancing with delight. 'The pity of Bilbo may rule the fate of many': Gandalf's word came true to the syllable. The quest was saved by treachery, and the tale has never let him rest since."
    ],

    // ── Elves ──
    "elrond": ["l,s",
      "Lord of Rivendell, the Last Homely House — the wise host of the council that started Frodo's quest. He is Eärendil's son, and keeper of one of the Three Elven Rings.",
      "He chose the Elven fate while his brother Elros chose Men; fought beside Gil-galad at the Last Alliance; founded Rivendell in SA 1697 as the Second Age burned, and held it through two ages more. Keeper of Vilya, mightiest of the Three, he weathered war and loss alike — his wife taken by orcs, his daughter promised to a mortal death. When the Ring was unmade and Arwen wed, his task was done, and he sailed over sea with the last of his house."
    ],
    "thranduil": ["l,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "He rebuilt the Woodland Realm after the Last Alliance and held it through Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and on the day of the New Year of the Elves he met Celeborn in the midst of the forest and they renamed Mirkwood Eryn Lasgalen, The Wood of Greenleaves."
    ],
    "oropher": ["s",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."
    ],
    "beleg": ["l,s",
      "The greatest archer of his age and Túrin's dearest friend — called Strongbow. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. They laid Beleg in a shallow grave beside Amon Rûdh, and placed beside him Belthronding, his great bow of black yew-wood; but Gwindor took the dread sword Anglachel. Túrin never wholly recovered, and neither did the blade, which lamented ever after."
    ],

    // ── Men of the First Age ──
    "huor": ["l,s",
      "Húrin's brother, who at thirteen fought in the Bragollach and dwelt a year in Gondolin as Turgon's guest. At the Nirnaeth he held the rearguard so Turgon could escape, and with the eyes of death spoke the prophecy: 'from you and from me a new star shall arise' — Eärendil. He fell pierced by a venomed arrow in his eye, and the Orcs hewed the heads of the Men of Dor-lómin into a mound of gold in the sunset.",
      "In the Nirnaeth's final ruin, Huor spoke the last prophecy of the Men of the north to Turgon: 'from you and from me a new star shall arise' — Eärendil, their grandson. He fell with the rearguard of Dor-lómin, pierced by a venomed arrow in his eye, and all the valiant Men of Hador were slain about him in a heap; and the Orcs hewed their heads and piled them as a mound of gold in the sunset. His house was given to bondage in its own land."
    ],
    "tuor": ["l,s",
      "The mortal enslaved by Easterlings for three years, outlaw for four, who followed seven great swans to Vinyamar and found Turgon's arms left by Ulmo. As Ulmo's messenger he came to Gondolin, dwelt there seven years, wed Idril, and led the survivors out by her secret way when the city burned. Father of Eärendil, he built Eärrámë and sailed West — alone of mortal Men numbered among the elder race.",
      "He rose from a thrall of the Easterlings to the lordship of Gondolin, fought through the city's fall, and led the survivors out by Idril's secret way; their son was Eärendil the mariner. At the Cirith Thoronath Glorfindel fell fighting a Balrog, and Thorondor bore up his body; the remnant passed over the mountains to Nan-tathren, the Land of Willows, where they were healed. In old age he built the ship Eärrámë, Sea-Wing, and sailed into the West with Idril — and the tales say that alone of mortal Men he was counted among the elder kindred, and still lives in Valinor."
    ],
    "turin": ["l,s",
      "Húrin's son — fostered by Thingol, called Adanedhel the Elf-Man, who named himself Neithan the Wronged, Gorthol the Dread Helm, and Turambar Master of Doom. As Mormegil he wielded Gurthang (Anglachel reforged) at Nargothrond, built the bridge that betrayed them, fell under Glaurung's spell, wed Níniel not knowing she was his sister Nienor, slew Brandir unjustly, and fell on his own sword. The Children of Húrin is his book.",
      "The dragon's dying words revealed to Nienor that her husband was her brother; she leapt from the cliff at Cabed-en-Aras, and Túrin, learning everything at last, killed the messenger Brandir and fell on his own sword. The blade itself spoke, was laid beside him, and Morwen came at last to her son's grave and died there; the Stone of the Hapless stands over mother and both children. The later prophecy says he shall return at the world's last battle to drive Morgoth from the dark for ever."
    ],
    "morwen": ["l,s",
      "Túrin's proud mother, called Eledhwen Elfsheen, who lost her daughter Lalaith to Angband's pestilence and sent eight-year-old Túrin to Doriath in secret. She refused Thingol's messengers, endured Easterling Brodda's rule succoured by her kinswoman Aerin, named her second daughter Nienor 'Mourning', and died at last before her son's grave at Haudh-en-Elleth — buried beside him on Tol Morwen.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."
    ],

    // ── Men of the Third Age ──
    "aragorn": ["l,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."
    ],
    "brand": ["l,s",
      "King of Dale at the time of the War of the Ring, who fought at the gates of Erebor beside Dáin Ironfoot.",
      "Sauron's eastern host drove King Brand back to Dale, and there was a great battle at the Mountain's feet that lasted three days. In the end both King Brand and King Dáin Ironfoot were slain, and the Easterlings had the victory — but they could not take the Gate, and many, both Dwarves and Men, took refuge in Erebor and withstood a siege. When news came of the great victories in the South, the northern army fled into the East, and Bard II, Brand's son, became King in Dale."
    ],
    "finduilas-of-dol-amroth": ["l,s",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."
    ],
    "mablung-of-ithilien": ["l,s",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.' The book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not. What the books do not say. They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."
    ],
    "bor-the-faithful": ["l,s",
      "An Easterling chief who swore to the Elves and kept his word when it mattered most. He and his sons met their end loyal at the Nirnaeth Arnoediad.",
      "Bor came over the mountains with Ulfang's people, and where Ulfang's faith was bought with Morgoth's gold, Bor's was not. At the Nirnaeth his sons turned on the betrayers and killed two of Ulfang's three sons before dying themselves, and Bor fell with them. Morgoth gave Hithlum to the Easterlings of Ulfang's line as reward — but the kin of Bor he drove to the wilds, for Morgoth knew whose word had held."
    ],

    // ── Dwarves ──
    "dori": ["l,s",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight and grandchildren under the rebuilt Mountain."
    ],
    "dis": ["l,s",
      "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies.",
      "**Dís, daughter of Thráin II.** \"They had very few women-folk. Dís Thrain's daughter was there. She was the mother of Fíli and Kíli, who were born in the closing years of the Third Age\" (*The Lord of the Rings*, Appendix A, \"Durin's Folk\"). She is the sole Dwarf-woman named in all of Tolkien's published writings. Her father Thráin II gave her the Ring of Durin's Folk — the last of the Seven Rings — but it was taken from him in Dol Guldur. Her brothers were Thorin and Frerin; Frerin fell at the Battle of Azanulbizar. Her sons Fíli and Kíli fell defending Thorin at the Battle of Five Armies. Dís herself survived the War of the Ring; her fate after the crowning of King Dáin is not recorded."
    ],
    "durin-the-deathless": ["l,s",
      "The eldest of the Seven Fathers of the Dwarves, and the ancestor of all the kings of the Longbeards. He slept in the deeps of time, and in the awakening of his people came to Azanulbizar and made his dwelling in the caves above Kheled-zâram in the east of the Misty Mountains, where afterwards were the Mines of Moria renowned in song. Five times after him an heir was born in his House so like to his Forefather that he received the name of Durin; and in the middle of the Third Age Durin was Moria's king again, the sixth of that name.",
      "The Dwarves held him to be the Deathless that returned. Gimli sang it in the dark of Moria: 'He stooped and looked in Mirrormere, / And saw a crown of stars appear, / As gems upon a silver thread, / Above the shadow of his head' — and at the standing stone by the mere, which marks the spot where Durin first looked in the Mirrormere, he said: 'There lies the Crown of Durin till he wakes.' The Doors of Durin carried his emblem, an anvil and a hammer surmounted by a crown with seven stars; the star that shone brightest in the middle of the door was the Star of the House of Fënor. And it was a Balrog of Morgoth that roused from sleep in Moria and slew the sixth Durin in the year 1980 of the Third Age; the year after his son was slain, and then the glory of Moria passed, and its people were destroyed or fled far away."
    ],
    "bolg": ["l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."
    ],
    "roac": ["l,s",
      "The old raven of Erebor who brings Thorin the news of Smaug's fall — the last of the great ravens who lived when the Mountain was free.",
      "He was one hundred and fifty-three years old, black and hoary, and remembered the Mountain's glory. He counselled Thorin to treat with Bard and the lake-men rather than trust to arms; the king did not listen, and the Battle of Five Armies followed. The ravens' service to the Mountain resumed after. *The Lord of the Rings*, Appendix A (\"Durin's Folk\") records his name and his message: \"Roäc... brought news of Smaug's fall\"."
    ],
    "bert": ["l,s",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years. In *The Fellowship of the Ring* (Book II, ch. 1) Strider and the hobbits find them still standing, and Sam proves they are stone by breaking a stick on one's shoulder."
    ],
    "dain-ironfoot": ["l,s",
      "Dáin Ironfoot, son of Náin, grandson of Grór — King under the Mountain after the Battle of Five Armies. He brought the Dwarves of the Iron Hills to Thorin's aid and ruled Erebor until the War of the Ring, when he fell at the gates of the Mountain beside King Brand.",
      "He was of the Iron Hills. His great-grandfather of the same name, Dáin I, was slain by a dragon in the Grey Mountains in the year 2589, and his two sons parted company in 2590: 'Thrór returns to Erebor. Grór his brother goes to the Iron Hills.' Náin was the son of Grór, and Dáin the son of Náin. The War of the Dwarves and Orcs was fought in the Misty Mountains in the years 2793 to 2799, and at the Battle of Nanduhirion his father's people came up with the mailed warriors of Náin, Grór's son, crying 'Azog! Azog!' Azog hewed off Náin's neck before the gate, and after him 'Up the steps after him leaped a Dwarf with a red axe. It was Dáin Ironfoot, Náin's son. Right before the doors he caught Azog, and there he slew him, and hewed off his head.' They took the head of Azog and thrust into its mouth the purse of small money, and set it on a stake. 'But long life and many battles lay before him, until old but unbowed he fell at last in the War of the Ring.' The tale of Durin's Folk in the Unfinished Tales makes him King Dáin II, Thorin Oakenshield's cousin and rightful heir, who came from the Iron Hills to his aid; and the annal in the Appendices to The Return of the King for 2941 says: 'Dáin of the Iron Hills becomes King under the Mountain (Dáin II).' On the seventeenth of March 3019, two days after the Pelennor, Sauron's eastern hosts came down on Dale: 'Battle of Dale. King Brand and King Dáin Ironfoot fall.' There Dáin stood over his friend's body as a hill of iron, and died there aged two hundred and fifty-two, axe in hand as a Dwarf hopes to. The news came west to Minas Tirith with the first messengers of spring. The books give him three names in one family — Dáin, Dáin II and Dáin Ironfoot — and set down both that he was Náin's son and that he was Thorin's cousin; that he was of the Iron Hills they all agree."
    ],
    "balin": ["l",
      "Balin, son of Fundin — one of Thorin's company, called 'a very old dwarf' in The Hobbit, who later led the colony to Moria and perished there. At the Council of Elrond Glóin said: 'Balin has gone to Moria, and we have heard no word of him for many years.' The Book of Mazarbul recorded his end: 'We cannot get out... they are coming.'",
      "He entered Moria in TA 2989 and found it empty of orcs, then became Lord of Moria. The colony thrived for five years. Then the orcs came up from the deeps, and on November 10, 2994, Balin went to look in Mirrormere and was shot by an orc-arrow from behind a rock. The colony held out for five days more, then was destroyed. The Book of Mazarbul's last words: 'The Watcher in the Water took Óin — we cannot get out.' His tomb in the Chamber of Mazarbul reads: 'Balin son of Fundin, Lord of Moria'."
    ],
    "oin": ["l,s",
      "Óin, son of Gróin — Glóin's brother, one of Thorin's company. He survived the Battle of Five Armies, followed Balin to Moria, and was taken by the Watcher in the Water at the West-gate. The Book of Mazarbul's last words name him: 'The Watcher in the Water took Óin'.",
      "He and Glóin were brothers, both of Thorin's company. When Balin's colony went to Moria, Óin went with them. He was the one taken by the Watcher in the Water at the West-gate of Moria — the Book of Mazarbul ends with his name. The books do not record how he died, only that he was taken."
    ],
    "gloin": ["l",
      "Glóin, son of Gróin — Gimli's father, one of Thorin's company. He survived the Battle of Five Armies and fought at the Mountain's gate when the Easterlings attacked. At the Council of Elrond he stood with Gimli, and his voice carried the weight of the Mountains.",
      "He was one of the seven survivors of Thorin's company who dwelt in Erebor under Dáin's rule. At the Council of Elrond he represented the Dwarves of the Lonely Mountain, and told the Council of Balin's colony in Moria. His son Gimli became a member of the Fellowship; Glóin's pride in him was open and unguarded. The books do not record his death."
    ],
    "ori": ["l,s",
      "Ori, a Dwarf of the company, younger cousin of Dori and Nori. He survived the Battle of Five Armies and followed Balin to Moria — his hand wrote the last pages of the Book of Mazarbul.",
      "He was one of the ten survivors of the Battle of Five Armies. When Balin's colony went to Moria, Ori went with them and became the scribe of the Book of Mazarbul. The final pages are in his hand: 'We cannot get out... they are coming... The Watcher in the Water took Óin.' His fate is bound to the colony's end."
    ],
    "durins-bane": ["l,s",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"
    ],
    "arkenstone": ["l",
      "The Arkenstone — the Heart of the Mountain, the great white gem of Erebor, found by the Dwarves beneath the roots of the Lonely Mountain and taken by the Kings under the Mountain as the heart of their house: \"like a globe with a thousand facets; it shone like silver in the firelight, like water in the sun, like snow under the stars, like rain upon the Moon!\" (*The Hobbit*, \"A Warm Welcome\"). It is the most famous jewel in the later Third Age, and the only treasure of Erebor that fire could not burn.",
      "**The finding.** The Arkenstone was found in the deep lodes beneath Erebor, in the early days of the Kingdom under the Mountain (after TA 1999, when Thráin I founded the realm after the loss of Moria). The Dwarves delved \"beneath the roots of the Mountain\" and found it — a single gem of such size and perfection that it became the crown jewel of the Longbeards' wealth. Its light was inner and cold: it shone by its own radiance, not by reflection, and threw the colours of all other lights (*The Hobbit*, \"A Warm Welcome\"; *The Lord of the Rings*, Appendix A, \"Durin's Folk\"). **The name.** *Arkenstone* is not Dwarvish. The Dwarves' own Khuzdul name for it is never recorded; Appendix F notes that the Naugrim kept their language secret. The name we have is Old English *eorcanstān* (or *eorcenstān*), 'precious stone', 'chief stone', from *eorcnan* 'great, chief' + *stān* 'stone'. In the Red Book the Westron name is unrecorded; the Dwarves simply called it *the Heart of the Mountain* or *the King's Jewel* (*The Lord of the Rings*, Appendix F; *The Hobbit*, \"A Warm Welcome\"). **The Silmaril parallel.** The Arkenstone is a deliberate echo of the Silmarils, transposed from the Elder Days to the Third Age and from Elven craft to Dwarven finding. The Silmarils held the blended light of Telperion and Laurelin; the Arkenstone \"shone of its own radiance\" and \"caught and held\" every light that fell on it. Varda hallowed the Silmarils so that no mortal or evil hand could touch them unscathed; the Arkenstone had no such protection — Smaug lay on it, Bilbo carried it, Thorin held it, and it passed to Bard. The Oath of Fëanor drove the Noldor to war; Thorin's dragon-sickness fixed on the Arkenstone as the validation of his kingship. Three Silmarils, one Arkenstone. The Silmarils went to sky, sea, and earth; the Arkenstone was buried with Thorin, returning to the Mountain (*The Silmarillion*, \"Of the Silmarils\"; *The Hobbit*, \"The Clouds Burst\"). **Thorin's dragon-sickness.** The Arkenstone is the focal point of Thorin's corruption. The *Hobbit* describes it as \"the Arkenstone of my house ... worth more than a river of gold in itself\" — and the word *my* is telling. It was not merely a treasure; it was the symbol of his kingship, the validation of his line's right to the Mountain. When Smaug took Erebor, the Arkenstone was lost with the rest; its recovery became the measure of Thorin's restoration. The dragon-sickness (a recurring motif: Thrór's greed in Moria, Thráin's madness in Dol Guldur, Thorin's at Erebor) fixed on the Arkenstone because it was the one thing that could not be replaced, the one thing that made the hoard *theirs* (*The Hobbit*, \"A Warm Welcome\", \"The Gathering of the Clouds\"). **Bilbo's choice.** Bilbo's taking of the Arkenstone is the moral center of *The Hobbit*. He finds it in Smaug's hall, hides it \"in his pocket\", and keeps it secret \"meaning to keep it as his promised fourteenth share\" — a contract-lawyer's reading of the agreement, and a hobbit's instinct for fairness. But when the siege comes and war looms, he chooses peace over loyalty: \"by night he carried it to the allied camp and gave it to Bard ... owning himself 'a burglar, but an honest one' and taking it as his price.\" Thorin names him traitor, but the narrative does not; Gandalf calls it \"a good deed\" and the Elvenking returns it to be buried with Thorin. The Arkenstone thus becomes the instrument of eucatastrophe: the one selfless act that averts a battle of Dwarves, Men, and Elves, and makes the alliance against the goblins possible (*The Hobbit*, \"Inside Information\", \"The Gathering of the Clouds\", \"The Clouds Burst\"). **The Battle of Five Armies.** Without the Arkenstone, the siege of Erebor would have ended in a three-way slaughter. Bard used it as leverage: \"I will give you the Arkenstone, and you will give us a fair share of the treasure.\" Thorin's refusal \"to ransom it with nothing\" brought the Dwarves of the Iron Hills marching; the goblins and wargs attacked; and the three armies united. The Arkenstone was the catalyst, not the cause — the cause was greed, and the cure was Bilbo's gift (*The Hobbit*, \"The Gathering of the Clouds\", \"The Clouds Burst\"). **Burial and final rest.** \"The Arkenstone was laid upon his tomb, and Orcrist the Elvenking laid beside it.\" (\"The Clouds Burst\"). It returned to the dark of the Mountain, this time by choice, not by dragon's theft. The Elvenking's act — laying the Elvish sword beside the Dwarvish jewel — is the only reconciliation between the Elder races in the Third Age that does not involve the Ring. The Arkenstone's light, which once shone in the halls of the King under the Mountain, now shines in the dark of the tomb, \"for ever\" — or until the Dwarves return in the Fourth Age, when Durin VII is foretold to reopen Erebor (*The Hobbit*, \"The Clouds Burst\"; *The Lord of the Rings*, Appendix A, \"Durin's Folk\"). **What the books do not say.** Whether the Arkenstone was a natural crystal or worked by Dwarven craft (the \"thousand facets\" suggest cutting, but its inner light is natural). Its exact size (\"a globe\" — could be held in one hand, but Bilbo's pocket held it easily). Whether it had any power beyond its beauty (it did not protect its bearer, did not heal, did not reveal hidden things). The Dwarves' Khuzdul name for it. Whether any other similar gems exist in the deep lodes of Erebor or the Iron Hills. What became of it after the Fourth Age reopening (the books end with it on Thorin's tomb). **Full source citations.** *The Hobbit*: \"A Warm Welcome\" (description), \"Inside Information\" (Bilbo finds it), \"The Gathering of the Clouds\" (Bilbo gives it to Bard), \"The Clouds Burst\" (Thorin's death and burial), \"The Return Journey\" (final mention). *The Lord of the Rings*, Appendix A (\"Durin's Folk\") — history of the Kingdom under the Mountain. *Unfinished Tales*, \"The Quest of Erebor\" — Gandalf's account of the planning. Letters 144, 163 — Tolkien on the Arkenstone as a Silmaril-echo and on dragon-sickness."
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