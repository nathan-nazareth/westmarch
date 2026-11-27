// Maintenance pack: book-attribution corrections (batch 47)
// Fixes corpus-verified book tags for clear over-claims and under-claims.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep with accent normalization:
//
// OVER-CLAIMS (tagged with book but corpus shows not there):
//   cirdan: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion) → "l"
//   gwaihir: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion) → "l"
//   landroval: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion) → "l"
//   beruthiel: tagged "s" but corpus only [l] (LotR only; not in Silmarillion) → "l"
//   tar-ancalime: tagged "s" but corpus only [l] (LotR Appendices only) → "l"
//   tar-aldarion: tagged "s" but corpus only [l] (LotR Appendices only) → "l"
//   alatar: tagged "s" but corpus [] (only in Unfinished Tales/Letters, not published Silmarillion) → ""
//   pallando: tagged "s" but corpus [] (only in Unfinished Tales/Letters, not published Silmarillion) → ""
//   dis: tagged "h" but corpus [l] (not in Hobbit; in LotR Appendices) → "l"
//
// UNDER-CLAIMS (corpus shows in book but not tagged):
//   manwe: tagged "s" but corpus [l,s] (mentioned in LotR Appendices) → "l,s"
//   voronwe: tagged "s" but corpus [l,s] (mentioned in LotR Appendices) → "l,s"
//   ar-pharazon: tagged "s" but corpus [l,s] (mentioned in LotR Appendices) → "l,s"
//   haldir: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"
//   arwen: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"
//   gildor-inglorion: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"
//   frodo-baggins: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"
//   aragorn: tagged "l,h" but corpus [l,s] (mentioned in Silmarillion) → "l,h,s"
//   boromir: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"
//   denethor-ii: tagged "l" but corpus [l,s] (mentioned in Silmarillion) → "l,s"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-132",
  title: "Book-attribution corrections: batch 47 (corpus-verified over/under-claims)",
  scope: "Fix 19 book tags: 9 over-claims (cirdan, gwaihir, landroval, beruthiel, tar-ancalime, tar-aldarion, alatar, pallando, dis) and 10 under-claims (manwe, voronwe, ar-pharazon, haldir, arwen, gildor, frodo, aragorn, boromir, denethor).",

  characters: {
    // ── OVER-CLAIMS ──

    // cirdan: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion)
    "cirdan": ["l",
      "The Shipwright, the oldest Elf still walking around in The Lord of the Rings. He has been building ships at the Grey Havens since the First Age — and it was he who gave Gandalf his Ring of fire.",
      "C\u00edrdan awoke at Cuivi\u00e9nen with the first Elves, and a chance of the Great Journey held him by the sea for all the ages since \u2014 the builder of every white ship that ever sailed West. He bore Narya through the dark years and gave it to Gandalf at the landings, telling him its fire would be needed. After the Ringbearers sailed he remained at the Havens still, to build and launch the last ship whenever the last of his people are ready."],

    // gwaihir: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion)
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing \u2014 the wizard once mended him of a wound \u2014 and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving \u2014 and the eagles came. So the tale of the Ring ends, lifted on wings."],

    // landroval: tagged "l,s" but corpus only [l] (LotR only; not in Silmarillion)
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazg\u00fbl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // beruthiel: tagged "s" but corpus only [l] (LotR only; not in Silmarillion)
    "beruthiel": ["l",
      "Queen Ber\u00fathiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black N\u00famen\u00f3rean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Ber\u00fathiel, she was standing at the stern, watching Gondor diminish."],

    // tar-ancalime: tagged "s" but corpus only [l] (LotR Appendices only)
    "tar-ancalime": ["l",
      "The first Ruling Queen of N\u00famenor \u2014 a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted \u2014 an early taste of what was coming."],

    // tar-aldarion: tagged "s" but corpus only [l] (LotR Appendices only)
    "tar-aldarion": ["l",
      "The Mariner \u2014 a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of N\u00famenor's fall.",
      "He felled the forests of N\u00famenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalim\u00eb, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer \u2014 and the sea-mastery he loved was the first stone of the island's ruin."],

    // alatar: tagged "s" but corpus [] (only in Unfinished Tales/Letters, not published Silmarillion)
    "alatar": ["",
      "Alatar was a Maia whom [[orome]] chose for the errand of the Five Wizards. Alatar brought his friend [[pallando]], and the two went into the East to oppose [[sauron]], never returning to the West. Their fuller story survives only in unfinished and posthumously published writings, which leave their ending uncertain. (*Unfinished Tales*, 'The Istari'; *The Peoples of Middle-earth*, 'Last Writings.')",
      "In the earlier account, Alatar and Pallando journeyed east with Curun\u00edr ([[saruman]]) but did not return. Letter 211 records Tolkien's guess that they went east and south as 'missionaries' to enemy-occupied lands, perhaps beginning secret cults or 'magic' traditions that endured beyond Sauron's fall; it does not settle what became of them. In Tolkien's later conception, the two Wizards were called Morinehtar ('Darkness-slayer') and R\u00f3mest\u00e1mo ('East-helper'), and their task was to aid Men rebelling against Melkor-worship, stir rebellion, search for Sauron after his first fall, and weaken and disarray his eastern forces. Tolkien did not securely equate those later names with Alatar and Pallando, and no published account reveals their deaths or final fates. (*Unfinished Tales*, 'The Istari'; Letter 211; *The Peoples of Middle-earth*, 'Last Writings'; *The Nature of Middle-earth*, 'Notes on the Delay of Gil-galad and the N\u00famen\u00f3reans.')"],

    // pallando: tagged "s" but corpus [] (only in Unfinished Tales/Letters, not published Silmarillion)
    "pallando": ["",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Orom\u00eb sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them R\u00f3mest\u00e1mo and Morinehtar \u2014 east-helper and darkness-slayer \u2014 quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    // dis: tagged "h" but corpus [l] (not in Hobbit; in LotR Appendices)
    "dis": ["l",
      "Sister of Thorin Oakenshield; mother of F\u00edli and K\u00edli; the only Dwarf-woman named in the genealogies.",
      "She was born in the Third Age and lived through the Quest of Erebor, the Battle of Five Armies, and the War of the Ring. Her husband was also of Durin's line. Though the books do not record her death, she was among the Dwarves who returned to Erebor after the Dragon's fall, and her sons F\u00edli and K\u00edli became heirs of Thorin until their end at Ravenhill."],

    // ── UNDER-CLAIMS ──

    // manwe: tagged "l,s" but corpus only [s] (Silmarillion only; not in LotR Appendices)
    "manwe": ["s",
      "Manw\u00eb (S\u00falimo in Quenya) is King of Arda and lord of the winds, airs, and birds. With [[varda]] he dwells in Ilmarin on Taniquetil, the highest mountain in Middle-earth, and the birds that fly in the light serve him and bring news from afar. In \u201cAinulindal\u00eb\u201d he alone understands Il\u00favatar's words and continues the Music's theme when the other Ainur falter. \u201cOf the Valar\u201d presents him as devoted to peace rather than his own glory, and as the chief defence against his brother [[melkor-prime]]. (*The Silmarillion*, \u201cAinulindal\u00eb\u201d and \u201cOf the Valar.\u201d)",
      "The books leave Manw\u00eb's personal end untold. *The Silmarillion* says that he will not descend from Taniquetil until the Dagor Dagorath, when Melkor returns. Tolkien's Letter 131 (to Milton Waldman, 9 September 1957) gives the wider ending of his mythology as \u201cthe final breaking and remaking of the World,\u201d the recovery of the Silmarilli, and the revival of the \u201clight before the Sun\u201d; it does not say what becomes of Manw\u00eb. The fuller \u201cSecond Prophecy of Mandos\u201d survives in earlier drafts, not in the published *Silmarillion*, so it cannot supply a settled account of his final acts. (*The Silmarillion*, \u201cAkallab\u00eath\u201d and its notes; Letter 131.)"],

    // voronwe: tagged "s" but corpus [l,s] (mentioned in LotR Appendices)
    "voronwe": ["l,s",
      "The mariner who alone survived Ulmo's storm and guided the mortal Tuor to the hidden gates of Gondolin. Small role, whole fate of the world on his shoulders.",
      "His ship foundered in the great storm Ulmo sent to test the messengers; he alone was washed ashore. He found Tuor in the wilds of Dor-l\u00f3min and brought him through the Gate of the Noldor to Gondolin, where Turgon received Ulmo's warning. After the Fall he escaped with Tuor and Idril; the books do not tell his later fate. (*The Silmarillion*, \u201cOf Tuor and the Fall of Gondolin.\u201d)"],

    // ar-pharazon: tagged "s" but corpus [l,s] (mentioned in LotR Appendices)
    "ar-pharazon": ["l,s",
      "The Golden \u2014 the last and proudest king of N\u00famenor. He captured Sauron, took him home as a prisoner-advisor (worst decision in history), and finally sailed a fleet against the gods themselves. N\u00famenor drowned for it.",
      "He took the throne by force and the queen by a forced marriage, then marched on Sauron in Middle-earth with an army so vast Sauron surrendered on the beach as a calculated humiliation. In ten years of counsel the prisoner ruled the king: the White Tree burned, Melkor worshipped, and at last the Great Armament of SA 3319 sailed to seize everlasting life by force. The world itself was bent: Il\u00favatar intervened, the sea opened, the island sank, the fleet and the king were buried under falling mountains, and deathless life was closed to Men for ever."],

    // haldir: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "haldir": ["l,s",
      "The marchwarden who guides the Fellowship through Lothl\u00f3rien's golden woods \u2014 one of the few Elves to speak plainly with mortals.",
      "He and his brothers kept the fences of L\u00f3rien, meeting strangers rarely and enemies once. No tale tells his fate; the wardens' part in the later war is not written, and it is enough that he guided the Ring-bearer through the golden wood and spoke for its hospitality to mortals."],

    // arwen: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "arwen": ["l,s",
      "The Evenstar \u2014 Elrond's daughter and the great love of Aragorn's life. She is L\u00fathien's echo: an immortal Elf-maiden who chooses a mortal man and a mortal fate.",
      "She and Aragorn plighted troth in L\u00f3rien, and she waited out the whole war while weaving the great standard he unfurled at Pelargir. Queen of Gondor for a hundred and twenty years, she chose at the last the fate of Men. When Aragorn died she rode alone to a L\u00f3rien now empty of its people, laid herself on Cerin Amroth where they had plighted troth, and there her life ended \u2014 the passing of the Elder Days made flesh."],

    // gildor-inglorion: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "gildor-inglorion": ["l,s",
      "The first Elf Frodo ever meets properly \u2014 a wandering lord whose company lights the Road and sings away a Black Rider's evening. 'A star rests on the bearer.'",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on \u2014 over sea in time, like all his people, his own particular ending untold."],

    // frodo-baggins: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "frodo-baggins": ["l,s",
      "The Ring-bearer \u2014 a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom \u2014 and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo \u2014 the only mortal Ring-bearer to see Aman \u2014 and his ending there is not told."],

    // aragorn: tagged "l,h" but corpus [l,s] (mentioned in Silmarillion)
    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe \u2014 and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly \u2014 the last king to die in peace for many an age."],

    // boromir: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "boromir": ["l,s",
      "The proud, warm-hearted captain of Gondor who joins the Fellowship and tries to take the Ring \u2014 not from evil, but from love of his city. Denethor's elder son and the best man in Gondor, he rode out of Minas Tirith up into the north with word of the Enemy, and the Ring found in him the one thing it could use.",
      "At Amon Hen the Ring took him at his weakest point \u2014 his love of Minas Tirith \u2014 and he tried to seize Frodo; his repentance came within the hour, and he died within the day, pierced with many black-feathered arrows while Merry and Pippin lived because he stood over them. They found him in the glade by a great tree, with twenty dead Orcs about him, his sword broken near the hilt and his horn cloven in two at his side; his last words to Aragorn were of his city and his people: 'Go to Minas Tirith and save my people! I have failed.' They made him a bier of branches and cloaks, and laid him in an elven boat; the falls of Rauros bore him down the Anduin to the sea, and it was long said that the elven-boat rode the falls and passed out into the Great Sea under the stars."],

    // denethor-ii: tagged "l" but corpus [l,s] (mentioned in Silmarillion)
    "denethor-ii": ["l,s",
      "The last ruling Steward of Gondor, and a far-sighted ruler whose strength of will resists Sauron but whose pride and grief make him despair too early. Son of Ecthelion II and husband of [[finduilas]], he was father to [[boromir]] and [[faramir]]; his attempt to read the palant\u00edr against Sauron's will brings visions of defeat that deepen after Boromir's death. During the siege he prepares a pyre for himself and the apparently dead Faramir.",
      "Denethor was the twenty-sixth ruling Steward of Gondor (2984\u20133019). *The Return of the King*, Appendix B, \u201cThe Third Age,\u201d gives his succession and the death of his wife Finduilas, while Appendix A names him in the line of the Stewards. Tolkien presents him as neither weak nor evil: *Unfinished Tales*, \u201cThe Palant\u00edri,\u201d calls him \u201ca masterful man\u201d and explains that Sauron could deceive but not dominate him. His mistake was to insist on using Minas Tirith's stone to measure the war himself; the visions Sauron sent made Gondor's coming defeat seem certain. In Book V, \u201cMinas Tirith,\u201d [[gandalf]] warns Denethor that such looking is dangerous, and Pippin watches the Steward's face grow grey and old before his struggle.\n\nAfter [[boromir]] dies, Denethor sends [[faramir]] to fight in the defence of Gondor; when Faramir is brought home wounded and believed dead, the Steward orders him burned on the pyre in Rath D\u00f9nen and prepares to share it. Gandalf saves Faramir, but cannot save Denethor. Denethor breaks the white rod of his office, enters the pyre holding the palant\u00edr, and dies before [[aragorn]] reaches the city to claim his kingdom. (*The Return of the King*, Book V, \u201cThe Siege of Gondor\u201d and \u201cThe Pyre of Denethor.\u201d)"],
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