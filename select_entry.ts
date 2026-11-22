import { BASE_DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";

const allEntries = [...BASE_DICTIONARY, ...PACK_DICTIONARY];
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify(entry));
