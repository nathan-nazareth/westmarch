import { DEEP_PLACES } from "./src/content/guide/places-deep.js";

console.log("Thin deep entries (40-120 chars):");
let count = 0;
for (const [slug, deep] of Object.entries(DEEP_PLACES)) {
  if (deep.length >= 40 && deep.length < 120) {
    console.log(slug + " (" + deep.length + "): " + deep.substring(0, 100));
    count++;
  }
}
console.log("Total:", count);
