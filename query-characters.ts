import { db } from "./src/db/index.ts";

const rows = db.query('SELECT slug, name, guide_desc, guide_deep, books FROM characters WHERE slug IN ("azog", "bolg", "golfimbul", "meneldor")').all();
console.log(JSON.stringify(rows, null, 2));