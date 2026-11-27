import fs from "fs";
const t = fs.readFileSync("src/content/book-outcomes.ts","utf8");
const re = /["']([^"']+)["']\s*:\s*\{\s*winner\s*:\s*["']([^"']*)["'][^}]*?kind\s*:\s*["']([^"']*)["']/gs;
const out = [];
let m;
while ((m = re.exec(t))) out.push(`${m[1]} -> ${m[2]} (${m[3]})`);
console.log(out.length + " entries:");
console.log(out.join("\n"));
