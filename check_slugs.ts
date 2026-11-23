import { CANON_DUELS } from './src/content/canon-duels';
import { BOOK_OUTCOMES } from './src/content/book-outcomes';
import { bookOutcome, canonNote, BOOK_OUTCOME_KEYS } from './src/content/book-outcomes';

console.log('=== All canon duel keys ===');
for (const k of Object.keys(CANON_DUELS)) {
  console.log(k);
}

console.log('\n=== All book outcome keys ===');
for (const k of BOOK_OUTCOME_KEYS) {
  console.log(k);
}
