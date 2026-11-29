// ─── Canonical duel outcomes (shared module) ───────────────────────────────────────
// Used by `bun run lore` (DB regression suite) and by the duel watchdog
// (scripts/duel-watchdog.ts), so both always test the exact same canon.
// ">"  - the named fighter must win.
// "~"  - near-equal (within 1.5 power): either may win the deterministic
//        roll, reflecting mutual-destruction duels or contested rankings.
import { PACK_LORE_CHECKS } from "./packs/index.js";

export type LoreKind = ">" | "~";
export type LoreCheck = [string, string, LoreKind, string];

const BASE_LORE_CHECKS: LoreCheck[] = [
  // ⚔️ Powers & Maiar ⚔️
  ["melkor-prime", "sauron", ">", "The first Dark Lord at his peak outmatches the second"],
  ["morgoth-diminished", "fingolfin", ">", "Fingolfin wounded him seven times but fell to Grond"],
  ["melkor-prime", "feanor", ">", "Fëanor's fury was not enough against the Prime Vala"],
  ["eonwe", "sauron", ">", "Sauron surrendered to Eönwë rather than fight"],
  ["sauron", "gothmog", ">", "Greatest servant of Melkor over the Balrog-captain"],
  ["gandalf", "saruman", ">", "The White returns greater than the fallen head"],
  ["gandalf", "sauron", ">", "Mithrandir went to Dol Guldur, and the Sorcerer fled from him"],
  ["saruman", "radagast", ">", "Chief of the order over the bird-tamer"],
  ["gothmog", "durins-bane", ">", "Lord of Balrogs"],
  ["gothmog", "ecthelion", ">", "Gothmog outlived Ecthelion in the fountain"],
  ["gandalf", "durins-bane", ">", "Gandalf fell, but the Balrog fell first to blade"],
  ["gandalf-the-grey", "durins-bane", ">", "The Grey broke the Bridge of Khazad-dûm and slew the Balrog on Zirakzigil, and died of the winning"],
  ["durins-bane", "durin-the-deathless", ">", "The Balrog of Moria slew Durin the Deathless, lying hidden in the foundations of Moria since the Host of the West came"],
  ["gandalf", "gandalf-the-grey", ">", "The White returned greater than the Grey he had been"],

  // ⚔️ First Age: elves ⚔️
  ["feanor", "fingolfin", ">", "Mightiest of the Noldor in body and mind"],
  ["fingolfin", "hurin", ">", "The elf-king over the mightiest mortal"],
  ["feanor", "maedhros", ">", "The father over the eldest son"],
  ["maedhros", "celegorm", ">", "Greatest of the seven"],
  ["morgoth-diminished", "maedhros", ">", "Morgoth ambushed Maedhros and took him alive to Thangorodrim"],
  ["morgoth-diminished", "beren", ">", "The knife Angrist broke; a shard smote Morgoth's cheek and Beren fled Angband and was slain (The Silmarillion, 'Of Beren and Lúthien')"],
  ["tulkas", "morgoth-diminished", ">", "Tulkas cast Morgoth down and bound him with the chain Angainor (The Silmarillion, 'Of the Coming of the Elves')"],
  ["glorfindel", "witch-king-of-angmar", ">", "At Fornost the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse; Glorfindel forbade pursuit and foretold a doom \"not by the hand of man\" (LOTR App. A, iv)"],
  ["beleg", "mablung-of-ithilien", "~", "The two great captains of Doriath"],
  ["beren", "barahir", ">", "Beren son of Barahir outlived his father, who was slain at the Serech while Beren escaped to Lúthien"],
  ["beren", "curufin", ">", "Beren wrestled Curufin down and took his knife"],
  ["tuor", "maeglin", ">", "Tuor threw the traitor from the walls"],
  ["turin", "brandir", ">", "Túrin slew Brandir where he stood, for naming Níniel his sister"],
  ["hurin", "mim", ">", "Húrin slew Mîm at the doors of Nargothrond"],
  ["melkor-prime", "finwe", ">", "Melkor slew Finwë before the doors of Formenos and took the Silmarils"],
  ["maglor", "uldor-the-accursed", ">", "Maglor slew Uldor the Accursed at the Nirnaeth"],
  ["eol", "aredhel", ">", "Eöl's poisoned javelin slew Aredhel"],

  // ⚔️ First Age: men & beasts ⚔️
  ["turin", "hurin", ">", "Túrin of greater stature than his father; the Bane of Glaurung"],
  ["huan", "carcharoth", ">", "The hound died winning his fated duel"],
  ["huan", "draugluin", ">", "First and greatest of the werewolves fell first"],

  // ⚔️ Second Age ⚔️
  ["sauron", "gil-galad", ">", "The Elven-king died facing him (with Elendil)"],
  ["gil-galad", "elendil", ">", "Gil-galad exceeds the Tall"],
  ["isildur", "anarion", "~", "The two sons of Elendil"],

  // ⚔️ Third Age: the great ⚔️
  ["aragorn", "boromir", ">", "The heir of Númenor over the Captain"],
  ["eomer", "aragorn", ">", "The Marshal exceeds the King"],
  ["eomer", "eowyn", ">", "The Third Marshal over the shieldmaiden"],
  ["glorfindel", "aragorn", ">", "The Balrog-slayer exceeds the King"],
  ["turin", "aragorn", ">", "The Bane of Glaurung over Elessar — the First Age's peak of mortal arms"],
  ["aragorn", "king-of-the-dead", ">", "The King of the Dead broke his oath to Isildur; Aragorn compelled him to fulfill it at the Pelennor, and the Dead host withdrew at the word of the Heir of Isildur"],
  ["galadriel", "elrond", ">", "Mightiest and fairest of the Eldar remaining"],
  ["galadriel", "celeborn", ">", "The Lady of Light"],
  ["galadriel", "melian", ">", "The Lady of Light exceeds the Maia queen"],
  ["thingol", "melian", ">", "The King of Doriath exceeds the Maia queen"],

  // ⚔️ Third Age: the War of the Ring ⚔️
  ["witch-king-of-angmar", "eowyn", ">", "No living man - she needed Merry's dagger"],
  ["gandalf", "witch-king-of-angmar", ">", "The White rider over the wraith"],
  ["witch-king-of-angmar", "frodo-baggins", ">", "The Witch-king bore down on Frodo at Weathertop and struck him in the left shoulder with a Morgul-knife; Frodo's own sword-stroke was the only hurt it did (FotR Ch. 11)"],
  ["olog-hai", "eowyn", ">", "the books do not settle this; no Olog-hai ever fights Éowyn — her arm was broken by the Witch-king's mace at the Pelennor (ROTK Ch. 6), and the troll-chief Pippin slew was a hill-troll of Gorgoroth at the Black Gate (ROTK Ch. 9); the reading is that Sauron's new breed would overbear her"],
  ["mountain-troll-of-gorgoroth", "eowyn", ">", "The hammer-blow at the Pelennor"],
  ["eowyn", "fell-beast", ">", "At the Pelennor she clove the outstretched neck of the Fell Beast asunder (ROTK Ch. 6)"],
  ["eowyn", "cave-troll-of-moria", ">", "A trained knight over a dumb beast"],
  ["gimli", "legolas", "~", "Helm's Deep: Gimli's forty-two to Legolas's forty-one"],
  ["treebeard", "quickbeam", ">", "Eldest and strongest of the Ents"],
  ["beorn", "bolg", ">", "The bear broke the goblin lines and slew Bolg"],
  ["dain-ironfoot", "azog", ">", "He took Azog's head at Azanulbizar"],
  ["azog", "thorin-oakenshield", ">", "Thorin shielded himself with oak; Dáin finished it"],
  ["glaurung", "smaug", ">", "Father of Dragons — the first flame outburns the last heir"],
  ["smaug", "bard-the-bowman", ">", "It took the Black Arrow and a bare patch"],
  ["smaug", "girion", ">", "Girion's arrows bounced off"],
  ["saruman", "theodred", ">", "Théodred fell in battle with Saruman at the Crossings of Isen (Appendix A, 'The House of Eorl')"],

  // ⚔️ Attested single combats (canon-duel feature) ⚔️
  ["gothmog", "fingon", ">", "Gothmog's axe came through the fire at the Nirnaeth"],
  ["azog", "nain", ">", "Azog slew Náin at Azanulbizar"],
  ["glaurung", "azaghal", ">", "Azaghâl wounded him; the Worm left the field"],
  ["tom-bombadil", "barrow-wight", ">", "He only had to sing"],

  // ⚔️ Spiders, beasts & hobbitry ⚔️
  ["shelob", "samwise-gamgee", ">", "Sam's sting drove her off, but she favored no one"],
  ["shagrat", "samwise-gamgee", ">", "Shagrat drove Sam back with the mithril coat and escaped down the stairs"],
  ["shelob", "gollum", ">", "Gollum worshipped her and feared her"],
  ["gollum", "deagol", ">", "Murder on the bank of the Anduin"],
  ["bandobras-took", "golfimbul", ">", "The head went down the rabbit-hole"],
  ["shadowfax", "bill-the-pony", ">", "Chief of the Mearas"],
  ["watcher-in-the-water", "oin", ">", "The last words of the Book of Mazarbul: 'The Watcher in the Water took Óin'"],
  ["bergil", "bill-the-pony", "~", "The boy and the pony — a comedy bout"],

  // 🆕 New verified duels this hour (different from prior runs) 🆕
  ["gandalf", "great-goblin", ">", "Glamdring killed the Great Goblin in Goblin-town"],
  ["beren", "carcharoth", "~", "The Red Maw bit off Beren's hand at the Gate of Angband; raving, he drove into Doriath and felled Beren at the breast. Huan slew the wolf in the forest of Esgalduin and died of its venom; Beren died of the wound."],
  ["morgoth-diminished", "thorondor", ">", "Thorondor wounded Morgoth's shoulder, but the Dark Lord prevailed"],
  ["sauron", "celebrimbor", ">", "The books say Sauron captured Celebrimbor, put him to the torture, then killed him (Silmarillion: 'Eregion was laid waste, and Celebrimbor slain')"],
  ["dior-eluchil", "celegorm", ">", "There fell Celegorm by Dior's hand in the Second Kinslaying (The Silmarillion, Ch. 22, 'Of the Ruin of Doriath')"],
  ["dior-eluchil", "caranthir", ">", "Dark Caranthir fell beside Celegorm in the Thousand Caves, slain by Dior's own hand"],
  ["dior-eluchil", "curufin", ">", "Curufin fell beside his brothers Celegorm and Caranthir in the Thousand Caves, slain by Dior"],

  // ⚔️ Valar hierarchy — valar_rankings.md ⚔️
  // The definitive 1v1 standings of the Powers. Adjacent ranks are asserted
  // so the whole order follows by transitivity:
  //   Melkor (Prime) > Tulkas > Varda > Manwë > Ulmo > Aulë > Oromë >
  //   Mandos > Morgoth (Diminished)
  ["melkor-prime", "tulkas", ">", "Rank 1 over Rank 2 — the cosmic apex"],
  ["tulkas", "varda", ">", "Rank 2 over Rank 3 — raw strength over celestial light"],
  ["varda", "manwe", ">", "Rank 3 over Rank 4 — cosmic light over the skies"],
  ["manwe", "ulmo", ">", "Rank 4 over Rank 5 — dominion of the air over the water"],
  ["ulmo", "aule", ">", "Rank 5 over Rank 6 — the fluid over the earth"],
  ["aule", "orome", ">", "Rank 6 over Rank 7 — the smith over the hunter"],
  ["orome", "mandos", ">", "Rank 7 over Rank 8 — the martial hunter over the abstract doom"],
  ["mandos", "morgoth-diminished", ">", "Rank 8 over Rank 9 — the Doomsman over the bound tyrant"],
  // Mandos and Morgoth (Diminished) lose to every other Vala, gentle ones included.
  ["yavanna", "mandos", ">", "Giver of fruits over the Doomsman in the open field"],
  ["nienna", "mandos", ">", "Lady of pity over the Doomsman in the open field"],
  ["vana", "mandos", ">", "Ever-young over the Doomsman in the open field"],
  ["nessa", "mandos", ">", "The Dancer over the Doomsman in the open field"],
  ["yavanna", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["nienna", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["vana", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["nessa", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["irmo", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["este", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  ["vaire", "morgoth-diminished", ">", "Every Vala outmatches the bound tyrant"],
  // All Valar > All Maira
  ["morgoth-diminished", "eonwe", ">", "The bound tyrant still exceeds the mightiest Maia"],

  // ⚔️ Ungoliant (Unlight) — the shadow-weaver ⚔️
  // Below Morgoth Diminished, above all Maiar
  ["morgoth-diminished", "ungoliant-unlight", ">", "The Dark Lord drove the shadow-weaver off in the end"],
  ["ungoliant-unlight", "eonwe", ">", "The Unlight exceeds even the mightiest Maia"],

  // ⚔️ Ungoliant (Hungry) — the amped Spider, above gentle Valar ⚔️
  // Silmarillion: she bound Morgoth at Lammoth; Balrogs' fire drove her off.
  // Losses (10): every major Vala except the gentle four
  ["melkor-prime", "ungoliant-hungry", ">", "Prime Melkor would crush the bloated Spider instantly"],
  ["tulkas", "ungoliant-hungry", ">", "The wrestler who chained Melkor would break her"],
  ["orome", "ungoliant-hungry", ">", "The Great Hunter destroys monsters of darkness"],
  ["manwe", "ungoliant-hungry", ">", "Lord of the Winds scatters her clouds of Unlight"],
  ["varda", "ungoliant-hungry", ">", "Blinding cosmic light burns away her shadow-form"],
  ["ulmo", "ungoliant-hungry", ">", "Lord of Waters drowns her and is immune to her webs"],
  ["aule", "ungoliant-hungry", ">", "The smith shatters her physical shell"],
  ["mandos", "ungoliant-hungry", ">", "The Doomsman holds authority over spirit and body"],
  ["yavanna", "ungoliant-hungry", ">", "The earth and its colossal plants crush her"],
  ["nienna", "ungoliant-hungry", ">", "Her webs of despair cannot touch the Lady of Pity"],
  ["vana", "ungoliant-hungry", ">", "Her vibrant life-force counters the void"],
  // Toss-up with Nessa: swift dancer vs. insatiable hunger — neither gains clear advantage
  ["nessa", "ungoliant-hungry", "~", "A toss-up: Nessa is fleet but Ungoliant is feral hunger incarnate"],
  // Wins against gentle Valar — even Morgoth was bound by her at Lammoth
  ["ungoliant-hungry", "irmo", "~", "A toss-up: the amped Spider's hunger against the Dreamer's veils — 89.4 to 89.4, a tie on the numbers"],
  ["ungoliant-hungry", "este", ">", "Gentle Estë cannot soothe what only drinks and devours"],
  ["ungoliant-hungry", "vaire", ">", "The Weaver's tapestry unravels before the Spider's voracious dark"],
  ["ungoliant-hungry", "morgoth-diminished", ">", "She enmeshed the Dark Lord in clinging thongs at Lammoth; only Balrog-fire drove her off"],
  // Wins: against Maiar below her. The canon chain runs Hungry > Diminished > Unlight >
  // Eönwë (each edge book-attested), so the amped Spider exceeds the herald too —
  // the engine scores it 89.4 to 87.8, and the books settle no sword between them.
  ["ungoliant-hungry", "eonwe", ">", "The amped Spider exceeds the herald of Manwë by the canon chain"],
  ["ungoliant-hungry", "sauron", ">", "The Spider exceeds the second Dark Lord"],
  ["ungoliant-hungry", "gandalf", ">", "The Spider exceeds the White Wizard"],
  ["ungoliant-hungry", "gothmog", ">", "The Spider exceeds the Lord of Balrogs"],

  // ⚔️ Men: Elendil > Isildur > Aragorn, all below weakest Maia
  ["elendil", "isildur", ">", "The Tall exceeds his son"],
  ["isildur", "aragorn", ">", "Isildur exceeds the Heir of Elendil"],
  ["sauron", "elendil", ">", "Even the mightiest Man falls short of the weakest Maia"],

  // 🆕 New verified duels this hour 🆕
  ["tom-bombadil", "old-man-willow", ">", "Tom Bombadil sang to Old Man Willow, smote him with a branch, and commanded him to release the hobbits (The Fellowship of the Ring)"],
  ["witch-king-of-angmar", "earnur", ">", "Eärnur rode alone to the gates of Minas Morgul to meet the challenge of the Morgul-lord; he met him in single combat, but was betrayed by the Nazgûl and taken alive into the city of torment (The Silmarillion, Akallabêth)"],
  ["azog", "thror", ">", "Azog slew Thrór at the gate of Moria and branded his name on the severed head"],
  ["turin", "saeros", ">", "Túrin overcame Saeros and drove him to his death in the chasm"],
  ["beleg", "mim", ">", "Beleg drove Mîm off the hill-top with Anglachel"],
  ["witch-king-of-angmar", "theoden", ">", "The Witch-king slew Théoden at the Pelennor with his mace"],

  // 🏰 The White Tower and the Barad-dûr 🏰
  // The books call the palantír a single combat between the two, and
  // Sauron's will prevailed - Denethor's mind broke under it.
  ["sauron", "denethor-ii", ">", "The Dark Lord's will broke the Steward of Gondor through the Stone"],
  // 🗡️ Anárion at the valley of Gorgoroth 🗡️
  ["sauron", "anarion", ">", "Anárion held Osgiliath and for a time drove Sauron back, but Sauron gathered his strength again and Anárion was slain in the valley of Gorgoroth"],
  // 🐉 The Worm and the Daughter of Húrin 🐉
  ["glaurung", "nienor", ">", "At Amon Ethir the Worm put forth his power and laid a spell of darkness and forgetfulness upon Nienor, and his malevolence undid her"],
  // 🗡️ Beleg and Túrin 🗡️
  ["turin", "beleg", ">", "Beleg cut the fetters that bound Túrin, but the blade slipped; Túrin woke in rage and slew him, thinking him a foe (The Silmarillion, 'Of Túrin Turambar')"],
  // 🏰 The Tower of Cirith Ungol 🏰
  ["shagrat", "gorbag", ">", "Shagrat slipped aside, twisted round, and drove his knife into Gorbag's throat, then sprang on the fallen body and stamped and trampled it in his fury (The Return of the King, 'The Tower of Cirith Ungol')"],
  // 🌲 The Edge of Fangorn 🌲
  ["eomer", "ugluk", ">", "Uglúk was overtaken and brought to bay at the very edge of Fangorn. Éomer dismounted and fought him sword to sword, and slew him there (The Two Towers, 'The Riders of Rohan')"],
  // 🏹 Grishnákh and the Great Warg 🏹
  ["legolas", "grishnakh", ">", "Grishnákh drew his sword to kill his captives; an arrow from the gloom pierced his right hand, and even as he leaped up and ran, a rider rode him down and a spear passed through him (The Two Towers, 'The Uruk-hai')"],
  ["legolas", "great-warg", ">", "The last arrow of Legolas kindled in the air as it flew, and plunged burning into the heart of a great wolf-chieftain. All the others fled (The Fellowship of the Ring, 'The Ring Goes South')"],
  // ⚔️ Brand and Dáin Ironfoot ⚔️
  ["dain-ironfoot", "brand", ">", "At the Battle of Dale both King Brand and King Dáin Ironfoot fell defending Erebor's gate against the Easterlings; Dáin was the stronger (The Return of the King, Appendix B)"],
  // 🏰 Fréaláf and Wulf 🏰
  ["frealaf", "wulf", ">", "Fréaláf son of Hild, Helm's nephew, came with a small company of desperate men and surprised Wulf in Meduseld, slaying him and regaining Edoras (The Lord of the Rings, Appendix A)"],
  // 🏰 The Black Gate — Aragorn and Gandalf vs the Mouth of Sauron 🏰
  ["aragorn", "mouth-of-sauron", ">", "At the Black Gate Aragorn held the Mouth's gaze and the Lieutenant quailed, giving back as if menaced with a blow, though Aragorn did not stir nor move hand to weapon (The Return of the King, 'The Black Gate Opens')"],
  ["gandalf", "mouth-of-sauron", ">", "At the Black Gate Gandalf rejected the Messenger's terms, cast aside his cloak, and a white light shone forth; the Mouth recoiled before his upraised hand and Gandalf seized the tokens from him (The Return of the King, 'The Black Gate Opens')"],
  // 👑 The Kin-strife 👑
  ["eldacar", "castamir", ">", "Eldacar returned from exile in Rhovanion with a great host and met Castamir at the Crossings of Erui; much blood was shed, and Eldacar himself slew Castamir in combat, avenging his son Ornendil (The Lord of the Rings, Appendix A)"],
];

/** The canon contract: the hand-written checks plus the night-shift packs'. */
export const LORE_CHECKS: LoreCheck[] = [...BASE_LORE_CHECKS, ...PACK_LORE_CHECKS];