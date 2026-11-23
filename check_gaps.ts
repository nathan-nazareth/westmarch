import { BOOK_OUTCOMES, bookOutcome, BOOK_OUTCOME_KEYS } from './src/content/book-outcomes';
import { CANON_DUELS } from './src/content/canon-duels';

// Get all book outcome keys (order-independent)
const bookKeys = new Set(BOOK_OUTCOME_KEYS);

// Build canonical set of sorted keys from canon-duels
const canonKeys = new Set();
for (const k of Object.keys(CANON_DUELS)) {
  canonKeys.add(k.split('|').sort().join('|'));
}

console.log('=== Book outcomes without canon duel notes ===');
const bookOnly = [...bookKeys].filter(k => !canonKeys.has(k));
console.log('Count:', bookOnly.length);
for (const k of bookOnly) {
  const wo = bookOutcome(k.split('|')[0], k.split('|')[1]);
  console.log('  ' + k + ': winner=' + (wo?.winner || 'N/A') + ', kind=' + (wo?.kind || 'N/A') + ', how=' + (wo?.how || 'N/A'));
}

console.log('\n=== Canon duel notes without book outcomes ===');
const canonOnly = [...Object.keys(CANON_DUELS)].filter(k => !canonKeys.has(k.split('|')[0] + '|' + k.split('|')[1]));
console.log('Count:', canonOnly.length);
for (const k of canonOnly) {
  const v = CANON_DUELS[k];
  console.log('  ' + k + ': note=' + (v.note?.substring(0, 50) || '') + ', src=' + v.src);
}
