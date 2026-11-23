import { ROSTER } from "./src/content/roster.ts";

const objectNames = ["Horn of the Mark", "Arkenstone", "Sceptre of Annúminas", "Andúril", "Anduril"];
for (const obj of objectNames) {
  const found = ROSTER.find(r => r[0] === obj);
  if (found) {
    console.log("Found:", obj);
    console.log("  Full entry:", found);
  } else {
    console.log("NOT in roster:", obj);
  }
}