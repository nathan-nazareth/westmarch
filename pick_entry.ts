import { DICTIONARY } from "./src/content/guide/dictionary.js";

const allEntries = DICTIONARY;
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3], index: allEntries.indexOf(entry), total: allEntries.length }, null, 2));
