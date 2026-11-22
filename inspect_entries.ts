import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";

// Note: dictionary.ts exports DICTIONARY which contains both
const entries = DICTIONARY;
console.log(JSON.stringify(entries.map(e => e[0])));
