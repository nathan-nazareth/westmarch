import * as CO from './src/content/book-outcomes.ts';
import * as CD from './src/content/canon-duels.ts';
import { canonNote } from './src/content/canon-duels.ts';

// Get all book outcomes
const bookOutcomes = CO.BOOK_OUTCOMES;

// Check which ones don't have a canon-duel note
console.log("Book outcomes WITHOUT canon-duel note:");
for (const [key, outcome] of Object.entries(bookOutcomes)) {
  const canon = canonNote(key.split("|")[0], key.split("|")[1]);
  if (!canon) {
    console.log(`${key}: kind=${outcome.kind}, winner=${outcome.winner}`);
  }
}
