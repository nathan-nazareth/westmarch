import * as fs from 'fs';
import * as BO from './src/content/book-outcomes.ts';
import { BASE_CANON_DUELS, CANON_DUELS } from './src/content/canon-duels.ts';

// Build the lookup maps
const bookMap = BO.BOOK_OUTCOME_LOOKUP;  // already order-independent, keys sorted
const canonMap = new Map(
  Object.entries(CANON_DUELS).map(([k, v]) => [k.split('|').sort().join('|'), v])
);

// Read the tape
const data = fs.readFileSync('data/test-tape-2.jsonl', 'utf-8');
const lines = data.trim().split('\n');

let unexercised = 0;
let missingFromBooks = 0;
let missingFromCanon = 0;

for (const line of lines) {
  if (!line.trim()) continue;
  const d = JSON.parse(line);
  const a = d.a;
  const b = d.b;
  const key = [a, b].sort().join('|');

  const book = bookMap.get(key);
  const canon = canonMap.get(key);

  if (!book && !canon) {
    missingFromBooks++;
    unexercised++;
    console.log('NO BOOK OR CANON:', key);
  } else if (!book) {
    missingFromBooks++;
    console.log('MISSING BOOK BUT HAS CANON:', key);
  } else if (!canon) {
    missingFromCanon++;
    console.log('MISSING CANON BUT HAS BOOK:', key);
  }
}

console.log(`\nTotal pairs in tape: ${lines.length}`);
console.log(`Un exercised (no book, no canon): ${unexercised}`);
console.log(`Missing from books: ${missingFromBooks}`);
console.log(`Missing from canon: ${missingFromCanon}`);