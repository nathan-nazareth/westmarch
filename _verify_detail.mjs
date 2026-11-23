import { readFileSync, readdirSync } from "node:fs";
import Database from "bun:sqlite";
const db = new Database("db/duels.db", { readonly: true });
const rows = db.query("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const normalize = (s)=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const clean = (s)=>s.replace(/[^a-z0-9]+/g,"");
const slugify = (name)=>normalize(name).replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
const files = readdirSync("images").filter(f=>/\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stems = new Map();
for(const f of files) stems.set(clean(normalize(f.replace(/\.[^.]+$/,""))), f);

function keysFor(slug,name,aliases_norm){
  const keys=new Set();
  keys.add(clean(slug));
  keys.add(clean(normalize(name)));
  for(const a of String(aliases_norm?? "").split(",")){const t=clean(normalize(a.trim()));if(t)keys.add(t);}
  return keys;
}

const targets = ["melkor-prime","ungoliant-hungry","mablung","aegnor","beren","haleth","aerin","finduilas","tar-miriel","tar-atanamir","erendis","lothiriel","ioreth","old-noakes","will-whitfoot","ted-sandyman","dis","tom","huan","horn-of-the-mark","arkenstone","sceptre-of-annuminas","anduril"];
for(const slug of targets){
  const r = rows.find(x=>x.slug===slug);
  if(!r){ console.log(slug,"NOT IN DB"); continue; }
  const keys = keysFor(r.slug,r.name,r.aliases_norm);
  const hits = [...keys].filter(k=>stems.has(k)).map(k=>stems.get(k));
  console.log(`\n${slug} | ${r.name}`);
  console.log("  aliases_norm:", r.aliases_norm);
  console.log("  keys:", [...keys]);
  console.log("  HITS:", hits.length ? hits : "(none)");
}
