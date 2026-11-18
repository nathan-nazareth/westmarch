import { Database } from "bun:sqlite";
const db = new Database("db/duels.db", { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
console.log(db.query("select slug, books, substr(guide_desc,1,140) d, substr(guide_deep,1,140) dp from characters where slug='grishnakh'").all());
console.log(db.query("select owner,other,relation from relations where owner='grishnakh' or other='grishnakh'").all());
