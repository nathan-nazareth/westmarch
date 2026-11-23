import { db } from './src/db/index.js';
const allPlaces = db.prepare(`SELECT slug, name, deep FROM places ORDER BY slug`).all() as {slug:string,name:string,deep:string | null}[];
console.log('=== PLACES MISSING OR THIN deep TEXT (< 40 chars) ===');
for (const p of allPlaces) {
  if (!p.deep || p.deep.length < 40) {
    console.log(`${p.slug}\t${p.name}\tdeep.length=${p.deep?.length ?? 'N/A'}\t"${p.deep?.substring(0, 40) ?? 'MISSING'}"`);
  }
}
