import Database from "bun:sqlite";
const db = new Database("db/duels.db");
const fili = db.query("SELECT slug, books FROM characters WHERE slug = 'fili'").all()[0];
const kili = db.query("SELECT slug, books FROM characters WHERE slug = 'kili'").all()[0];
console.log("fili: books=" + fili.books);
console.log("kili: books=" + kili.books);