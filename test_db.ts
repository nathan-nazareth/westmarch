import { open } from "bun:sqlite";

const db = open("db/duels.db");
const rows = db.query("SELECT slug, books, guide_desc, guide_deep FROM characters WHERE slug IN ('gwaihir', 'landroval', 'meneldor', 'thorondor', 'quickbeam', 'skinbark', 'leaflock', 'treebeard')").all();
console.log(JSON.stringify(rows, null, 2));