import { readdirSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys } from "../src/portrait.js";

const IMG_RE = /\.(png|jpe?g|webp|gif|svg)$/i;
const norm = (s:string)=>String(s??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const clean = (s:string)=>s.replace(/[^a-z0-9]+/g,"");
const files = readdirSync("images").filter(f=>IMG_RE.test(f)).sort();

const fighters = ROSTER.map((row)=>{
  const name=row[0]; const slug=slugify(name);
  const all=[row[1]??"",EXTRA_ALIASES[slug]??""].filter(Boolean).join(",");
  const seen=new Set<string>();
  const aliases=all.split(",").map(t=>t.trim()).filter(t=>{const k=t.toLowerCase();if(!t||seen.has(k))return false;seen.add(k);return true;});
  return { name, slug, aliases, keys: portraitKeys({slug,name,aliasesNorm:aliases.join(",")}) };
});
const byKey = new Map<string,string[]>();
for (const f of fighters) for (const k of f.keys) { if(!byKey.has(k)) byKey.set(k,[]); byKey.get(k)!.push(f.slug); }

for (const f of files) {
  const stem = clean(norm(f.replace(/\.[^.]+$/,"")));
  const owners = byKey.get(stem) ?? [];
  const slugHit = fighters.find(x=>x.slug===stem);
  const nameHit = fighters.find(x=>clean(norm(x.name))===stem);
  let how = "";
  if (slugHit) how = "slug";
  else if (nameHit) how = "name";
  else if (owners.length) {
    const o = fighters.find(x=>x.slug===owners[0])!;
    const alias = o.aliases.find(a=>clean(norm(a))===stem);
    how = `alias(${alias})` + (owners.length>1?` SHARED+${owners.length-1}`:"");
  }
  const risky = owners.length>1 ? "  <<< SHARED KEY" : "";
  const flags = [];
  if (how.startsWith("alias") && !owners.length) flags.push("NO-OWNER");
  console.log(`${f.padEnd(34)} ${how.padEnd(28)}${owners.join(",").padEnd(28)}${risky}`);
}
