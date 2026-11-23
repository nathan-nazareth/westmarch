import { Database } from "bun:sqlite";
import { join } from "node:path";
const db = new Database(join("db","duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
const q = db.query("SELECT slug, name, power FROM characters").all() as {slug:string,name:string,power:number}[];
const by = new Map(q.map(f=>[f.slug,f]));
for (const s of ["saeros","turin","telchar","thingol","bolg","thorin-oakenshield","faramir","denethor-ii","theoden","eomer","grima","saruman"]) {
  const f = by.get(s);
  console.log(s, "->", f ? `${f.name} ⚡${f.power}` : "NOT FOUND");
}
