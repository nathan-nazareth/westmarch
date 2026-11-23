import { readdirSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys } from "../src/portrait.js";
const IMG_RE=/\.(png|jpe?g|webp|gif|svg)$/i;
const norm=(s:string)=>String(s??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const clean=(s:string)=>s.replace(/[^a-z0-9]+/g,"");
const files=readdirSync("images").filter(f=>IMG_RE.test(f));
const fighters=ROSTER.map(row=>{
  const name=row[0];const slug=slugify(name);
  const all=[row[1]??"",EXTRA_ALIASES[slug]??""].filter(Boolean).join(",");
  const seen=new Set<string>();
  const aliases=all.split(",").map(t=>t.trim()).filter(t=>{const k=t.toLowerCase();if(!t||seen.has(k))return false;seen.add(k);return true;});
  return {name,slug,keys:portraitKeys({slug,name,aliasesNorm:aliases.join(",")})};
});
console.log("── one fighter matched by MORE THAN ONE file (first wins, rest are dead weight) ──");
let n=0;
for(const f of fighters){
  const hits=files.filter(file=>f.keys.has(clean(norm(file.replace(/\.[^.]+$/,"")))));
  if(hits.length>1){console.log(`  ${f.slug}: ${hits.join("  |  ")}`);n++;}
}
if(!n)console.log("  none");
console.log("\n── files whose NORMALISED stem collides with another file's stem ──");
const byStem=new Map<string,string[]>();
for(const file of files){const s=clean(norm(file.replace(/\.[^.]+$/,"")));if(!byStem.has(s))byStem.set(s,[]);byStem.get(s)!.push(file);}
let m=0;
for(const [s,fs] of byStem) if(fs.length>1){console.log(`  ${s}: ${fs.join(" | ")}`);m++;}
if(!m)console.log("  none");
