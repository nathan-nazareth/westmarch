import { DICTIONARY } from '../src/content/guide/dictionary.ts';
const entryIndex = Math.floor(Math.random() * DICTIONARY.length);
const entry = DICTIONARY[entryIndex];
// Output as JSON with word, gloss, origin, books, index
const [word, gloss, origin, books] = entry;
console.log(JSON.stringify({ word, gloss, origin, books, index: entryIndex }));
