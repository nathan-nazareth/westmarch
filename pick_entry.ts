import { DICTIONARY } from "./src/content/guide/dictionary.js";

const entry = DICTIONARY[Math.floor(Math.random() * DICTIONARY.length)];
console.log(JSON.stringify(entry, null, 2));
console.log("TOTAL ENTRIES:", DICTIONARY.length);
