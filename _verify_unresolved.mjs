import { readFileSync, readdirSync } from "node:fs";
import Database from "bun:sqlite";
const db = new Database("db/duels.db", { readonly: true });
const rows = db.query("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const normalize = (s)=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const clean = (s)=>s.replace(/[^a-z0-9]+/g,"");
const slugify = (name)=>normalize(name).replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const files = readdirSync("images").filter(f=>/\.(png|jpe?g|webp|gif|svg)$/i.test(f));
function keysFor(slug,name,aliases_norm){
  const keys=new Set();
  keys.add(clean(slug));
  keys.add(clean(normalize(name)));
  for(const a of String(aliases_norm?? "").split(",")){const t=clean(normalize(a.trim()));if(t)keys.add(t);}
  return keys;
}
function matchFiles(keys){
  const hits=[];
  for(const f of files){const stem=clean(normalize(f.replace(/\.[^.]+$/,"")));if(keys.has(stem))hits.push(f);}
  return hits;
}
console.log("total files:", files.length);
for(const r of rows){
  const hits=matchFiles(keysFor(r.slug,r.name,r.aliases_norm));
  if(hits.length===0){
    console.log("UNRESOLVED:",r.slug,"|",r.name);
  }
}
