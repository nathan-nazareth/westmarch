import { resolveFight, powerScore } from './src/domain/combat.ts';
import { ROSTER } from './src/content/roster.ts';

// Key pairings from lore checks to check against canon-duels and book-outcomes
const pairs = [
  ["Glorfindel", "Witch-king of Angmar"],
  ["Éowyn", "Witch-king of Angmar"],
  ["Gandalf", "Witch-king of Angmar"],
  ["Túrin", "Glaurung"],
  ["Fingolfin", "Morgoth (Diminished)"],
  ["Huan", "Sauron"],
  ["Lúthien", "Sauron"],
  ["Lúthien", "Morgoth (Diminished)"],
  ["Fëanor", "Gothmog"],
  ["Glorfindel", "Durin's Bane"],
  ["Bilbo Baggins", "Gollum"],
  ["Beren", "Carcharoth"],
  ["Frodo Baggins", "Shelob"],
  ["Frodo Baggins", "Gollum"],
  ["Éomer", "Uglúk"],
  ["Grishnákh", "Legolas"],
  ["Gorbag", "Shagrat"],
  ["Celegorm", "Dior Eluchíl"],
  ["Celebrimbor", "Sauron"],
  ["Morgoth (Diminished)", "Ungoliant (Hungry)"],
  ["Morgoth (Diminished)", "Thorondor"],
  ["Tuor", "Maeglin"],
  ["Túrin", "Brandir"],
  ["Húrin", "Mîm"],
  ["Finwë", "Melkor (Prime)"],
  ["Maglor", "Uldor the Accursed"],
  ["Eöl", "Aredhel"],
  ["Gandalf", "Great Goblin"],
  ["Gandalf", "Durin's Bane"],
  ["Gandalf the Grey", "Durin's Bane"],
  ["Ecthelion", "Gothmog"],
  ["Fingon", "Gothmog"],
  ["Azog", "Náin"],
  ["Azog", "Dáin Ironfoot"],
  ["Beorn", "Bolg"],
  ["Bard the Bowman", "Smaug"],
  ["Samwise Gamgee", "Shelob"],
  ["Déagol", "Gollum"],
  ["Mountain-troll of Gorgoroth", "Peregrin Took"],
  ["Gríma", "Saruman"],
  ["Barrow-wight", "Tom Bombadil"],
  ["Gimli", "Legolas"],
  ["Tulkas", "Melkor (Prime)"],
  ["Eönwë", "Sauron"],
];

for (const [aName, bName] of pairs) {
  const a = ROSTER.find(r => r[0] === aName);
  const b = ROSTER.find(r => r[0] === bName);
  if (!a || !b) {
    console.log(`${aName} vs ${bName}: NOT FOUND`);
    continue;
  }
  const as = {slug: aName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''), name: a[0], strength: a[4], mental: a[5], weapon: a[6], agility: a[7], experience: a[8], age: a[9], maxAge: a[11]?.[0] || 4000, vigor: a[11]?.[1] || 'M'};
  const bs = {slug: bName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''), name: b[0], strength: b[4], mental: b[5], weapon: b[6], agility: b[7], experience: b[8], age: b[9], maxAge: b[11]?.[0] || 4000, vigor: b[11]?.[1] || 'M'};
  const res = resolveFight(as, bs);
  console.log(`${aName} (⚡${res.winner.power}) vs ${bName} (⚡${res.loser.power}) -> winner: ${res.winner.name}`);
}
