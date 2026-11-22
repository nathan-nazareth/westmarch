import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";

const all = [...DICTIONARY, ...PACK_DICTIONARY];
console.log("total entries:", all.length);
const e = all[Math.floor(Math.random() * all.length)];
console.log("WORD:", e[0]);
console.log("ORIGIN:", e[2], "| BOOKS:", e[3]);
console.log("GLOSS LEN:", e[1].length);
console.log("----- GLOSS -----");
console.log(e[1]);
||||||| f1929f6
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";
const allEntries = [...DICTIONARY, ...PACK_DICTIONARY];
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3], index: allEntries.indexOf(entry), total: allEntries.length }, null, 2));
