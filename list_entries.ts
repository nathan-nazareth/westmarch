import { BASE_DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";

const allEntries = [...BASE_DICTIONARY, ...PACK_DICTIONARY];
allEntries.forEach(e => console.log(e[0]));
