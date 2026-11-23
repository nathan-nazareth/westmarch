const fs = require('fs');
const duels = fs.readFileSync('src/content/canon-duels.ts','utf8');
const outcomes = fs.readFileSync('src/content/book-outcomes.ts','utf8');
const lore = fs.readFileSync('src/content/lore-checks.ts','utf8');

const duelKeys = [...duels.matchAll(/"([^|"]+)\|([^|"]+)":/g)].map(m => m[1]+'|'+m[2]);
const outcomeKeys = [...outcomes.matchAll(/"([^|"]+)\|([^|"]+)":/g)].map(m => m[1]+'|'+m[2]);

const norm = k => k.split('|').sort().join('|');

const dSet = new Set(duelKeys.map(norm));
const oSet = new Set(outcomeKeys.map(norm));

console.log('=== CANON-DUEL keys not in BOOK-OUTCOMES ===');
duelKeys.sort().forEach(k => {
  if (!oSet.has(norm(k))) console.log('  '+k);
});

console.log('\n=== BOOK-OUTCOME keys not in CANON-DUELS ===');
outcomeKeys.sort().forEach(k => {
  if (!dSet.has(norm(k))) console.log('  '+k);
});

console.log('\n=== In both ===');
outcomeKeys.sort().forEach(k => {
  if (dSet.has(norm(k))) console.log('  '+k);
});
