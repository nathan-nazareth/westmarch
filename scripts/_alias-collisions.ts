import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys } from "../src/portrait.js";

const fighters = ROSTER.map((row) => {
  const name = row[0]; const slug = slugify(name);
  const all = [row[1] ?? "", EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const seen = new Set<string>();
  const aliases = all.split(",").map(t=>t.trim()).filter(t=>{const k=t.toLowerCase(); if(!t||seen.has(k))return false; seen.add(k); return true;});
  return { name, slug, aliases, keys: portraitKeys({slug,name,aliasesNorm:aliases.join(",")}) };
});
const owner = new Map<string, string[]>();
for (const f of fighters) for (const k of f.keys) {
  if (!owner.has(k)) owner.set(k, []);
  owner.get(k)!.push(f.slug);
}
console.log("── alias/slug keys claimed by MORE THAN ONE fighter ──");
let n=0;
for (const [k, slugs] of [...owner].sort()) {
  if (slugs.length>1) { console.log(`  "${k}" → ${slugs.join(", ")}`); n++; }
}
if (!n) console.log("  None");
console.log("\n── roster entries with empty aliases ──");
for (const f of fighters) if (!f.aliases.length) console.log(`  ${f.slug} (${f.name})`);
