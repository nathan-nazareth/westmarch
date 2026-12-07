// Generate manifest from roster.ts directly (bypasses database issues)
import { ROSTER } from "../src/content/roster.ts";
import { EXTRA_ALIASES } from "../src/content/aliases.ts";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";
import { slugify } from "../src/domain/species.js";

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const map = {};
for (const row of ROSTER) {
  const [name, aliases] = row;
  const slug = slugify(name);
  // Merge roster aliases with EXTRA_ALIASES (same as seed does)
  const allAliases = [aliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const keys = portraitKeys({ slug, name, aliasesNorm: allAliases });
  const file = matchPortraitFile(files, keys);
  if (file) {
    map[slug] = file;
  }
}

mkdirSync("data", { recursive: true });
writeFileSync("data/images.json", JSON.stringify(map, null, 2));
console.log(`data/images.json: ${Object.keys(map).length} portraits mapped`);