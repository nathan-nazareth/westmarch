import { bookOutcomeLookup } from './src/content/book-outcomes.ts';
import { canonDuels } from './src/content/canon-duels.ts';
import * as fs from 'fs';

// Build the lookup maps
const bookMap = new Map(
  Object.entries(bookOutcomeLookup).map(([k,v]) => [k.split('|').sort().join('|'), v])
);
const canonMap = new Map(
  Object.entries(canonDuels).map(([k,v]) => [k.split('|').sort().join('|'), v])
);

// Read the tape
const data = fs.readFileSync('data/test-tape-2.jsonl', 'utf-8');
const lines = data.trim().split('\n');

let unexercised = 0;
let missingFromBooks = 0;
let missingFromCanon = 0;

for (const line of lines) {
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