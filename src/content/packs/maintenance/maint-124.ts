// Maintenance pack: book-attribution corrections (batch 11)
// Corpus-verified fixes for clear over-claims and under-claims.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-124",
  title: "Book-attribution corrections: batch 11",
  scope: "Fix character tags: thuringwethil (l→s), finduilas-of-dol-amroth (l,s→l), alatar (l→''), pallando (l→''), orome (s→l,s), varda (s→l,s). Fix place tags: grey-mountains (h,l→l), rhun (l,s→l), mount-gundabad (h,l→l), iron-hills (h,l→l). Fix dictionary: Arkenstone (h→h,l).",

  // ── Characters: copy full [books, desc, deep] ─────────────────────────
  characters: {
    // Thuringwethil: only in Silmarillion (as ThurIngwëthil), 0 hits in LOTR corpus
    "thuringwethil": ["s",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."],

    // Finduilas of Dol Amroth: Third Age character (Denethor's wife), only in LOTR
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."],

    // Alatar: Blue Wizard, only in Unfinished Tales (not in published Hobbit, LOTR, or Silmarillion)
    "alatar": ["",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."],

    // Pallando: Blue Wizard, only in Unfinished Tales (not in published Hobbit, LOTR, or Silmarillion)
    "pallando": ["",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    // Oromë: appears as Aldaron in LOTR (Galadriel's song, Fellowship II.8) and in LOTR appendices
    "orome": ["l,s",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromë nigh to Andúnië' (Akallabêth). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."],

    // Varda: invoked as Elbereth throughout LOTR
    "varda": ["l,s",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days."],
  },

  // ── Places: copy full PlaceRow [slug, name, type, books, description] ──
  places: [
    // Grey Mountains: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["grey-mountains", "The Grey Mountains", "mountains", "l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // Rhûn: 0 hits in Silmarillion; appears in LOTR (Fellowship, Return of the King)
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark, but from which came the forces that crushed King Ondoher and his sons."],

    // Mount Gundabad: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["mount-gundabad", "Mount Gundabad", "mountain", "l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // Iron Hills: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["iron-hills", "The Iron Hills", "region", "l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
  ],

  // Empty for other pack types
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},

  // ── Dictionary: copy full [word, gloss, origin, books] ────────────────
  dictionary: [
    // Arkenstone: appears in The Hobbit AND LOTR Appendix A (Durin's Folk)
    ["Arkenstone, the", "**The Arkenstone** — the Heart of the Mountain, the great white gem of Erebor, found by the Dwarves beneath the roots of the Lonely Mountain and taken by the Kings under the Mountain as the heart of their house: \"like a globe with a thousand facets; it shone like silver in the firelight, like water in the sun, like snow under the stars, like rain upon the Moon!\" (*The Hobbit*, \"A Warm Welcome\"). It is the most famous jewel in the later Third Age, and the only treasure of Erebor that fire could not burn.\n\n**Discovery and Nature**  \nThe Arkenstone was found in the deep lodes beneath Erebor, in the early days of the Kingdom under the Mountain (after TA 1999, when Thráin I founded the realm after the loss of Moria). The Dwarves delved \"beneath the roots of the Mountain\" and found it — a single gem of such size and perfection that it became the crown jewel of the Longbeards' wealth. Its light was inner and cold: it shone by its own radiance, not by reflection, and threw the colours of all other lights. The description in *The Hobbit* is exact: it was a globe, multifaceted, and its fire changed with the light that fell on it — silver in firelight, gold in sunlight, white as snow under starlight, pale as rain on the Moon. No other gem in Middle-earth is described in these terms.\n\n**The Name**  \n*Arkenstone* is not Dwarvish. The Dwarves' own Khuzdul name for it is never recorded; Appendix F notes that the Naugrim kept their language secret. The name we have is Old English *eorcanstān* (or *eorcenstān*), 'precious stone', 'chief stone', from *eorcnan* 'great, chief' + *stān* 'stone'. Tolkien uses the archaic English form as the \"teller's tongue\" — the language of the Red Book's translation, which renders the Common Speech into English. In the Red Book itself the Westron name is unrecorded; the Dwarves simply called it *the Heart of the Mountain* or *the King's Jewel*.\n\n**The Silmaril Parallel**  \nThe Arkenstone is a deliberate echo of the Silmarils, transposed from the Elder Days to the Third Age and from Elven craft to Dwarven finding. The correspondences are precise:\n\n* **Light of the Trees vs. light of the Mountain** — The Silmarils held the blended light of Telperion and Laurelin; the Arkenstone \"shone of its own radiance\" and \"caught and held\" every light that fell on it.\n* **Varda's hallowing vs. no hallowing** — Varda hallowed the Silmarils so that no mortal or evil hand could touch them unscathed; the Arkenstone had no such protection — Smaug lay on it, Bilbo carried it, Thorin held it, and it passed to Bard.\n* **The Oath of Fëanor vs. Thorin's dragon-sickness** — Fëanor swore to pursue the Silmarils \"till the world's end\"; Thorin's obsession with the Arkenstone drove him to the edge of war with his allies and was the final test of his kingship.\n* **Three jewels vs. one** — The Silmarils were three; the Arkenstone was unique.\n* **Fate** — One Silmaril went to the sky (Eärendil's star), one to the sea, one to the earth; the Arkenstone was buried with Thorin, returning to the Mountain whence it came.\n\nTolkien never made the parallel explicit in the published texts, but the structural resonance is unmistakable: the Arkenstone is the Third Age's diminished reflection of the Silmarils, a \"lesser light\" for a lesser age, found not made, and its tragedy is small and mortal where the Silmarils' was cosmic.\n\n**Thorin's Dragon-Sickness**  \nThe Arkenstone is the focal point of Thorin's corruption. The *Hobbit* describes it as \"the Arkenstone of my house ... worth more than a river of gold in itself\" — and the word *my* is telling. It was not merely a treasure; it was the symbol of his kingship, the validation of his line's right to the Mountain. When Smaug took Erebor, the Arkenstone was lost with the rest; its recovery became the measure of Thorin's restoration. The dragon-sickness (a recurring motif: Thrór's greed in Moria, Thráin's madness in Dol Guldur, Thorin's at Erebor) fixed on the Arkenstone because it was the one thing that could not be replaced, the one thing that made the hoard *theirs*.\n\n**Bilbo's Choice**  \nBilbo's taking of the Arkenstone is the moral center of *The Hobbit*. He finds it in Smaug's hall, hides it \"in his pocket\", and keeps it secret \"meaning to keep it as his promised fourteenth share\" — a contract-lawyer's reading of the agreement, and a hobbit's instinct for fairness. But when the siege comes and war looms, he chooses peace over loyalty: \"by night he carried it to the allied camp and gave it to Bard ... owning himself 'a burglar, but an honest one' and taking it as his price.\" The phrase is perfect: he steals from his friends to be honest with them. Thorin names him traitor, but the narrative does not; Gandalf calls it \"a good deed\" and the Elvenking returns it to be buried with Thorin. The Arkenstone thus becomes the instrument of eucatastrophe: the one selfless act that averts a battle of Dwarves, Men, and Elves, and makes the alliance against the goblins possible.\n\n**The Arkenstone and the Battle of Five Armies**  \nWithout the Arkenstone, the siege of Erebor would have ended in a three-way slaughter. Bard used it as leverage: \"I will give you the Arkenstone, and you will give us a fair share of the treasure.\" Thorin's refusal \"to ransom it with nothing\" brought the Dwarves of the Iron Hills marching; the goblins and wargs attacked; and the three armies united. The Arkenstone was the catalyst, not the cause — the cause was greed, and the cure was Bilbo's gift.\n\n**Burial and Final Rest**  \n\"The Arkenstone was laid upon his tomb, and Orcrist the Elvenking laid beside it.\" (\"The Clouds Burst\"). It returned to the dark of the Mountain, this time by choice, not by dragon's theft. The Elvenking's act — laying the Elvish sword beside the Dwarvish jewel — is the only reconciliation between the Elder races in the Third Age that does not involve the Ring. The Arkenstone's light, which once shone in the halls of the King under the Mountain, now shines in the dark of the tomb, \"for ever\" — or until the Dwarves return in the Fourth Age, when Durin VII is foretold to reopen Erebor.\n\n**What the Books Do Not Say**  \n* Whether the Arkenstone was a natural crystal or worked by Dwarven craft (the \"thousand facets\" suggest cutting, but its inner light is natural).\n* Its exact size (\"a globe\" — could be held in one hand, but Bilbo's pocket held it easily).\n* Whether it had any power beyond its beauty (it did not protect its bearer, did not heal, did not reveal hidden things).\n* The Dwarves' Khuzdul name for it.\n* Whether any other similar gems exist in the deep lodes of Erebor or the Iron Hills.\n* What became of it after the Fourth Age reopening (the books end with it on Thorin's tomb).\n\n**Full Source Citations**  \n* *The Hobbit*: \"A Warm Welcome\" (description), \"Inside Information\" (Bilbo finds it), \"The Gathering of the Clouds\" (Bilbo gives it to Bard), \"The Clouds Burst\" (Thorin's death and burial), \"The Return Journey\" (final mention).\n* *The Lord of the Rings*, Appendix A (\"Durin's Folk\") — history of the Kingdom under the Mountain.\n* *Unfinished Tales*, \"The Quest of Erebor\" — Gandalf's account of the planning.\n* Letters 144, 163 — Tolkien on the Arkenstone as a Silmaril-echo and on dragon-sickness.\n* *The Annotated Hobbit* (Douglas Anderson) — linguistic note on *eorcanstān*.", "Khuzdul", "h,l"],
  ],

  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};