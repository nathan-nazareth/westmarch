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
  ["morgoth", "sauron", ">", "The first Dark Lord outmatches the second"],
  ["morgoth", "fingolfin", ">", "Fingolfin wounded him but fell"],
  ["morgoth", "feanor", ">", "Fëanor's fury was not enough"],
  ["eonwe", "sauron", ">", "Sauron surrendered to Eönwë rather than fight"],
  ["sauron", "gothmog", ">", "Greatest servant of Melkor over the Balrog-captain"],
  ["gandalf", "saruman", ">", "The White returns greater than the fallen head"],
  ["saruman", "radagast", ">", "Chief of the order over the bird-tamer"],
  ["gothmog", "durins-bane", ">", "Lord of Balrogs"],
  ["gothmog", "ecthelion", ">", "Gothmog outlived Ecthelion in the fountain"],
  ["durins-bane", "glorfindel", ">", "Mutual fall — the Balrog barely outlived him"],
  ["gandalf", "durins-bane", ">", "Gandalf fell, but the Balrog fell first to blade"],

  // ⚔️ First Age: elves ⚔️
  ["feanor", "fingolfin", ">", "Mightiest of the Noldor in body and mind"],
  ["fingolfin", "hurin", ">", "The elf-king over the mightiest mortal"],
  ["feanor", "maedhros", ">", "The father over the eldest son"],
  ["maedhros", "celegorm", ">", "Greatest of the seven"],
  ["glorfindel", "witch-king-of-angmar", ">", "The Lord of the Nazgûl fled before Glorfindel"],
  ["beleg", "mablung", "~", "The two great captains of Doriath"],
  ["beren", "curufin", ">", "Beren wrestled Curufin down and took his knife"],
  ["tuor", "maeglin", ">", "Tuor threw the traitor from the walls"],

  // ⚔️ First Age: men & beasts ⚔️
  ["hurin", "turin", "~", "The mightiest warriors of mortal Men"],
  ["turin", "glaurung", ">", "Turambar slew the dragon and died of it"],
  ["huan", "carcharoth", ">", "The hound died winning his fated duel"],
  ["huan", "draugluin", ">", "First and greatest of the werewolves fell first"],
  ["earendil", "ancalagon", ">", "Cast down the mightiest of dragons"],

  // ⚔️ Second Age ⚔️
  ["sauron", "gil-galad", ">", "The Elven-king died facing him (with Elendil)"],
  ["gil-galad", "elendil", ">", "Fell together against Sauron — the Elven-king above the Exile"],
  ["elendil", "isildur", ">", "The Tall outmatched his son"],
  ["isildur", "anarion", "~", "The two sons of Elendil"],

  // ⚔️ Third Age: the great ⚔️
  ["aragorn", "boromir", ">", "The heir of Númenor over the Captain"],
  ["aragorn", "eomer", ">", "Elessar over the Marshal"],
  ["eomer", "eowyn", ">", "The Third Marshal over the shieldmaiden"],
  ["glorfindel", "aragorn", ">", "The Balrog-slayer above the King — the First Age stands taller"],
  ["turin", "aragorn", ">", "The Bane of Glaurung over Elessar — the First Age's peak of mortal arms"],
  ["galadriel", "elrond", ">", "Mightiest and fairest of the Eldar remaining"],
  ["galadriel", "celeborn", ">", "The Lady of Light"],
  ["melian", "galadriel", ">", "Galadriel learned at Melian's feet in Doriath"],
  ["melian", "thingol", ">", "The Maia queen edges the Elf-king"],

  // ⚔️ Third Age: the War of the Ring ⚔️
  ["witch-king-of-angmar", "eowyn", ">", "No living man - she needed Merry's dagger"],
  ["gandalf", "witch-king-of-angmar", ">", "The White rider over the wraith"],
  ["olog-hai", "eowyn", ">", "The troll-chief broke her arm; Pippin saved her"],
  ["mountain-troll-of-gorgoroth", "eowyn", ">", "The hammer-blow at the Pelennor"],
  ["eowyn", "cave-troll-of-moria", ">", "A trained knight over a dumb beast"],
  ["gimli", "legolas", "~", "Helm's Deep: forty-two to forty-one"],
  ["treebeard", "quickbeam", ">", "Eldest and strongest of the Ents"],
  ["beorn", "bolg", ">", "The bear broke the goblin lines and slew Bolg"],
  ["dain-ironfoot", "azog", ">", "He took Azog's head at Azanulbizar"],
  ["azog", "thorin-oakenshield", ">", "Thorin shielded himself with oak; Dáin finished it"],
  ["glaurung", "smaug", ">", "Father of Dragons — the first flame outburns the last heir"],
  ["smaug", "bard-the-bowman", ">", "It took the Black Arrow and a bare patch"],
  ["smaug", "girion", ">", "Girion's arrows bounced off"],

  // ⚔️ Attested single combats (canon-duel feature) ⚔️
  ["gothmog", "fingon", ">", "Gothmog's axe came through the fire at the Nirnaeth"],
  ["azog", "nain", ">", "Azog slew Náin at Azanulbizar"],
  ["glaurung", "azaghal", ">", "Azaghâl wounded him; the Worm left the field"],
  ["tom-bombadil", "barrow-wight", ">", "He only had to sing"],

  // ⚔️ Spiders, beasts & hobbitry ⚔️
  ["shelob", "samwise-gamgee", ">", "Sam's sting drove her off, but she favored no one"],
  ["shelob", "gollum", ">", "Gollum worshipped her and feared her"],
  ["gollum", "deagol", ">", "Murder on the bank of the Anduin"],
  ["bandobras-took", "golfimbul", ">", "The head went down the rabbit-hole"],
  ["shadowfax", "bill-the-pony", ">", "Chief of the Mearas"],
  ["bergil", "bill-the-pony", "~", "The boy and the pony — a comedy bout"],

  // 🆕 New verified duels this hour (different from prior runs) 🆕
  ["gandalf", "great-goblin", ">", "Glamdring killed the Great Goblin in Goblin-town"],
  ["beren", "carcharoth", "~", "The wolf bit off his hand, and the hound and the wolf took one another's lives"],
  ["morgoth", "thorondor", ">", "Thorondor wounded Morgoth's shoulder, but the Dark Lord prevailed"],
  ["sauron", "celebrimbor", ">", "Sauron took Eregion and put Celebrimbor to the torture"],
  ["morgoth", "ungoliant", ">", "He kept the Silmarils; the Balrogs drove the Spider off"],
  ["celegorm", "dior-eluchil", ">", "Dior slew Celegorm with his own hand in the Second Kinslaying"],
];

/** The canon contract: the hand-written checks plus the night-shift packs'. */
export const LORE_CHECKS: LoreCheck[] = [...BASE_LORE_CHECKS, ...PACK_LORE_CHECKS];