import { DICTIONARY } from "./src/content/guide/dictionary.js";
const all = DICTIONARY;
console.error("total entries:", all.length);
const e = all[Math.floor(Math.random() * all.length)];
console.log(JSON.stringify({ word: e[0], gloss: e[1], origin: e[2], books: e[3] }, null, 2));
