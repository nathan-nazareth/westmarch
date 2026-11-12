import { LORE_CHECKS } from './src/content/lore-checks.js';
console.log('LORE_CHECKS length:', LORE_CHECKS.length);

// Check if we can iterate
let count = 0;
for (const check of LORE_CHECKS) {
  count++;
  if (count > 5) break;
}
console.log('Iterated', count, 'checks successfully');

// Check the last few checks
console.log('Last 3 checks:');
console.log(JSON.stringify(LORE_CHECKS.slice(-3)));
