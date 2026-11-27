import { ROSTER, BASE_ROSTER } from './src/content/roster.ts';
import { PACK_ROSTER } from './src/content/packs/index.js';

console.log('BASE_ROSTER:', BASE_ROSTER.length);
console.log('PACK_ROSTER:', PACK_ROSTER.length);
console.log('ROSTER:', ROSTER.length);

// Check the pack roster entries
console.log('\nPACK_ROSTER entries:');
PACK_ROSTER.forEach(([name, aliases]) => console.log(`  ${name} | ${aliases}`));
