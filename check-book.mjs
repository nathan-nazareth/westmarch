import { BOOK_OUTCOME_LOOKUP } from './src/content/book-outcomes.ts';
console.log('BOOK_OUTCOME_LOOKUP keys sample:', Object.keys(BOOK_OUTCOME_LOOKUP).slice(0, 10));
console.log('Total:', Object.keys(BOOK_OUTCOME_LOOKUP).length);
// Check a few
Object.entries(BOOK_OUTCOME_LOOKUP).slice(0, 5).forEach(([k, v]) => {
  console.log(`  ${k}: winner=${v.winner} kind=${v.kind} src=${v.src}`);
});