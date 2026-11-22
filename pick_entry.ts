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
