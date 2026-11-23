import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
const want = process.argv[2];
if (want === "chars") {
  for (const [slug, row] of Object.entries(GUIDE)) console.log(`${slug}\t${row[0]}\t${row[1]?.slice(0,60)}`);
} else if (want === "places") {
  for (const p of PLACES) console.log(`${p[0]}\t${p[3]}\t${p[1]}`);
} else if (want === "dict") {
  for (const d of DICTIONARY) console.log(`${d[0]}\t${d[3]}`);
}
