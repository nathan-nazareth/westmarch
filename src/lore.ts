// ─── Lore regression suite ──────────────────────────────────────────────────
// Canonical one-on-one outcomes from the books. Run: `bun run lore`
// ">"  — the named fighter must win.
// "~"  — near-equal (within 1.5 power): either may win the deterministic
//        roll, reflecting mutual-destruction duels or contested rankings.
import { Database } from "bun:sqlite";
import { join } from "node:path";

const db = new Database(join(import.meta.dir, "..", "db", "duels.db"), { readonly: true });
const P = (slug: string) =>
  (db.query("SELECT name, power FROM characters WHERE slug = ?").get(slug) as { name: string; power: number } | undefined);

const CHECKS: [string, string, ">" | "~", string][] = [
  // ── Powers & Maiar ──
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

  // ── First Age: elves ──
  ["feanor", "fingolfin", ">", "Mightiest of the Noldor in body and mind"],
  ["fingolfin", "hurin", ">", "The elf-king over the mightiest mortal"],
  ["feanor", "maedhros", ">", "The father over the eldest son"],
  ["maedhros", "celegorm", ">", "Greatest of the seven"],
  ["glorfindel", "witch-king-of-angmar", ">", "The Lord of the Nazgûl fled before Glorfindel"],
  ["beleg", "mablung", "~", "The two great captains of Doriath"],
  ["beren", "curufin", ">", "Beren wrestled Curufin down and took his knife"],
  ["tuor", "maeglin", ">", "Tuor threw the traitor from the walls"],

  // ── First Age: men & beasts ──
  ["hurin", "turin", "~", "The mightiest warriors of mortal Men"],
  ["turin", "glaurung", ">", "Turambar slew the dragon and died of it"],
  ["huan", "carcharoth", ">", "The hound died winning his fated duel"],
  ["huan", "draugluin", ">", "First and greatest of the werewolves fell first"],
  ["earendil", "ancalagon", ">", "Cast down the mightiest of dragons"],

  // ── Second Age ──
  ["sauron", "gil-galad", ">", "The Elven-king died facing him (with Elendil)"],
  ["gil-galad", "elendil", "~", "Fell together against Sauron, as peers"],
  ["elendil", "isildur", ">", "The Tall outmatched his son"],
  ["isildur", "anarion", "~", "The two sons of Elendil"],

  // ── Third Age: the great ──
  ["aragorn", "boromir", ">", "The heir of Númenor over the Captain"],
  ["aragorn", "eomer", ">", "Elessar over the Marshal"],
  ["eomer", "eowyn", ">", "The Third Marshal over the shieldmaiden"],
  ["glorfindel", "aragorn", "~", "The Balrog-slayer and the King"],
  ["galadriel", "elrond", ">", "Mightiest and fairest of the Eldar remaining"],
  ["galadriel", "celeborn", ">", "The Lady of Light"],
  ["melian", "galadriel", ">", "Galadriel learned at Melian's feet in Doriath"],
  ["melian", "thingol", ">", "The Maia queen edges the Elf-king"],

  // ── Third Age: the War of the Ring ──
  ["witch-king-of-angmar", "eowyn", ">", "No living man — she needed Merry's dagger"],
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

  // ── Spiders, beasts & hobbitry ──
  ["shelob", "samwise-gamgee", ">", "Sam's sting drove her off, but she favored no one"],
  ["shelob", "gollum", ">", "Gollum worshipped her and feared her"],
  ["gollum", "deagol", ">", "Murder on the bank of the Anduin"],
  ["bandobras-took", "golfimbul", ">", "The head went down the rabbit-hole"],
  ["shadowfax", "bill-the-pony", ">", "Chief of the Mearas"],
  ["bergil", "bill-the-pony", "~", "The boy and the pony — a comedy bout"],
];

let fails = 0;
console.log("── Lore regression suite ──\n");
for (const [a, b, kind, note] of CHECKS) {
  const A = P(a), B = P(b);
  if (!A || !B) { console.log(`✗ MISSING FIGHTER: ${a} vs ${b}`); fails++; continue; }
  const gap = A.power - B.power;
  let pass: boolean;
  let verdict: string;
  if (kind === ">") { pass = gap > 0; verdict = `${A.name} ${A.power} vs ${B.name} ${B.power}`; }
  else { pass = Math.abs(gap) <= 1.5; verdict = `${A.name} ${A.power} ≈ ${B.name} ${B.power} (gap ${Math.abs(gap).toFixed(1)})`; }
  if (!pass) fails++;
  console.log(`${pass ? "✓" : "✗ FAIL"} ${verdict.padEnd(52)} ${note}`);
}
console.log(`\n${CHECKS.length - fails}/${CHECKS.length} lore checks pass`);
if (fails > 0) process.exit(1);
