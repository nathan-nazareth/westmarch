import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";
const allEntries = [...DICTIONARY, ...PACK_DICTIONARY];
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3], index: allEntries.indexOf(entry), total: allEntries.length }, null, 2));
