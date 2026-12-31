import { readFileSync, readdirSync } from "node:fs";

const dir = "src/content/guide";
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "dictionary.ts" && f !== "characters.ts" && f !== "free-fair.ts");
const f = files[Math.floor(Math.random() * files.length)];
const lines = readFileSync(`${dir}/${f}`, "utf8").split("\n");
const idxs = [];
lines.forEach((l, i) => { if (/^ {2}"[a-z0-9\-\.]+":\s*\[/.test(l)) idxs.push(i); });
const k = idxs[Math.floor(Math.random() * idxs.length)];
let end = lines.length;
for (let j = k + 1; j < lines.length; j++) {
  if (/^ {2}"[a-z0-9\-\.]+":\s*\[/.test(lines[j]) || /^\};/.test(lines[j])) { end = j; break; }
}
console.log(`FILE: ${f}  LINE: ${k + 1}`);
console.log(lines.slice(k, end).join("\n"));
