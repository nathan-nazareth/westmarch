import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import { readdirSync } from "fs";
import { DatabaseSync } from "node:sqlite";

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const c = chars.find(ch => ch.slug === "gandalf-the-grey");
const keys = portraitKeys(c);
console.log("Gandalf the Grey matches:", matchPortraitFile(files, keys) ?? "NO");
console.log("Image:", matchPortraitFile(files, keys));
