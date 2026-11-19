import { DEEP_PLACES } from "./src/content/guide/places-deep.ts";
import { PLACES } from "./src/content/guide/world.ts";

const entries: {slug: string, length: number, text: string}[] = [];

for (const [slug, text] of Object.entries(DEEP_PLACES)) {
  entries.push({slug, length: text.length, text});
}

entries.sort((a, b) => a.length - b.length);

console.log("Shortest 20 deep entries:");
for (let i = 0; i < 20; i++) {
  const e = entries[i];
  console.log(`${e.slug}: ${e.length} chars - "${e.text.substring(0, 100)}..."`);
}
