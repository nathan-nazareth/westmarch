import { DICTIONARY } from "./src/content/guide/dictionary.ts";
const seen = new Map();
for (const [word, gloss, origin, books] of DICTIONARY) {
  const norm = word.toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/['`' -~]/g, "");
  if (seen.has(norm)) console.log("DUP:", word, "as", seen.get(norm));
  seen.set(norm, word);
}
console.log("Total entries:", DICTIONARY.length);
