// Temporary probe: count occurrences of names in the local Tolkien corpus.
import { readFileSync } from "fs";
const c = readFileSync("/tmp/corpus.txt", "utf8");
const words = process.argv.slice(2);
for (const w of words) {
  const re = new RegExp(w, "gi");
  const n = (c.match(re) || []).length;
  console.log(w.padEnd(18), n);
}
