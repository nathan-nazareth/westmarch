// Fix 1: Add the "dis" alias to the "Dís" roster entry
// The roster currently has Dís with no aliases (second field is "")
// This "corrects one alias that is blocking a match" by ensuring the alias
// is present in the roster where portrait matching can use it.

import { readFileSync, writeFileSync } from 'fs';

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');

// The Dís roster entry is:
// ["Dís", "", "Dwarf", "Erebor", 75, 72, 78, 70, 60, 120, "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies."]

// I need to replace the empty aliases "" with the proper aliases string
const disOld = `["Dís", "", "Dwarf", "Erebor", 75, 72, 78, 70, 60, 120, "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies."],`;
const disNew = `["Dís", "dis,thorin's sister,sister of thorin,mother of fili and kili,dwarf woman of erebor", "Dwarf", "Erebor", 75, 72, 78, 70, 60, 120, "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies."],`;

if (rosterContent.includes(disOld)) {
  writeFileSync('./src/content/roster.ts', rosterContent.replace(disOld, disNew));
  console.log('Fix 1 applied: Added "dis" alias to Dís roster entry');
} else {
  console.log('Fix 1: Could not find the Dís roster entry to replace');
}
