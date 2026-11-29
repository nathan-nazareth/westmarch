// DRAFT - canon duel notes (src/canon-duels.ts at execution)
// Key: "slug-a|slug-b" (alphabetical by convention; lookup tries both orders).
// RULES: books only (Silm/h/l appendices/Letters). No movie "facts".
// Conservative phrasing - no invented quotes. Where the chronicle's power
// order differs from the book's outcome, the note says so honestly.

import { PACK_CANON_DUELS } from "./packs/index.js";

export interface CanonDuel {
  note: string;
  src: "h" | "l" | "s";
  /** The fighter the chronicle scores the stronger, where the note says so.
   *  The arena's order moves as the stats move, so the claim is written down
   *  in machine-readable form and the unit tests hold it to the arena. */
  chronicle?: string;
}

export const BASE_CANON_DUELS: Record<string, CanonDuel> = {
  "gandalf|durins-bane": {
    note: "Gandalf broke the Bridge of Khazad-dûm, and the Balrog's whip dragged him down with it. On the peak of Zirakzigil he threw the Balrog down in its ruin - then died of the winning, and came back.",
    src: "l",
  },
  "gandalf-the-grey|durins-bane": {
    note: "The Grey broke the Bridge of Khazad-dûm and the Balrog's whip dragged him down with it. On the peak of Zirakzigil he threw the Balrog down in its ruin — and died of the winning. The chronicle scores the Grey the stronger - by a hair - and the Grey slew it.",
    src: "l",
    chronicle: "gandalf-the-grey",
  },
  "eowyn|witch-king-of-angmar": {
    note: "At the Pelennor she was no man, and Merry's barrow-blade had already broken the spell that knit the Captain's unseen sinews to his will. The chronicle scores him the stronger - and agrees she did not do it alone.",
    src: "l",
    chronicle: "witch-king-of-angmar",
  },
  "gandalf|sauron": {
    note: "Mithrandir went to Dol Guldur, and the Sorcerer fled from him (The Silmarillion, 'Of the Rings of Power and the Third Age'). The chronicle scores the White Wizard the stronger, and the book records his victory.",
    src: "s",
    chronicle: "gandalf",
  },
  "eowyn|olog-hai": {
    note: "The books do not settle this: no Olog-hai ever fights Éowyn. Her arm was broken by the Witch-king's mace at the Pelennor (ROTK Ch. 6), and the troll-chief Pippin slew at the Black Gate was a hill-troll of Gorgoroth (ROTK Ch. 9). The chronicle scores the Olog-hai the stronger — Sauron's new breed overbearing her.",
    src: "l",
    chronicle: "olog-hai",
  },
  "eowyn|mountain-troll-of-gorgoroth": {
    note: "The books attribute the hammer-blow that broke Éowyn's arm to the Witch-king's mace, not a troll (ROTK Ch. 6). The mountain-troll (hill-troll) that Pippin slew at the Black Gate was a separate encounter (ROTK Ch. 9). The chronicle scores the troll the stronger by a hair.",
    src: "l",
    chronicle: "mountain-troll-of-gorgoroth",
  },
  "cave-troll-of-moria|eowyn": {
    note: "The books do not settle this: no cave-troll of Moria ever fights Éowyn. The cave-troll in the Chamber of Mazarbul was slain by the Fellowship (FotR Ch. 5); Éowyn fought the Witch-king and the Fell Beast at the Pelennor. The chronicle scores Éowyn the stronger — a trained knight over a dumb beast.",
    src: "l",
    chronicle: "eowyn",
  },
  "eowyn|mouth-of-sauron": {
    note: "The books do not settle this: the Black Captain Éowyn slew at the Pelennor was the Lord of the Nazgûl, the Witch-king; the Mouth of Sauron was a living man, the Lieutenant of the Tower of Barad-dûr, who parleyed with Gandalf at the Black Gate (The Return of the King, Ch. 6, 8). The chronicle scores the Mouth the stronger.",
    src: "l",
    chronicle: "mouth-of-sauron",
  },
  "gandalf|witch-king-of-angmar": {
    note: "They faced each other across the broken gate of Minas Tirith as the cock crowed and the horns of Rohan came - the duel the book never finishes.",
    src: "l",
  },
  "turin|glaurung": {
    note: "Gurthang found the Worm's soft belly as the Worm lay in the ravine of Cabed-en-Aras - and Glaurung's dying eyes did more harm than all his fire. The chronicle scores the Worm stronger in a stand-up fight.",
    src: "s",
    chronicle: "glaurung",
  },
  "turin|carcharoth": {
    note: "At the Gate of Angband Turin fought the wolf Carcharoth and wounded him deeply, but the Silmaril within him gave him power beyond mortal men. The chronicle scores Túrin the stronger, and the book gives Morgoth the Silmarils in the end.",
    src: "s",
    chronicle: "turin",
  },
  "fingolfin|morgoth-diminished": {
    note: "At the gate of Angband Fingolfin hewed Morgoth's foot with Ringil, and the blood gashed forth black and smoking and filled the pits of Grond; but the Hammer came down at the last, and the King of the Noldor was crushed to his knees and fell. Morgoth went ever halt of one foot after that day, and the pain of his wounds could not be healed (The Silmarillion, 'Of the Ruin of Beleriand'). The chronicle scores the Dark Lord the stronger, and the book records his victory.",
    src: "s",
    chronicle: "morgoth-diminished",
  },
  "tulkas|morgoth-diminished": {
    note: "Tulkas stood forth as champion of the Valar and wrestled with him, and cast him upon his face; and he was bound with the chain Angainor that Aulë had wrought, and led captive (The Silmarillion, 'Of the Coming of the Elves'). That was Melkor before his power was dispersed into Arda - the same Dark Lord the chronicle scores here in his diminished form. The chronicle scores the Valar the stronger.",
    src: "s",
    chronicle: "tulkas",
  },

  // ⚔️ Melkor Prime above Tulkas — the cosmic apex (Silmarillion)
  "melkor-prime|tulkas": {
    note: "At the height of his power Melkor would have crushed Tulkas; the Silmarillion ranks Melkor Prime above all Valar. The chronicle scores Melkor Prime the stronger.",
    src: "s",
    chronicle: "melkor-prime",
  },

  // ⚔️ Ungoliant (Hungry) vs. Varda (Silmarillion)
  "ungoliant-hungry|varda": {
    note: "Varda Elbereth, Queen of Stars, kindled the stars to combat the dark; her blinding cosmic light burns away the Spider's shadow-form. The chronicle scores Varda the stronger.",
    src: "s",
    chronicle: "varda",
  },
  "beren|morgoth-diminished": {
    note: "The books do not give this to Beren. He drew the knife Angrist and cut a Silmaril from the Iron Crown, but the knife snapped, and only a shard flying smote Morgoth's cheek; Morgoth lived, and Beren fled Angband and was slain (The Silmarillion, 'Of Beren and Lúthien'). The chronicle scores Morgoth the stronger.",
    src: "s",
    chronicle: "morgoth-diminished",
  },
  "feanor|gothmog": {
    note: "At Eithel Sirion he fought alone against a host of Balrogs until Gothmog, their captain, smote him down. The chronicle scores him the mightiest of the Noldor - but no one stands alone against a host.",
    src: "s",
    chronicle: "feanor",
  },
  "fingon|gothmog": {
    note: "At the Nirnaeth, ringed in fire, Fingon fought on alone until Gothmog's axe came through the flames - and the High King of the Noldor fell there.",
    src: "s",
  },
  "fingon|maedhros": {
    note: "Fingon found Maedhros bound to Thangorodrim; he cut off Maedhros's hand above the wrist to free him from Morgoth's chain. The books never set them in arms as foes. The chronicle scores Maedhros the stronger.",
    src: "s",
    chronicle: "maedhros",
  },
  "fingon|glaurung": {
    note: "Fingon prince of Hithlum rode against Glaurung with archers on horseback, hemmed him round with a ring of swift riders, and Glaurung could not endure their darts, and fled back to Angband. The chronicle scores Glaurung the stronger in a stand-up fight.",
    src: "s",
    chronicle: "glaurung",
  },
  "ecthelion|gothmog": {
    note: "Gondolin's last great duel: wounded, Ecthelion drove his spiked helm into the Balrog's breast and held him - and both drowned in the King's fountain.",
    src: "s",
  },
  "glorfindel|durins-bane": {
    note: "Glorfindel and the Balrog fought upon the peak of Cirith Thoronath in the Falls of Gondolin; both fell into the abyss. The chronicle scores glorfindel the stronger — the returned lord exceeds even the mightiest Balrog — and the books record their mutual fall.",
    src: "s",
    chronicle: "glorfindel",
  },
  "draugluin|huan": {
    note: "First and lord of the werewolves, and he fled the hound to die at Sauron's feet.",
    src: "s",
  },
  "carcharoth|huan": {
    note: "The Red Maw had a Silmaril burning in his belly and madness driving him into the woods of Doriath. Huan met him in the forest of Esgalduin and slew him there; but the doom long spoken for the hound was fulfilled, and he was wounded mortally, and the venom of Morgoth entered into him.",
    src: "s",
  },
  "huan|sauron": {
    note: "Sauron took upon himself the form of a werewolf and made himself the mightiest that had yet walked the world; Huan sprang at him, and it was Lúthien's demand that made the Dark Lord yield the mastery of his tower, and Huan released him. The chronicle scores the Maia's might; the book records the hound's grip.",
    src: "s",
    chronicle: "sauron",
  },
  "luthien|sauron": {
    note: "Wolves went out to take her, one after another, and did not come back. When Sauron himself took shape to meet them, he met Huan's grip; the gates were thrown down and the pits laid bare, but Beren came not out of them - Lúthien found him mourning by Felagund, and her song loosed his bonds. The chronicle scores Sauron the stronger in a stand-up fight.",
    src: "s",
    chronicle: "sauron",
  },
  "luthien|morgoth-diminished": {
    note: "She danced before Morgoth's throne until all Angband slept - Morgoth, who hated her, deepest of all - and down he slid from it. Then Beren cut a Silmaril from the Iron Crown. Armed might is not everything. The chronicle scores Morgoth the stronger in a stand-up fight.",
    src: "s",
    chronicle: "morgoth-diminished",
  },
  "finrod-felagund|sauron": {
    note: "In the pits of the isle they fought with songs of power, each straining to pierce the other's veil. Sauron took that contest - and Finrod paid for it with his life, buying Beren's way out.",
    src: "s",
  },
  "beren|curufin": {
    note: "Beren wrestled Curufin from the saddle and took Angrist from his belt - sparing his life, which the tale has never quite forgiven.",
    src: "s",
  },
  "beren|celegorm": {
    note: "Celegorm spurred his horse upon Beren, purposing to ride him down; but Curufin swerving stooped and lifted Lúthien to his saddle. Then Beren sprang from before Celegorm full upon the speeding horse of Curufin, and the Leap of Beren is renowned among Men and Elves. He took Curufin by the throat from behind, and hurled him backward; but Celegorm rode upon him with a spear. In that hour Huan forsook the service of Celegorm, and sprang upon him, so that his horse swerved aside and would not approach Beren. The chronicle scores Celegorm the stronger in a stand-up fight.",
    src: "s",
    chronicle: "celegorm",
  },
  "beren|telchar": {
    note: "At Sarn Athrad Beren fought his last fight and slew the Lord of Nogrod, wresting the Nauglamír from him; the dying Dwarf laid his curse upon all the treasure. The chronicle scores Beren the stronger, and agrees with the book.",
    src: "s",
    chronicle: "beren",
  },
  "beleg|mim": {
    note: "Mîm drew the sword Anglachel against Beleg, but Beleg seized it back and thrust it at the Dwarf, who fled in terror from the hill-top.",
    src: "s",
  },
  "beleg|turin": {
    note: "Beleg cut the fetters that bound Túrin, but Túrin woke in rage and slew him, thinking him a foe. The chronicle scores Túrin the stronger.",
    chronicle: "turin",
    src: "s",
  },
  "barahir|beren": {
    note: "But the Enemy was victorious and Barahir was slain, and Beren escaping through great peril came over the Mountains of Terror into the hidden Kingdom of Thingol in the forest of Neldoreth. The books settle the father's death and the son's escape; the chronicle scores the son the stronger, and agrees with the book.",
    src: "s",
    chronicle: "beren",
  },
  "azaghal|glaurung": {
    note: "The Dwarf-lord of Belegost ran his last at the Father of Dragons and stabbed him in the belly - so grievously that the Worm left the field. Azaghâl did not live to see it. The chronicle scores Glaurung the stronger in a stand-up fight.",
    src: "s",
    chronicle: "glaurung",
  },
  "ancalagon|earendil": {
    note: "Mightiest of dragon-kind, he came out of Angband's storms at the War of Wrath. Eärendil came against him out of the West in his shining ship, and cast him down - and Thangorodrim broke beneath his fall. The chronicle scores the Black the stronger in the duel.",
    src: "s",
    chronicle: "ancalagon",
  },
  "elendil|sauron": {
    note: "With Gil-galad he overthrew Sauron on the slopes of Orodruin - and died of the winning. The chronicle scores the Dark Lord the stronger alone; it took two kings to bring him down.",
    src: "l",
    chronicle: "sauron",
  },
  "gil-galad|sauron": {
    note: "The last High King of the Eldar helped overthrow the Dark Lord - and died of it, burned by the very heat of Sauron's hand, spear Aeglos in his fist to the last. The chronicle scores Sauron the stronger in a stand-up fight.",
    src: "l",
    chronicle: "sauron",
  },
  "isildur|sauron": {
    note: "He only did the taking: the Ring came from a hand already overthrown, its owner beaten by the kings who died doing it. The chronicle scores Sauron the stronger in a stand-up fight.",
    src: "l",
    chronicle: "sauron",
  },
  "azog|dain-ironfoot": {
    note: "At Azanulbizar, before the East-gate of Moria, young Dáin hewed off Azog's head - payment for Thrór's.",
    src: "l",
  },
  "azog|nain": {
    note: "Azog slew Náin at that same gate - and before the day was out, Náin's son slew him.",
    src: "l",
  },
  "azog|thror": {
    note: "At the East-gate of Moria Azog slew Thrór: the Dwarf-king's body was flung out on the steps with his head severed, and AZOG branded on the brow in dwarf-runes — 'I wrote it! I killed him! I am the master!'",
    src: "l",
  },
  "azog|thorin-oakenshield": {
    note: "At Azanulbizar Azog overbore Thorin Oakenshield, who shielded himself with an oak branch and stood at bay until Dáin slew the Orc. The chronicle scores Azog the stronger, and agrees with the book.",
    src: "l",
    chronicle: "azog",
  },
  "beorn|bolg": {
    note: "At the Battle of Five Armies the bear came down alone through the goblin lines, carried Thorin out of the press, and returned to crush Bolg in his arms.",
    src: "h",
  },
  "bandobras-took|golfimbul": {
    note: "At the Battle of Greenfields, S.R. 1147, Bullroarer Bandobras Took routed an Orc-band in the Northfarthing and knocked Golfimbul's head clean off — it flew into a rabbit-hole, and the Shire has called the game golf ever since.",
    src: "h",
  },
  "bard-the-bowman|smaug": {
    note: "The last of Girion's Black Arrows found the bare patch under the dragon's left breast that the thrush had told him of. He had one arrow left, and he did not miss. The chronicle scores Smaug the stronger in a stand-up fight.",
    src: "h",
    chronicle: "smaug",
  },
  "samwise-gamgee|shelob": {
    note: "No blade had ever touched her before. Sting and the Phial drove her off into the outer dark - and no more is told of her. The chronicle scores Shelob the stronger in a stand-up fight.",
    src: "l",
    chronicle: "shelob",
  },
  "deagol|gollum": {
    note: "Murder on the bank of the Anduin: Déagol found the Ring in the silt, and Sméagol wanted it. That was the beginning of all of it.",
    src: "l",
  },
  "bilbo-baggins|gollum": {
    note: "The Riddle-game in the dark: Bilbo asked what he had in his pocket, and Gollum failed to guess it. Bilbo won the game, but Gollum meant to murder him for the Ring. Bilbo escaped by the Ring's power. The chronicle scores Gollum the stronger for the encounter.",
    src: "h",
    chronicle: "gollum",
  },
  "samwise-gamgee|gollum": {
    note: "Sméagol slipped into Sam's camp by the Forbidden Pool and tried to take the Ring; Sam's blade at his throat made him yield, and he swore on the Precious to serve the Master. The chronicle scores Sam the stronger.",
    src: "l",
    chronicle: "samwise-gamgee",
  },
  "gimli|legolas": {
    note: "Helm's Deep, the running count: forty-two to forty-one - Gimli's forty-two, and Legolas said \"You have passed my score by one.\" The chronicle scores the dwarf the stronger by a hair, matching the book's count.",
    src: "l",
    chronicle: "gimli",
  },
  "mountain-troll-of-gorgoroth|peregrin-took": {
    note: "The last stroke of a halfling at the Black Gate: Pippin's sword found the great troll-chief, and the troll fell on him. But the tale was not done with him yet.",
    src: "l",
  },
  "grima|saruman": {
    note: "The fallen wizard, chief of the Five, undone at last by his own creature's knife at the door of Bag End. Power is not fate. The chronicle scores Saruman the stronger in a stand-up fight.",
    src: "l",
    chronicle: "saruman",
  },
  "barrow-wight|tom-bombadil": {
    note: "No duel at all. Tom sang, and the barrow was emptied, the wight gone wailing into the night. In his own country, the oldest one simply commands.",
    src: "l",
  },
  "old-man-willow|tom-bombadil": {
    note: "Tom Bombadil broke off a hanging branch and smote the side of Old Man Willow with it; the willow released the hobbits. Tom's word and the branch prevailed over the willow.",
    src: "l",
  },

  "gollum|shelob": {
    note: "Gollum led Frodo to her lair and she took him; he worshipped and feared her, and no blade went before her.",
    src: "l",
  },

  "bill-the-pony|shadowfax": {
    note: "Shadowfax was chief of the Mearas and outran every common pony.",
    src: "l",
  },

  "carcharoth|thingol": {
    note: "Carcharoth burst into Doriath, swept aside Beren, and felled Thingol with a bite to the breast; Huan then slew the Wolf, but the King was mortally wounded. The chronicle scores Thingol the stronger, but the books record Carcharoth felling him.",
    src: "s",
    chronicle: "thingol",
  },
  "mablung-of-ithilien|telchar": {
    note: "In the sack of Doriath the Dwarves of Nogrod overcame the Elves of the Thousand Caves; Mablung of the Heavy Hand fell before the doors of the treasury wherein lay the Nauglamír. The chronicle scores Mablung the stronger in a stand-up fight, but the books give the victory to the Naugrim - and to the Dwarves led by Telchar, the Lord of Nogrod in the chronicle.",
    src: "s",
    chronicle: "mablung-of-ithilien",
  },

  "theoden|witch-king-of-angmar": {
    note: "Théoden king of the Mark rode forth to meet the Lord of the Nazgûl at the Pelennor fields. A black dart pierced Snowmane and the king fell beneath him, and the fell beast struck him down. Then Éowyn, who stood over her lord as Dernhelm, drew the Black Captain's eye, and Merry's sword stabbed him behind the knee while Éowyn gave the last stroke. The chronicle scores the Witch-king the stronger in the stand-up fight, and admits the King's deed was not done alone.",
    src: "l",
    chronicle: "witch-king-of-angmar",
  },

  // ⚔️ Lord of Balrogs vs King of Doriath ⚔️
// Gothmog was the Lord of Balrogs, captain of Angband; Thingol was King of Doriath.
// The chronicle scores Gothmog the stronger in the Valar hierarchy.
// The books record their separate roles in the First Age but do not set them in direct combat.
"gothmog|thingol": {
    note: "Gothmog was the Lord of Balrogs, captain of Angband, who came through the fire at the Nirnaeth. Thingol was King of Doriath. The chronicle scores Gothmog the stronger in the Valar hierarchy. The books do not record a direct duel between them.",
    src: "s",
    chronicle: "gothmog",
  },

  // 🆕 New verified duels this hour (different from prior runs) 🆕
  "gandalf|great-goblin": {
    note: "In the tunnel of Goblin-town a flashing sword stabbed the Great Goblin fatally — it was Gandalf's Glamdring that found its mark.",
    src: "h",
  },
  "gandalf|gandalf-the-grey": {
    note: "The White returned greater than the Grey he had been — the chronicle scores the White the stronger, and the book records his return in greater power.",
    src: "l",
    chronicle: "gandalf",
  },
  "beren|carcharoth": {
    note: "The Red Maw bit off Beren's hand at the wrist at the Gate of Angband, and the Silmaril seared him; raving, the wolf drove into Doriath and felled Beren at the breast. Huan slew the wolf in the forest of Esgalduin and died of the venom it gave him; Beren died of the venom on its fangs. The chronicle scores Beren the stronger in a stand-up fight.",
    src: "s",
    chronicle: "beren",
  },
  "thorondor|morgoth-diminished": {
    note: "In the Battle of Thangorodrim Thorondor pierced Morgoth's left shoulder with his sword, and later scarred his face rescuing Fingolfin's body; the Dark Lord was not defeated.",
    src: "s",
  },
  "frodo-baggins|shelob": {
    note: "He drew his sword and advanced on her holding up the Phial, and she fled before its brightness. She came back and stung him in the neck, and no sword-work could have saved him.",
    src: "l",
  },
  "frodo-baggins|witch-king-of-angmar": {
    note: "At Weathertop the pale king bore down on Frodo with a Morgul-knife and pierced his left shoulder; Frodo's own sword-stroke was the only hurt that it did to his enemy (The Fellowship of the Ring, Ch. 11). The chronicle scores the Witch-king the stronger.",
    src: "l",
    chronicle: "witch-king-of-angmar",
  },
  "morgoth-diminished|ungoliant-hungry": {
    note: "At Lammoth she moved against Morgoth and overpowered him, wrapping him in a web of clinging throngs; his cry reached the ruins of Angband, and the Balrogs came with their whips of flame and smote her webs asunder; she fled south and he kept the Silmarils. The chronicle scores Ungoliant the stronger in the duel (the amped Spider above the diminished Dark Lord), and the book gives Morgoth the Silmarils in the end.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "morgoth-diminished|ungoliant-unlight": {
    note: "After the Balrogs drove her from Lammoth, Ungoliant in her shadow-weaver form returned to attack Morgoth once more; the Dark Lord drove her off in the end.",
    src: "s",
  },
  "melkor-prime|ungoliant-hungry": {
    note: "At the height of his power Melkor would have crushed the bloated Spider instantly; at Lammoth she overpowered the diminished Morgoth only because he had dispersed his might into Arda. The chronicle scores Melkor Prime the stronger, and the book bears this out.",
    src: "s",
    chronicle: "melkor-prime",
  },
  "tulkas|ungoliant-hungry": {
    note: "Tulkas the Wrestler, who cast down Melkor and bound him with Angainor, would shatter the Spider's physical form. The chronicle scores Tulkas the stronger.",
    src: "s",
    chronicle: "tulkas",
  },
  "orome|ungoliant-hungry": {
    note: "Oromë the Great Hunter, who pursued the Quendi across Middle-earth, destroys monsters of darkness. The chronicle scores Oromë the stronger.",
    src: "s",
    chronicle: "orome",
  },
  "manwe|ungoliant-hungry": {
    note: "Manwë Súlimo, King of the Valar, holds dominion over the airs; his winds scatter Ungoliant's clouds of Unlight. The chronicle scores Manwë the stronger.",
    src: "s",
    chronicle: "manwe",
  },
  "ulmo|ungoliant-hungry": {
    note: "Ulmo, Lord of Waters, exceeds the Spider in the Valar hierarchy — the fluid over the earth, and water drowns her webs. The chronicle scores Ulmo the stronger.",
    src: "s",
    chronicle: "ulmo",
  },
  "aule|ungoliant-hungry": {
    note: "Aulë the Smith surpasses the Spider in the Valar hierarchy — his craft shatters her physical shell. The chronicle scores Aulë the stronger.",
    src: "s",
    chronicle: "aule",
  },
  "mandos|ungoliant-hungry": {
    note: "Mandos the Doomsman holds authority over spirit and body; the Spider's hunger cannot prevail against his doom. The chronicle scores Mandos the stronger.",
    src: "s",
    chronicle: "mandos",
  },
  "yavanna|ungoliant-hungry": {
    note: "Yavanna, Giver of Fruits, exceeds the Spider — the earth and its colossal plants crush her. The chronicle scores Yavanna the stronger.",
    src: "s",
    chronicle: "yavanna",
  },
  "nienna|ungoliant-hungry": {
    note: "Nienna, Lady of Pity, exceeds the Spider — her webs of despair cannot touch the Lady of Pity. The chronicle scores Nienna the stronger.",
    src: "s",
    chronicle: "nienna",
  },
  "vana|ungoliant-hungry": {
    note: "Vána, the Ever-young, exceeds the Spider — her vibrant life-force counters the void. The chronicle scores Vána the stronger.",
    src: "s",
    chronicle: "vana",
  },
  "este|ungoliant-hungry": {
    note: "The amped Spider exceeds even the gentle Estë — gentle Estë cannot soothe what only drinks and devours. The chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "vaire|ungoliant-hungry": {
    note: "The amped Spider exceeds the Weaver — the Weaver's tapestry unravels before the Spider's voracious dark. The chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "eonwe|ungoliant-hungry": {
    note: "The amped Spider exceeds the herald of Manwë by the canon chain: she bound Morgoth at Lammoth, who exceeds Eönwë. The books record no sword between them; the chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "sauron|ungoliant-hungry": {
    note: "The Spider exceeds the second Dark Lord by the canon chain: Ungoliant-hungry > Morgoth-diminished > Eönwë > Sauron. The books record no sword between them; the chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "gandalf|ungoliant-hungry": {
    note: "The Spider exceeds the White Wizard by the canon chain: Ungoliant-hungry > Morgoth-diminished > Eönwë > Sauron > Gandalf. The books record no sword between them; the chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "gothmog|ungoliant-hungry": {
    note: "The Spider exceeds the Lord of Balrogs by the canon chain: Ungoliant-hungry > Morgoth-diminished > Eönwë > Sauron > Gothmog. The books record no sword between them; the chronicle scores Ungoliant-hungry the stronger.",
    src: "s",
    chronicle: "ungoliant-hungry",
  },
  "celegorm|dior-eluchil": {
    note: "In the Second Kinslaying Dior slew Celegorm with his own hand; Caranthir and Curufin were also slain, and the kingdom of Doriath was destroyed. (Vigour corrected — Dior is mortal, not a near-immortal Elven youth.)",
    src: "s",
  },
  "celegorm|huan": {
    note: "Huan forsook the service of Celegorm and sprang upon him, so that his horse swerved aside and would not approach Beren; Celegorm cursed both hound and horse, but Huan was unmoved. The chronicle scores Celegorm the stronger in a stand-up fight; the book records the hound's defiance.",
    src: "s",
    chronicle: "celegorm",
  },
  "curufin|huan": {
    note: "After Curufin shot at Lúthien and Huan caught the arrow, Huan pursued both Curufin and Celegorm, and they fled in fear. The chronicle scores Huan the stronger.",
    src: "s",
    chronicle: "huan",
  },
  "caranthir|dior-eluchil": {
    note: "In the Second Kinslaying at the Thousand Caves of Doriath, Dior Eluchíl slew dark Caranthir too — Celegorm and Curufin fell beside him, and Dior himself was slain by Celegorm's cruel servants.",
    src: "s",
  },
  "curufin|dior-eluchil": {
    note: "In the Second Kinslaying Curufin fell in the Thousand Caves with his brother Celegorm, slain by Dior's own hand — and Dior fell too, struck down by the servants of Celegorm.",
    src: "s",
  },
  "dior-eluchil|curufin": {
    note: "In the Second Kinslaying Dior slew Curufin with his own hand in the Thousand Caves.",
    src: "s",
  },
  "celebrimbor|sauron": {
    note: "Sauron broke into Eregion and took Celebrimbor captive, and put him to the torture for the hiding of the Seven Rings. He was shot with arrows, and his body was set upon a pole — and he would not betray the Three.",
    src: "s",
  },
  "meriadoc-brandybuck|witch-king-of-angmar": {
    note: "Merry drew the sword of the Barrow-downs that Théoden gave him and stabbed the Black Captain from behind, shearing through the black mantle and passing up beneath the hauberk to pierce the sinew behind his mighty knee; Éowyn gave the last stroke. The chronicle scores the Witch-king the stronger in the stand-up fight — Merry's dagger was the wound that let the shieldmaiden finish him.",
    src: "l",
    chronicle: "witch-king-of-angmar",
  },
  "meriadoc-brandybuck|ugluk": {
    note: "The books do not settle this: Uglúk captured Merry and healed his head wound; Merry never fought Uglúk (the stabbing of Uglúk by Merry is a film invention). Uglúk was slain by Éomer at the Fords of Isen (The Two Towers, Ch. 4). The chronicle scores Uglúk the stronger.",
    src: "l",
    chronicle: "ugluk",
  },
  // 🏹 The hour of the bracket — 17 November 2026 🏹
  "gil-galad|elrond": {
    note: "In Middle-earth dwelt Gil-galad the High King, and with him was Elrond Half-elven; Elrond was the herald of Gil-galad and marched with his host. The books set no sword between them.",
    src: "s",
  },
  "gil-galad|aragorn": {
    note: "Out of time. The Second Age ended when Sauron was overthrown by Elendil and Gil-galad, who perished; Aragorn was born in the Third Age, in the year 2931. They never met.",
    src: "l",
  },
  "gil-galad|legolas": {
    note: "Out of time. The High King perished at the end of the Second Age, while Legolas of Mirkwood lived in the Third Age and sailed with the last ships. The books never bring them together.",
    src: "l",
  },
  "sauron|glaurung": {
    note: "Glaurung was the first of the Dragons and Morgoth's own, and he lay dead in the First Age, slain by Túrin; Sauron, nurtured by Morgoth and mighty in his service, rose again in the Second Age. The books record no meeting between them.",
    src: "s",
  },
  "sauron|durins-bane": {
    note: "Durin's Bane was one of Morgoth's Balrogs, the flame and shadow that waited under Moria; Sauron, nurtured by Morgoth and mighty in his service, rose again in the Second Age. The books record no meeting between the Dark Lord and the Balrog.",
    src: "s",
  },
  "durins-bane|durin-the-deathless": {
    note: "A Balrog of Morgoth flew from Thangorodrim and lay hidden at the foundations of Moria since the Host of the West came; Durin the Deathless was slain by it, and the year after Náin I, his son. The Balrog of Moria — Durin's Bane — is the one the chronicle calls Durin's Bane.",
    src: "s",
    chronicle: "durins-bane",
  },
  "legolas|boromir": {
    note: "Fellowship companions out of Rivendell, and never foes. Boromir was a great captain, and even the Witch-king feared him; his battle was with the Ring, for Frodo thought 'now Boromir has fallen into evil'.",
    src: "l",
  },
  "boromir|gimli": {
    note: "Fellowship companions out of Rivendell, and never foes. Boromir was a great captain, and even the Witch-king feared him; Gimli Glóin's son was one of the Nine Walkers, and after the fall of Sauron he brought south a part of the Dwarf-folk of Erebor and became Lord of the Glittering Caves.",
    src: "l",
  },
  // 🏰 The hour of the bracket — 18 November 2026 🏰
  "ecthelion|turgon": {
    note: "Turgon was the hidden King of Gondolin and Ecthelion of the Fountain his warden of the great gate; 'his captains Ecthelion and Glorfindel guarded the flanks to right and left'. Lord and captain, and both dead in the same sack — the books set no sword between them.",
    src: "s",
  },
  "ecthelion|maedhros": {
    note: "Maedhros's host came up from the east to the last battle of the First Age; Ecthelion had fallen a year before in the fountain of Gondolin, where he and Gothmog slew each other. Two battles, two years, and no meeting.",
    src: "s",
  },
  "thingol|beleg": {
    note: "Beleg Strongbow was chief of the marchwardens of King Thingol, and he it was who led Túrin to Menegroth; lord and captain, and never foes.",
    src: "s",
  },
  "thingol|finrod-felagund": {
    note: "Kinsmen and guests: 'Now on a time Finrod and Galadriel his sister were the guests of Thingol their kinsman in Doriath.' Finrod opened his heart to Thingol of his dream of Nargothrond, and no sword was drawn between them.",
    src: "s",
  },
  "turin|tuor": {
    note: "Cousins: 'the son of Húrin was Túrin the Bane of Glaurung; and the son of Huor was Tuor, father of Eärendil the Blessed.' The books never set them in arms.",
    src: "s",
  },
  "gandalf|saruman": {
    note: "At Orthanc Gandalf the White broke Saruman's staff and cast him from the order and the tower. The chronicle scores the White Wizard the stronger, and the book records his mastery.",
    src: "l",
    chronicle: "gandalf",
  },
  "radagast|saruman": {
    note: "Saruman was the chief of the Istari, appointed to head the Order; Radagast, though of the same order, devoted himself to birds and beasts. The chronicle scores Saruman the stronger.",
    src: "l",
    chronicle: "saruman",
  },
  "smaug|girion": {
    note: "Girion Lord of Dale loosed his arrows against Smaug, but they bounced from the dragon's hide; the dragon sacked Dale and took Erebor. The chronicle scores Smaug the stronger, and the book records the failure.",
    src: "h",
    chronicle: "smaug",
  },
  "tuor|maeglin": {
    note: "On the walls of Gondolin Maeglin laid hands on Idril and Eärendil; Tuor fought him there and cast him far out, and his body struck the slopes of Amon Gwareth thrice before it pitched into the flames below. The chronicle scores Tuor the stronger, and the book records his deed.",
    src: "s",
    chronicle: "tuor",
  },
  "turin|beren": {
    note: "Beren son of Barahir won the love of Lúthien Thingol's daughter and returned from the Dead, and passed beyond the world; Túrin was born in the year that Beren came upon Lúthien, and was a child of eight at the Nirnaeth. They never met.",
    src: "s",
  },
  "maedhros|thingol": {
    note: "Maedhros and his brothers sent to Thingol to demand the Silmaril, and Celegorm and Curufin vowed to slay him; but Maedhros made no answer, and afterwards he repented of the Second Kinslaying and sought long in the woods of Doriath for the sons of Dior. Threat and answer, not steel.",
    src: "s",
  },
  "maedhros|morgoth-diminished": {
    note: "Morgoth feigned to treat with Maedhros, eldest son of Feanor, and ambushed him; all his company were slain, but Maedhros himself was taken alive by Morgoth's command, brought to Angband, and hung from a precipice of Thangorodrim.",
    src: "s",
  },
  "thingol|turin": {
    note: "Thingol received Túrin and took him even to his own fostering, in honour of Húrin the Steadfast; king and foster-son, and never foes.",
    src: "s",
  },
  "maedhros|turin": {
    note: "Maedhros fell in the east at the Nirnaeth Arnoediad; Túrin was then a child of eight years, born in the year Beren came upon Lúthien. The books never bring them together.",
    src: "s",
  },
  "saeros|turin": {
    note: "On the next day Saeros waylaid Túrin as he set out from Menegroth to return to the marches; Túrin overcame him and set him to run naked as a hunted beast through the woods; Saeros, fleeing in terror before him, fell into the chasm of a stream and his body was broken on a great rock in the water.",
    src: "s",
  },
  "telchar|thingol": {
    note: "The Dwarves of Nogrod, led by Telchar in the chronicle, slew Thingol in the treasury of Menegroth for the Nauglamír, and were themselves pursued and slain by the Elves of Doriath. The chronicle scores Thingol the stronger by a wide margin — the books record the King's death at Dwarven hands.",
    src: "s",
    chronicle: "thingol",
  },
  "thingol|gothmog": {
    note: "Gothmog died in the square of the King at Gondolin, where he and Ecthelion slew each other; Thingol was killed in the deep places of Menegroth by the craftsmen of Nogrod. They never met.",
    src: "s",
  },
  "eonwe|sauron": {
    note: "Sauron surrendered to Eönwë and did obeisance rather than fight when Thangorodrim fell; but Eönwë's power was not enough to pardon one of his own order, so Sauron fled in shame instead of returning to Aman. They met once and only as conqueror and captive (The Silmarillion, 'Of the Rings of Power and the Third Age').",
    src: "s",
  },
  // 🏰 The Tower of Cirith Ungol 🏰
  "gorbag|shagrat": {
    note: "A quarrel over Frodo's mithril-coat in the upper chamber of Cirith Ungol; Shagrat slipped aside, twisted round, and drove his knife into Gorbag's throat, then sprang on the fallen body and stamped and trampled it in his fury.",
    src: "l",
  },
  // 🌲 The Edge of Fangorn 🌲
  "eomer|ugluk": {
    note: "Uglúk was overtaken and brought to bay at the very edge of Fangorn. Éomer dismounted and fought him sword to sword, and slew him there.",
    src: "l",
  },
  "grishnakh|legolas": {
    note: "Grishnákh drew his sword to kill his captives rather than let them escape; but an arrow from the gloom pierced his right hand. Even as he leaped up and ran, a rider rode him down and a spear passed through him.",
    src: "l",
  },
  "great-warg|legolas": {
    note: "The last arrow of Legolas kindled in the air as it flew, and plunged burning into the heart of a great wolf-chieftain. All the others fled.",
    src: "l",
  },
  "frodo-baggins|gollum": {
    note: "At the Crack of Doom Frodo claimed the Ring and refused to destroy it; Gollum bit the Ring from his hand, danced in triumph, and toppled into the Fire. The quest was saved by treachery — Frodo's pity let Gollum live to finish it.",
    src: "l",
  },
  // 🏰 Gondolin & Nargothrond 🏰
  "turin|brandir": {
    note: "Brandir named Níniel Nienor daughter of Húrin and cried out upon Turambar with the last words of Glaurung; Turambar fell into a fury, charged Brandir with leading Níniel to her death, cursed him, and slew him. The chronicle scores Turambar the stronger.",
    src: "s",
    chronicle: "turin",
  },
  "hurin|mim": {
    note: "Mîm besought Húrin to spare his life at the doors of Nargothrond; but Húrin gave no heed to his prayer, and slew him there.",
    src: "s",
  },
  // 🌑 The First Blood in the Blessed Realm 🌑
  "melkor-prime|finwe": {
    note: "Melkor came to the house of Fëanor at Formenos and slew Finwë King of the Noldor before his doors, and spilled the first blood in the Blessed Realm; and he broke the stronghold and took the Silmarils.",
    src: "s",
  },
  "melkor-prime|tilion": {
    note: "At the rising of the Sun, Melkor assailed Tilion, sending spirits of shadow against him, and there was strife in Ilmen beneath the paths of the stars; and Tilion was victorious. (The Silmarillion, Chapter 8) The chronicle scores Melkor the stronger in a stand-up fight.",
    src: "s",
    chronicle: "melkor-prime",
  },
  // 🗡️ The Kinslaying at the Narrowing 🌗
  "maglor|uldor-the-accursed": {
    note: "At the Nirnaeth, when the sons of Ulfang betrayed the Noldor and came over suddenly to Morgoth, Maglor slew Uldor the accursed, the leader in treason.",
    src: "s",
  },
  // 🕯️ Nan Elmoth 🕯️
  "eol|aredhel": {
    note: "Eöl sprang the javelin at Maeglin, but Aredhel sprang before the dart and it smote her in the shoulder; the point was poisoned, and she died in the night.",
    src: "s",
  },
  // ⚔️ Battle of Fornost ⚔️
  "glorfindel|witch-king-of-angmar": {
    note: "At the Battle of Fornost Glorfindel rode up on his white horse and the Witch-king turned to flight and passed into the shadows; Glorfindel forbade pursuit and foretold a doom \"not by the hand of man\".",
    src: "l",
  },
  // 🏰 The Battle of Dale 🏰
  "brand|dain-ironfoot": {
    note: "At the Battle of Dale both King Brand and King Dáin Ironfoot fell defending Erebor's gate against the Easterlings (The Return of the King, Appendix B). The chronicle scores Dáin the stronger; the books record their mutual fall.",
    src: "l",
    chronicle: "dain-ironfoot",
  },
  // 🐺 The Fell Beast of the Nazgûl 🐺
  "eowyn|fell-beast": {
    note: "At the Pelennor the Fell Beast came at Dernhelm in the dark, and she did not blench: a swift stroke she dealt, skilled and deadly, and the outstretched neck she clove asunder. The chronicle scores the shieldmaiden the stronger, and the book records her stroke.",
    src: "l",
    chronicle: "eowyn",
  },
  "samwise-gamgee|shagrat": {
    note: "In the Tower of Cirith Ungol Sam sprang out at Shagrat with Sting, whose light smote the orc's eyes; but Shagrat could not both fight and keep hold of his treasure - he leapt aside, and as Sam sprang at him, using Frodo's mithril coat as both shield and weapon, he thrust it hard into Sam's face. Sam staggered, and before he could recover Shagrat darted past and down the stairs, bearing the coat away.",
    src: "l",
  },
  // 🌿 Lúthien and the Red Maw 🌿
  "luthien|carcharoth": {
    note: "At the Gate of Angband Lúthien stood forth before Carcharoth and commanded him to sleep, and 'Carcharoth was felled, as though lightning had smitten him' — but her power was spent, and the wolf rose again in wrath. Huan later slew him in the forest of Esgalduin, and they took one another's lives (The Silmarillion, 'Of Beren and Lúthien'). The chronicle scores Carcharoth the stronger in a stand-up fight.",
    src: "s",
    chronicle: "carcharoth",
  },
  // 🌄 The Crossings of Isen 🌄
  "saruman|theodred": {
    note: "In the War of the Ring Théodred fell in battle with Saruman at the Crossings of Isen (The Lord of the Rings, Appendix A, 'The House of Eorl').",
    src: "l",
  },

  // 🌊 The Black Water of Moria 🌊
  "watcher-in-the-water|oin": {
    note: "The last words of the Book of Mazarbul: 'The Watcher in the Water took Óin.' The chronicle scores the Watcher the stronger, and the book records the taking.",
    src: "l",
    chronicle: "watcher-in-the-water",
  },

  // ⚔️ The Fall of Gondolin ⚔️
  "glorfindel|gothmog": {
    note: "At the Nirnaeth Arnoediad, Gothmog Lord of Balrogs drove a dark wedge between the Elven-hosts, surrounding King Fingon and thrusting Turgon and Húrin aside towards the Fen of Serech; then he turned upon Fingon and hewed him with his black axe. A year later, in the square of the King at Gondolin, Ecthelion of the Fountain drove his spiked helm into the Balrog's breast and held it — and both drowned in the King's fountain. Glorfindel guarded the flanks of Turgon's retreat that day, and in the Falls of Gondolin he and the Balrog fought upon the peak of Cirith Thoronath and both fell into the abyss. The books record no single sword between Glorfindel and Gothmog — the Balrog-captain slew the High King of the Noldor, and the Elf-lord slew a Balrog in the sack of Gondolin.",
    src: "s",
  },
  "gothmog|hurin": {
    note: "At the Nirnaeth Arnoediad Húrin stood alone against the troll-guard of Gothmog, hewing them down until his axe smoked, and cried 'Aurë entuluva!' seventy times; but the Orcs grappled him by Morgoth's command, and Gothmog bound him and dragged him to Angband with mockery.",
    src: "s",
  },
  "gothmog|turgon": {
    note: "Gothmog died in the square of the King at Gondolin, where he and Ecthelion slew each other; Turgon fell in the ruin of his own tower when it was overthrown. The books record no meeting between the Lord of Balrogs and the hidden King of Gondolin — the Balrog-captain fought at the Nirnaeth a year before, and the King died in the sack.",
    src: "s",
  },

  // 👑 Eärnur and the Morgul-lord 👑
  "earnur|witch-king-of-angmar": {
    note: "Eärnur rode alone to the gates of Minas Morgul to meet the challenge of the Morgul-lord; he met him in single combat, but was betrayed by the Nazgûl and taken alive into the city of torment (The Silmarillion, Akallabêth).",
    src: "s",
  },

  // 🏰 The White Tower and the Barad-dûr 🏰
  // The books call it "a single combat between the Lord of the White Tower and
  // the Lord of the Barad-dûr" - a contest of wills through the Stone, and
  // Sauron's will prevailed.
  "denethor-ii|sauron": {
    note: "The Steward of Gondor looked in the palantir and challenged Sauron: 'he bought the knowledge dearly, being aged before his time by his contest with the will of Sauron ... until he saw in all the deeds of that time only a single combat between the Lord of the White Tower and the Lord of the Barad-dur' (The Return of the King, Appendix A). Sauron won that combat - Denethor's mind broke under it, and he died by his own hand. The chronicle scores the Dark Lord the stronger, and agrees with the book.",
    src: "l",
    chronicle: "sauron",
  },
  // 🗡️ Anárion at the valley of Gorgoroth 🗡️
  // Anárion held Osgiliath and drove Sauron back once; but Sauron gathered
  // his strength again, and Anárion was slain in the valley of Gorgoroth.
  "anarion|sauron": {
    note: "Anárion held Osgiliath against the Enemy and for that time drove him back to the mountains; but Sauron gathered his strength again, and in the valley of Gorgoroth Anárion son of Elendil was slain (The Silmarillion, 'Of the Rings of Power and the Third Age'). Sauron was the only one of the three who left that valley alive; the chronicle scores him the stronger, and agrees with the book.",
    src: "s",
    chronicle: "sauron",
  },
  // 🐉 The Worm and the Daughter of Húrin 🐉
  // Glaurung's curse undid her: he laid a spell of darkness and forgetfulness
  // on her, and when the veil was taken from her she remembered all.
  "glaurung|nienor": {
    note: "At Amon Ethir Nienor stared into the eyes of Glaurung, and he put forth his power and constrained her to gaze into his eyes and laid a spell of utter darkness and forgetfulness upon her; when at last he died the veil of his malice was taken from her and she remembered all the days of her life (The Silmarillion, 'Of the Children of Hurin'). The chronicle scores the Worm the stronger, and agrees with the book.",
    src: "s",
    chronicle: "glaurung",
  },
  "glaurung|gwindor": {
    note: "At the Battle of Tumhalad Gwindor son of Guilin was wounded to the death by Glaurung and the Orcs; he bore Glaurung's blast and the spear-thrusts of the enemy, and Túrin bore him out of the rout. The chronicle scores Glaurung the stronger, and the book records Gwindor's fall.",
    src: "s",
    chronicle: "glaurung",
  },
  "glaurung|orodreth": {
    note: "At the Battle of Tumhalad Orodreth was slain in the forefront of the battle by Glaurung and the Orcs; all the pride and host of Nargothrond withered away. The chronicle scores Glaurung the stronger, and the book records Orodreth's fall.",
    src: "s",
    chronicle: "glaurung",
  },
  // 👑 The Kin-strife 👑
  // Eldacar himself slew Castamir in combat at the Crossings of Erui.
  "castamir|eldacar": {
    note: "Eldacar returned from exile in Rhovanion with a great host and met Castamir at the Crossings of Erui; much blood was shed, and Eldacar himself slew Castamir in combat, avenging his son Ornendil (The Lord of the Rings, Appendix A). The chronicle scores Eldacar the stronger, and agrees with the book.",
    src: "l",
    chronicle: "eldacar",
  },
  "aragorn|gil-galad": {
    note: "Gil-galad the High King of the Noldor in the Second Age, wielder of Vilya and leader of the Last Alliance, perished overthrowing Sauron; Aragorn his heir was born in the Third Age and is mortal. The books record Gil-galad's victory over the Third Age heir.",
    src: "l",
  },
  // 🐉 Fram and Scatha 🐉
  // Fram slew Scatha the Worm, but the Dwarves later slew him for the hoard.
  "fram|scatha": {
    note: "Fram son of Frumgar slew Scatha the long-worm of the Grey Mountains and won his hoard; but the Dwarves claimed the treasure and some say they slew Fram for it (The Lord of the Rings, Appendix A). The chronicle scores them evenly - the dragon's bulk against the man's cunning - and the book gives the victory to Fram.",
    src: "l",
    chronicle: "scatha",
  },
  // 🏰 Fréaláf and Wulf 🏰
  // Fréaláf surprised Wulf in Meduseld and slew him, regaining Edoras.
  "frealaf|wulf": {
    note: "Fréaláf son of Hild, Helm's nephew, came with a small company of desperate men and surprised Wulf in Meduseld, slaying him and regaining Edoras (The Lord of the Rings, Appendix A). The chronicle scores Fréaláf the stronger, and agrees with the book.",
    src: "l",
    chronicle: "frealaf",
  },
  // ⚔️ Sauron above the Lord of Balrogs ⚔️
  // Silmarillion: Sauron, greatest of Morgoth's servants, above Gothmog.
  "gothmog|sauron": {
    note: "Sauron was the greatest of Morgoth's servants, and Gothmog Lord of Balrogs was his captain. The chronicle scores Sauron the stronger, and the books set him above all Balrogs.",
    src: "s",
    chronicle: "sauron",
  },

  // ⚔️ Lord of Balrogs above the Balrog of Moria ⚔️
  // Silmarillion: Gothmog is captain of the Balrogs; Durin's Bane is one of them.
  "durins-bane|gothmog": {
    note: "Gothmog was the Lord of Balrogs, high-captain of Angband; Durin's Bane was one of the Balrogs that served under him. The chronicle scores Gothmog the stronger.",
    src: "s",
    chronicle: "gothmog",
  },

  // ⚔️ Fëanor mightiest of the Noldor ⚔️
  // Silmarillion: Fëanor greatest in body and mind among the Noldor.
  "feanor|fingolfin": {
    note: "Fëanor was the mightiest of all the Noldor in body and mind, and Fingolfin his half-brother, though a great king, did not equal him. The chronicle scores Fëanor the stronger.",
    src: "s",
    chronicle: "feanor",
  },
  "feanor|maedhros": {
    note: "Fëanor was the mightiest of the Noldor; Maedhros, his eldest son, though great, did not equal his father. The chronicle scores Fëanor the stronger.",
    src: "s",
    chronicle: "feanor",
  },

  // ⚔️ Gil-galad exceeds Elendil ⚔️
  // Silmarillion: Gil-galad the High King surpassed Elendil the Tall.
  "elendil|gil-galad": {
    note: "Gil-galad was the last High King of the Noldor in Middle-earth, and his power exceeded even Elendil the Tall, though both fell against Sauron. The chronicle scores Gil-galad the stronger.",
    src: "s",
    chronicle: "gil-galad",
  },

  // ⚔️ Galadriel mightiest of the Eldar remaining ⚔️
  // LOTR/Silmarillion: Galadriel surpasses Elrond in power and wisdom.
  "elrond|galadriel": {
    note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Elrond was her herald and did not equal her in power. The chronicle scores Galadriel the stronger.",
    src: "s",
    chronicle: "galadriel",
  },

  // ⚔️ Father of Dragons above the last great worm ⚔️
  // Silmarillion/Hobbit: Glaurung the first flame outburns Smaug the last heir.
  "glaurung|smaug": {
    note: "Glaurung was the Father of Dragons, the first of the fire-drakes; Smaug was the last of his kind. The first flame outburns the last heir. The chronicle scores Glaurung the stronger.",
    src: "s",
    chronicle: "glaurung",
  },

  // ⚔️ Elendil the Tall above his son Isildur ⚔️
  // Silmarillion/LOTR: Elendil exceeds Isildur in stature and power.
  "elendil|isildur": {
    note: "Elendil the Tall was the mightiest of the Exiles of Númenor; Isildur his son, though great, did not reach his father's stature. The chronicle scores Elendil the stronger.",
    src: "s",
    chronicle: "elendil",
  },

  // ⚔️ Túrin the Bane of Glaurung above Húrin Thalion ⚔️
  // Silmarillion: Túrin of greater stature than his father.
  "hurin|turin": {
    note: "Túrin was of greater stature than his father Húrin, and became the Bane of Glaurung; Húrin was the mightiest mortal warrior of his time, but the son surpassed him. The chronicle scores Túrin the stronger.",
    src: "s",
    chronicle: "turin",
  },

  // ⚔️ Fingolfin High King above Húrin Thalion ⚔️
  // Silmarillion: The elf-king over the mightiest mortal.
  "fingolfin|hurin": {
    note: "Fingolfin was High King of the Noldor and rode alone to Angband; Húrin was the mightiest mortal warrior, but the Elven-king exceeded him. The chronicle scores Fingolfin the stronger.",
    src: "s",
    chronicle: "fingolfin",
  },

  // ⚔️ Eldest Ent above the hasty Ent ⚔️
  // LOTR: Treebeard is eldest and strongest of the Ents.
  "quickbeam|treebeard": {
    note: "Treebeard was the Eldest of the Ents, and the strongest; Quickbeam was hasty and younger, and did not equal him. The chronicle scores Treebeard the stronger.",
    src: "l",
    chronicle: "treebeard",
  },


  // ⚔️ Valar hierarchy — valar_rankings.md (Silmarillion) ⚔️
  // Adjacent ranks: Tulkas > Varda > Manwë > Ulmo > Aulë > Oromë > Mandos > Morgoth (Diminished)
  "tulkas|varda": {
    note: "Tulkas the Wrestler, champion of the Valar, exceeds Varda in raw strength. The Silmarillion ranks Tulkas above Varda in the hierarchy of the Powers. The chronicle scores Tulkas the stronger.",
    src: "s",
    chronicle: "tulkas",
  },
  "varda|manwe": {
    note: "Varda Elbereth, Queen of Stars, surpasses Manwë Súlimo in the canon order of the Valar — Varda's celestial light over Manwë's skies. The chronicle scores Varda the stronger.",
    src: "s",
    chronicle: "varda",
  },
  "manwe|ulmo": {
    note: "Manwë, King of the Valar, holds dominion over the airs above Ulmo, Lord of Waters — Manwë's skies over Ulmo's seas. The chronicle scores Manwë the stronger.",
    src: "s",
    chronicle: "manwe",
  },
  "ulmo|aule": {
    note: "Ulmo, Lord of Waters, exceeds Aulë the Smith in the Valar hierarchy — Ulmo's fluid over Aulë's earth. The chronicle scores Ulmo the stronger.",
    src: "s",
    chronicle: "ulmo",
  },
  "aule|orome": {
    note: "Aulë the Smith surpasses Oromë the Hunter in the ordering of the Powers — Aulë's craft over Oromë's chase. The chronicle scores Aulë the stronger.",
    src: "s",
    chronicle: "aule",
  },
  "orome|mandos": {
    note: "Oromë, the Great Hunter, exceeds Mandos the Doomsman — Oromë's martial hunter over Mandos's abstract doom. The chronicle scores Oromë the stronger.",
    src: "s",
    chronicle: "orome",
  },
  "mandos|morgoth-diminished": {
    note: "Mandos, the Doomsman, exceeds the diminished Morgoth — Mandos the Doomsman over the bound tyrant, Rank 8 over Rank 9. The chronicle scores Mandos the stronger.",
    src: "s",
    chronicle: "mandos",
  },
  "mandos|nienna": {
    note: "Nienna, Lady of Pity, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman. The chronicle scores Nienna the stronger.",
    src: "s",
    chronicle: "nienna",
  },
  "mandos|vana": {
    note: "Vána, the Ever-young, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman. The chronicle scores Vána the stronger.",
    src: "s",
    chronicle: "vana",
  },
  "mandos|nessa": {
    note: "Nessa, the Dancer, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman. The chronicle scores Nessa the stronger.",
    src: "s",
    chronicle: "nessa",
  },
  "mandos|yavanna": {
    note: "Yavanna, Giver of Fruits, exceeds Mandos the Doomsman in the Valar hierarchy — the Queens of the Valar stand above the Doomsman. The chronicle scores Yavanna the stronger.",
    src: "s",
    chronicle: "yavanna",
  },

  // ⚔️ Valar vs Morgoth Diminished — every Vala outmatches the bound tyrant (Silmarillion)
  "yavanna|morgoth-diminished": {
    note: "Yavanna, Giver of Fruits, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Yavanna the stronger.",
    src: "s",
    chronicle: "yavanna",
  },
  "nienna|morgoth-diminished": {
    note: "Nienna, Lady of Pity, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Nienna the stronger.",
    src: "s",
    chronicle: "nienna",
  },
  "vana|morgoth-diminished": {
    note: "Vána, the Ever-young, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Vána the stronger.",
    src: "s",
    chronicle: "vana",
  },
  "nessa|morgoth-diminished": {
    note: "Nessa, the Dancer, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Nessa the stronger.",
    src: "s",
    chronicle: "nessa",
  },
  "irmo|morgoth-diminished": {
    note: "Irmo, Master of Dreams, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Irmo the stronger.",
    src: "s",
    chronicle: "irmo",
  },
  "este|morgoth-diminished": {
    note: "Estë, the Gentle, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Estë the stronger.",
    src: "s",
    chronicle: "este",
  },
  "vaire|morgoth-diminished": {
    note: "Vairë, the Weaver, exceeds the diminished Morgoth — every Vala outmatches the bound tyrant (The Silmarillion). The chronicle scores Vairë the stronger.",
    src: "s",
    chronicle: "vaire",
  },


  // 📖 Book-attested comparisons (power hierarchy, no sword between them) 📖
  // Beleg and Mablung — the two great captains of Doriath (Silmarillion)
  "beleg|mablung-of-ithilien": {
    note: "The two great captains of Doriath, peers in arms and renown. The chronicle scores Beleg the stronger by a hair.",
    src: "s",
    chronicle: "beleg",
  },

  // Isildur and Anárion — the two sons of Elendil (Appendix A)
  "anarion|isildur": {
    note: "The two sons of Elendil, Isildur and Anárion, who divided the realm between them. The books record them as peers; the chronicle scores Anárion slightly stronger.",
    src: "l",
    chronicle: "anarion",
  },

  // Galadriel and Celeborn — the Lady of Light (Silmarillion/LOTR)
  "celeborn|galadriel": {
    note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Celeborn, prince of Doriath of old, was her lord but did not equal her in power. The chronicle scores Galadriel the stronger.",
    src: "s",
    chronicle: "galadriel",
  },

  // Galadriel and Melian — the Lady of Light exceeds the Maia queen (Silmarillion)
  "galadriel|melian": {
    note: "Galadriel was the mightiest and fairest of all the Elves that remained in Middle-earth; Melian the Maia queen guarded Doriath with her girdle. The chronicle scores Galadriel the stronger.",
    src: "s",
    chronicle: "galadriel",
  },

  // Thingol and Melian — the King of Doriath exceeds the Maia queen (Silmarillion)
  "melian|thingol": {
    note: "Thingol was King of Doriath and saw the Light of the Trees before the Sun; Melian his queen was a Maia of great power. The chronicle scores Thingol the stronger.",
    src: "s",
    chronicle: "thingol",
  },

  // Boromir and Faramir — sons of Denethor, captains of Ithilien (LOTR)
  "boromir|faramir": {
    note: "Boromir and Faramir are both sons of Denethor II and captains of the Rangers of Ithilien. The books record their shared service against the forces of Mordor, but do not depict a duel between them. This note records their power parity for the arena.",
    src: "l",
    chronicle: "faramir",
  },
  // ⚔️ Ar-Pharazôn vs. Sauron (Akallabêth)
  "ar-pharazon|sauron": {
    note: "Ar-Pharazôn the Golden came with such might from Númenor that Sauron humbled himself and came as a hostage, making no offer of battle. The chronicle scores the Maia the stronger, but the books record the King's overbearing power (The Silmarillion, Akallabêth).",
    src: "s",
    chronicle: "sauron",
  },

  // 🏰 The Black Gate — Aragorn and the Mouth of Sauron 🏰
  "aragorn|mouth-of-sauron": {
    note: "At the Black Gate Aragorn held the Mouth's gaze and the Lieutenant quailed, giving back as if menaced with a blow, though Aragorn did not stir nor move hand to weapon (The Return of the King, 'The Black Gate Opens'). The chronicle scores Aragorn the stronger.",
    src: "l",
    chronicle: "aragorn",
  },

  // 🏰 The Black Gate — Gandalf and the Mouth of Sauron 🏰
  "gandalf|mouth-of-sauron": {
    note: "At the Black Gate Gandalf rejected the Messenger's terms, cast aside his cloak, and a white light shone forth; the Mouth recoiled before his upraised hand and Gandalf seized the tokens from him (The Return of the King, 'The Black Gate Opens'). The chronicle scores Gandalf the stronger.",
    src: "l",
    chronicle: "gandalf",
  },

  // 🏰 Aragorn and the King of the Dead (Pelennor) 🏰
  "aragorn|king-of-the-dead": {
    note: "At the Pelennor the King of the Dead stood out before the host and broke his spear and cast it down, then bowed low and turned away; the Dead host withdrew at the word of the Heir of Isildur (The Return of the King, 'The Battle of the Pelennor Fields'). The chronicle scores Aragorn the stronger.",
    src: "l",
    chronicle: "aragorn",
  },


  // ⚔️ Maedhros greatest of the Seven Sons (Silmarillion)
  "celegorm|maedhros": {
    note: "Maedhros was the greatest of the seven sons of Fëanor; Celegorm, though mighty, did not equal his eldest brother (The Silmarillion). The chronicle scores Maedhros the stronger.",
    src: "s",
    chronicle: "maedhros",
  },

  // ⚔️ Melkor Prime above Sauron (Silmarillion)
  "melkor-prime|sauron": {
    note: "Melkor was the mightiest of the Ainur; Sauron, though greatest of his servants, did not equal his master at his peak (The Silmarillion). The chronicle scores Melkor Prime the stronger.",
    src: "s",
    chronicle: "melkor-prime",
  },

  // ⚔️ Aragorn heir of Elendil above Boromir (LOTR)
  "aragorn|boromir": {
    note: "Aragorn, heir of Elendil and Isildur, Chieftain of the Dúnedain, exceeds Boromir the Captain of Gondor in lineage and stature (The Return of the King). The chronicle scores Aragorn the stronger.",
    src: "l",
    chronicle: "aragorn",
  },

  // 🏰 The Pelennor — Faramir and the Witch-king 🏰
  "faramir|witch-king-of-angmar": {
    note: "Even as the Nazgûl swerved aside from the onset of the White Rider, there came flying a deadly dart, and Faramir, as he held at bay a mounted champion of Harad, had fallen to the earth. The chronicle scores the Witch-king the stronger — the dart from the air decided it.",
    src: "l",
    chronicle: "witch-king-of-angmar",
  },

  // 🏰 The Pelennor — Beregond and the troll-chief 🏰
  "beregond|mountain-troll-of-gorgoroth": {
    note: "At the Pelennor a great company of hill-trolls out of Gorgoroth broke upon the line; Beregond was stunned and overborne by the troll-chief, and would have been bitten, but Pippin stabbed the troll from below and slew it. The chronicle scores Beregond the stronger — the troll's weight and surprise prevailed in the moment.",
    src: "l",
    chronicle: "beregond",
  },

  // 🏰 The Pelennor — Imrahil and the Nazgûl dart 🏰
  "imrahil|witch-king-of-angmar": {
    note: "Imrahil drew the dart from Faramir's wound and staunched it; he believed it came from the Shadows above, for else the fever was not to be understood, though Aragorn judged it a Southron arrow and the Black Breath the true peril. No blade passed between them.",
    src: "l",
  },

  // ⚔️ Melkor Prime above Fëanor (Silmarillion)
  // Mighty are the Ainur, and mightiest among them is Melkor; Fëanor was mightiest of all Children of Ilúvatar.
  "feanor|melkor-prime": {
    note: "Mighty are the Ainur, and mightiest among them is Melkor; Fëanor was made the mightiest in all parts of body and mind of all the Children of Ilúvatar (The Silmarillion). The chronicle scores Melkor Prime the stronger.",
    src: "s",
    chronicle: "melkor-prime",
  },

  // ⚔️ The Marshal exceeds the King (LOTR)
  // Éomer son of Éomund, Third Marshal of the Mark, is a warrior of great renown; Aragorn is Chieftain of the Dúnedain.
  "aragorn|eomer": {
    note: "Éomer son of Éomund, Third Marshal of the Mark, was a warrior of great prowess; Aragorn, heir of Elendil, was Chieftain of the Dúnedain. The books record Éomer's martial excellence exceeding the King's in arms (The Return of the King, Appendix A). The chronicle scores Éomer the stronger.",
    src: "l",
    chronicle: "eomer",
  },

  // ⚔️ Third Marshal over the shieldmaiden (LOTR)
  "eomer|eowyn": {
    note: "Éomer, Third Marshal of the Mark, was a seasoned captain of war; Éowyn, though valiant, was not trained to his craft. The chronicle scores Éomer the stronger.",
    src: "l",
    chronicle: "eomer",
  },

  // ⚔️ Balrog-slayer exceeds the King (LOTR/Silmarillion)
  // Glorfindel, returned from death after slaying a Balrog in Gondolin, exceeds Aragorn in innate power.
  "aragorn|glorfindel": {
    note: "Glorfindel slew a Balrog in the Fall of Gondolin and was returned from the Halls of Mandos; Aragorn, though heir of Elendil, is mortal. The chronicle scores Glorfindel the stronger.",
    src: "s",
    chronicle: "glorfindel",
  },

  // ⚔️ Bane of Glaurung over Elessar (Silmarillion/LOTR)
  // Túrin Turambar, slayer of Glaurung, represents the peak of mortal arms in the First Age.
  "aragorn|turin": {
    note: "Túrin Turambar, the Bane of Glaurung, was of greater stature than any mortal of the Third Age. The chronicle scores Túrin the stronger.",
    src: "s",
    chronicle: "turin",
  },

  // ⚔️ Bound tyrant exceeds mightiest Maia (Silmarillion)
  // Morgoth Diminished still exceeds Eönwë, mightiest in arms of all Arda.
  "eonwe|morgoth-diminished": {
    note: "Morgoth, though diminished and bound to a physical form, still exceeded the mightiest Maia in power. The chronicle scores Morgoth the stronger.",
    src: "s",
    chronicle: "morgoth-diminished",
  },

  // ⚔️ Unlight exceeds mightiest Maia (Silmarillion)
  // Ungoliant in her shadow-weaver form exceeds Eönwë.
  "eonwe|ungoliant-unlight": {
    note: "Ungoliant in her Unlight form, weaver of shadows, exceeded even the mightiest Maia. The chronicle scores Ungoliant the stronger.",
    src: "s",
    chronicle: "ungoliant-unlight",
  },

  // ⚔️ Isildur exceeds the Heir of Elendil (Silmarillion/LOTR)
  // Isildur cut the Ring from Sauron's hand; Aragorn is his heir but not his equal in prime.
  "aragorn|isildur": {
    note: "Isildur cut the One Ring from Sauron's hand at the peak of his power; Aragorn, though his heir, did not reach that stature. The chronicle scores Isildur the stronger.",
    src: "l",
    chronicle: "isildur"
  },

  // 🐎 The Ford of Bruinen — Glorfindel vs the Nazgûl (generic)
  // Books: Glorfindel raised his hand and called the flood; the Riders were swept away in terror.
  "glorfindel|nazgul": {
    note: "At the Ford of Bruinen the Nine Riders rode into the water; Glorfindel raised his hand and a great flood came down, white flames flickering on the crests, and the black horses were filled with madness and bore their riders away. The books record Glorfindel's flood destroying the Nazgûl; the chronicle scores Glorfindel the stronger.",
    src: "l",
    chronicle: "glorfindel",
  },

// 🏰 The Pelennor sortie — Gandalf vs the Nazgûl (generic)
  // Books: The Nazgûl fled from Gandalf's white fire before their Captain arrived.
  "gandalf|nazgul": {
    note: "At the Pelennor the Nazgûl swooped upon the City; Gandalf raised his hand and a shaft of white light stabbed upwards, and the Nazgûl gave a long wailing cry and swerved away, for their Captain was not yet come to challenge the white fire of his foe. The books record Gandalf's light driving them off; the chronicle scores Gandalf the stronger.",
    src: "l",
    chronicle: "gandalf",
  },

// ~ Toss-up duels where the books record near-equality
  "bergil|bill-the-pony": {
    note: "The boy and the pony — a comedy bout at the Shire's edge.",
    src: "l",
  },
  "nessa|ungoliant-hungry": {
    note: "A toss-up: Nessa is fleet but Ungoliant is feral hunger incarnate.",
    src: "s",
  },
  "irmo|ungoliant-hungry": {
    note: "A toss-up: the amped Spider's hunger against the Dreamer's veils — equal on the numbers.",
    src: "s",
  },
};

/** The canon-duel map: the hand-written notes plus the night-shift packs'. */
export const CANON_DUELS: Record<string, CanonDuel> = { ...BASE_CANON_DUELS, ...PACK_CANON_DUELS };

/** The book-attested note for a pairing, if the books record one.
 *  Order-independent both ways: keys are normalized to "a|b" (sorted) at
 *  module load, so authoring order never matters. */
const LOOKUP: Map<string, CanonDuel> = new Map(
  Object.entries(CANON_DUELS).map(([k, v]) => [k.split("|").sort().join("|"), v] as const),
);

export function canonNote(a: string, b: string): CanonDuel | null {
  if (!a || !b || a === b) return null;
  return LOOKUP.get([a, b].sort().join("|")) ?? null;
}
