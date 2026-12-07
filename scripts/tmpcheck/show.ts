import { PLACES } from "../../src/content/guide/world.js";
import { DEEP_PLACES } from "../../src/content/guide/places-deep.js";
for (const s of process.argv.slice(2)) {
  const p = PLACES.find(p=>p[0]===s)!;
  console.log("### " + s + " | " + p[1] + " | type=" + p[2] + " | books=" + p[3]);
  console.log("DESC: " + p[4]);
  console.log("DEEP: " + (DEEP_PLACES[s] ?? "(none)"));
  console.log();
}
