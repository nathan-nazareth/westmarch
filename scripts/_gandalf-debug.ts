import { readdirSync } from "node:fs";
import { Database } from "bun:sqlite";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";
const db=new Database("db/duels.db",{readonly:true});
const c=db.prepare("SELECT slug,name,aliases_norm FROM characters WHERE slug LIKE 'gandalf%'").all() as any[];
db.close();
console.log(JSON.stringify(c,null,1));
const files=readdirSync("images").filter(f=>/\.(png|jpe?g|webp|gif|svg)$/i.test(f)).sort();
for(const row of c){
  const k=portraitKeys({slug:row.slug,name:row.name,aliases_norm:row.aliases_norm});
  console.log(row.slug, "keys:", [...k], "-> match:", matchPortraitFile(files,k));
}
