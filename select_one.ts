import { DICTIONARY } from "./src/content/guide/dictionary.js";

const entry = DICTIONARY[Math.floor(Math.random() * DICTIONARY.length)]!;

console.log(JSON.stringify({
  word: entry[0],
  gloss: entry[1],
  origin: entry[2],
  books: entry[3]
}, null, 2));
