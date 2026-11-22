import { DICTIONARY } from "./src/content/guide/dictionary.js";

const allEntries = [...DICTIONARY];
console.log("Total entries:", allEntries.length);
const entry = allEntries[Math.floor(Math.random() * allEntries.length)] as [string, string, string, string];
console.log("WORD:", entry[0]);
console.log("ORIGIN:", entry[2]);
console.log("BOOKS:", entry[3]);
console.log("---GLOSS---");
console.log(entry[1]);
