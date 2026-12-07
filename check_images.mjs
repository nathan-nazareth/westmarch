import { readdirSync } from "node:fs";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

console.log("IMAGE STEMS:");
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  console.log(f + " -> " + stem);
}