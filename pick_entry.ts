import { BASE_DICTIONARY } from "./src/content/guide/dictionary.js";
import { PACK_DICTIONARY } from "./src/content/packs/index.js";

const allEntries = [...BASE_DICTIONARY, ...PACK_DICTIONARY];
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify(entry));
||||||| f1929f6
import { readFileSync } from "fs";

const content = readFileSync("./src/content/guide/dictionary.ts", "utf-8");
// Regex to extract the array of arrays
const match = content.match(/const BASE_DICTIONARY: \[string, string, string, string\]\[\] = \[(.*)\];/s);
if (match) {
    const rawArray = match[1];
    // This is a naive parsing but should work for the provided format
    const entries = eval(`[${rawArray}]`);
    const entry = entries[Math.floor(Math.random() * entries.length)];
    console.log(JSON.stringify(entry));
}
||||||| f1929f6
import { DICTIONARY } from "./src/content/guide/dictionary";

const entry = DICTIONARY[Math.floor(Math.random() * DICTIONARY.length)];
console.log(JSON.stringify(entry, null, 2));
||||||| f1929f6
import { DICTIONARY } from "./src/content/guide/dictionary.js";

const allEntries = DICTIONARY;
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3] }, null, 2));
console.error(`Total entries: ${allEntries.length}, picked index: ${allEntries.indexOf(entry)}`);
||||||| c80437b
import { DICTIONARY } from "./src/content/guide/dictionary.js";

const allEntries = DICTIONARY;
const entry = allEntries[Math.floor(Math.random() * allEntries.length)];
console.log(JSON.stringify({ word: entry[0], gloss: entry[1], origin: entry[2], books: entry[3], index: allEntries.indexOf(entry), total: allEntries.length }, null, 2));
||||||| c06022e
import { DICTIONARY } from "./src/content/guide/dictionary.js";

const entry = DICTIONARY[Math.floor(Math.random() * DICTIONARY.length)];
console.log(JSON.stringify(entry, null, 2));
console.log("TOTAL ENTRIES:", DICTIONARY.length);
