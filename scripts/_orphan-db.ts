import { readdirSync } from "node:fs";
import { Database } from "bun:sqlite";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";
const IMG_RE=/\.(png|jpe?g|webp|gif|svg)$/i;
const files=readdirSync("images").filter(f=>IMG_RE.test(f)).sort();
const db=new Database("db/duels.db",{readonly:true});
const chars=db.prepare("SELECT slug,name,aliases_norm FROM characters").all() as any[];
db.close();
// For each file, which DB characters claim it?
const claimers=new Map<string,string[]>();
for(const c of chars){
  const keys=portraitKeys({slug:c.slug,name:c.name,aliases_norm:c.aliases_norm});
  for(const f of files){
    const stem=f.replace(/\.[^.]+$/,"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"");
    if(keys.has(stem)){ if(!claimers.has(f))claimers.set(f,[]); claimers.get(f)!.push(c.slug); }
  }
}
console.log("── files claimed by NO db character (orphans) ──");
let n=0;
for(const f of files) if(!claimers.has(f)){console.log("  "+f);n++;}
if(!n)console.log("  none");
console.log("\n── files claimed by MORE THAN ONE db character (collision) ──");
let m=0;
for(const [f,s] of claimers) if(s.length>1){console.log(`  ${f} -> ${s.join(", ")}`);m++;}
if(!m)console.log("  none");
console.log("\n── db characters with no file (monogram) ──");
const hit=new Set<string>();
for(const c of chars) if(matchPortraitFile(files,portraitKeys({slug:c.slug,name:c.name,aliases_norm:c.aliases_norm}))) hit.add(c.slug);
for(const c of chars) if(!hit.has(c.slug)) console.log(`  ${c.slug}`);
