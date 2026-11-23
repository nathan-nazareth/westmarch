import { readdirSync, writeFileSync } from "node:fs";
import Database from "bun:sqlite";
const db = new Database("db/duels.db", { readonly: true });
const rows = db.query("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const normalize = (s)=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const clean = (s)=>s.replace(/[^a-z0-9]+/g,"");
const slugify = (name)=>normalize(name).replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const files = readdirSync("images").filter(f=>/\.(png|jpe?g|webp|gif|svg)$/i.test(f)).sort();
const stems = new Map();
for(const f of files) stems.set(clean(normalize(f.replace(/\.[^.]+$/,""))), f);
function keysFor(slug,name,aliases_norm){
  const keys=new Set();
  keys.add(clean(slug));
  keys.add(clean(normalize(name)));
  for(const a of String(aliases_norm?? "").split(",")){const t=clean(normalize(a.trim()));if(t)keys.add(t);}
  return keys;
}

let resolved=0,unresolvedCount=0;
const unresolvedRows=[];
const dupes={};
for(const r of rows){
  const keys=keysFor(r.slug,r.name,r.aliases_norm);
  const hits=[...keys].filter(k=>stems.has(k)).map(k=>stems.get(k));
  if(hits.length===0){unresolvedRows.push(r);unresolvedCount++;}
  else if(hits.length>1){dupes[r.slug]=hits;}
  else resolved++;
}

let out="";
out+=`SUMMARY: DB rows=${rows.length} files=${files.length} RESOLVED=${resolved} UNRESOLVED=${unresolvedCount} DUPES=${Object.keys(dupes).length}\n`;
out+=`\n--- DUPLICATES ---\n`;
for(const [slug,hits] of Object.entries(dupes)) out+=`  ${slug}: ${hits.join(", ")}\n`;
out+=`\n--- UNRESOLVED FIGHTERS (${unresolvedCount}) ---\n`;
for(const r of unresolvedRows){
  const keys=[...keysFor(r.slug,r.name,r.aliases_norm)];
  const best=[...keys].filter(k=> {
    for(const [stem] of stems) if(stem.includes(k)||k.includes(stem)) return true;
    return false;
  });
  out+=`  ${r.slug.padEnd(20)} | ${r.name} | keys:[${keys.join(",")}] | near:[${best.join(",")}]\n`;
}
out+=`\n--- ORPHANS (no fighter key) ---\n`;
const allKeys=new Set();
for(const r of rows) for(const k of keysFor(r.slug,r.name,r.aliases_norm)) allKeys.add(k);
const orphans=[];
for(const [stem,f] of stems) if(!allKeys.has(stem)) orphans.push(f);
out+=`count:${orphans.length}\n`;
for(const o of orphans) out+=`  ${o}\n`;
out+=`\n--- ALL STEMS ---\n`;
for(const [stem,f] of [...stems.entries()].sort()) out+=`  ${stem} => ${f}\n`;
writeFileSync("portrait_pipeline_report.txt", out);
console.log(out.slice(0, 6000));
