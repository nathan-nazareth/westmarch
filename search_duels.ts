import fs from 'fs';

// Look for specific duel outcomes in the books
const silm = fs.readFileSync('.tmp-books/silmarillion.txt', 'utf8');
const lotr = fs.readFileSync('.tmp-books/lotrCombined.txt', 'utf8');

// Search for specific pairings
const searches = [
  // First Age duels
  'Fingolfin.*Morgoth|Morgoth.*Fingolfin',
  'Fëanor.*Gothmog|Gothmog.*Fëanor',
  'Fingon.*Gothmog|Gothmog.*Fingon',
  'Ecthelion.*Gothmog|Gothmog.*Ecthelion',
  'Glorfindel.*Balrog|Balrog.*Glorfindel',
  'Huan.*Sauron|Sauron.*Huan',
  'Lúthien.*Sauron|Sauron.*Lúthien',
  'Lúthien.*Morgoth|Morgoth.*Lúthien',
  'Finrod.*Sauron|Sauron.*Finrod',
  'Beren.*Curufin|Curufin.*Beren',
  'Azaghâl.*Glaurung|Glaurung.*Azaghâl',
  'Eärendil.*Ancalagon|Ancalagon.*Eärendil',
  'Beren.*Carcharoth|Carcharoth.*Beren',
  'Huan.*Carcharoth|Carcharoth.*Huan',
  'Huan.*Draugluin|Draugluin.*Huan',
  'Túrin.*Glaurung|Glaurung.*Túrin',
  'Túrin.*Beleg|Beleg.*Túrin',
  'Húrin.*Mîm|Mîm.*Húrin',
  'Tuor.*Maeglin|Maeglin.*Tuor',
  'Dior.*Celegorm|Celegorm.*Dior',
  'Celebrimbor.*Sauron|Sauron.*Celebrimbor',
  'Tulkas.*Melkor|Melkor.*Tulkas',
  'Eönwë.*Sauron|Sauron.*Eönwë',
  'Morgoth.*Ungoliant|Ungoliant.*Morgoth',
  'Thorondor.*Morgoth|Morgoth.*Thorondor',
  'Melkor.*Finwë|Finwë.*Melkor',
  'Maglor.*Uldor|Uldor.*Maglor',
  'Eöl.*Aredhel|Aredhel.*Eöl',
  
  // Third Age duels
  'Gandalf.*Balrog|Balrog.*Gandalf',
  'Gandalf.*Saruman|Saruman.*Gandalf',
  'Éowyn.*Witch.*king|Witch.*king.*Éowyn',
  'Éowyn.*Fell.*beast|Fell.*beast.*Éowyn',
  'Bilbo.*Gollum|Gollum.*Bilbo',
  'Frodo.*Gollum|Gollum.*Frodo',
  'Sam.*Shelob|Shelob.*Sam',
  'Frodo.*Shelob|Shelob.*Frodo',
  'Bard.*Smaug|Smaug.*Bard',
  'Beorn.*Bolg|Bolg.*Beorn',
  'Dáin.*Azog|Azog.*Dáin',
  'Théoden.*Witch.*king|Witch.*king.*Théoden',
  'Gorbag.*Shagrat|Shagrat.*Gorbag',
  'Éomer.*Uglúk|Uglúk.*Éomer',
  'Grishnákh.*Legolas|Legolas.*Grishnákh',
  'Pippin.*Troll|Troll.*Pippin',
  'Gríma.*Saruman|Saruman.*Gríma',
  'Tom.*Bombadil.*Barrow|Barrow.*Tom.*Bombadil',
  'Tom.*Bombadil.*Willow|Willow.*Tom.*Bombadil',
  'Gandalf.*Great.*Goblin|Great.*Goblin.*Gandalf',
  'Watcher.*Óin|Óin.*Watcher',
  'Eärnur.*Witch.*king|Witch.*king.*Eärnur',
  'Gimli.*Legolas|Legolas.*Gimli',
];

for (const pattern of searches) {
  const regex = new RegExp(pattern, 'gi');
  const matches = [...silm.matchAll(regex)].concat([...lotr.matchAll(regex)]);
  if (matches.length > 0) {
    console.log(`\n=== ${pattern} ===`);
    for (const m of matches.slice(0, 3)) {
      const idx = m.index || 0;
      const context = (silm + lotr).substring(Math.max(0, idx - 50), idx + m[0].length + 50);
      console.log(`  ...${context}...`);
    }
  }
}
