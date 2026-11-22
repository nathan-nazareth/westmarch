// Extract character tags from guide source files
import { GUIDE } from "./src/content/guide/characters.ts";
import { PACK_CHARACTERS } from "./src/content/packs/index.js";

const allChars = { ...GUIDE, ...PACK_CHARACTERS };

console.log("Total characters:", Object.keys(allChars).length);
for (const [slug, [books, desc, deep]] of Object.entries(allChars)) {
  console.log(`${slug}: ${books}`);
}
