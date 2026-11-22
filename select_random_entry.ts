import { DICTIONARY } from "./src/content/guide/dictionary.js";

// Select one random entry from the ENTIRE dictionary
const randomIndex = Math.floor(Math.random() * DICTIONARY.length);
const entry = DICTIONARY[randomIndex]!;

console.log("Selected index:", randomIndex);
console.log("Word:", entry[0]);
console.log("Origin:", entry[2]);
console.log("Books:", entry[3]);
console.log("Gloss length:", entry[1].length);
console.log("\n--- GLOSS CONTENT ---");
console.log(entry[1]);
