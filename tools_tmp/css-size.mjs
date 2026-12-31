import { readFileSync } from "node:fs";
const min = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n/g, " ").replace(/\s+/g, " ").trim();
for (const f of ["public/theme.css", "public/style.css", "public/guide.css", "public/nightshift.css", "public/feedback.css"]) {
  const raw = readFileSync(f, "utf8");
  const m = min(raw);
  console.log(`${f}: ${(raw.length / 1024).toFixed(1)}KB -> min ${(m.length / 1024).toFixed(1)}KB`);
}
const js = ["public/js/arena/main.js", "public/js/guide/main.js", "public/nightshift.js", "public/js/feedback.js"];
let total = 0;
for (const f of js) {
  const m = min(readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, ""));
  total += m.length;
  console.log(`${f}: min ${(m.length / 1024).toFixed(1)}KB`);
}
console.log("main entry modules min total:", (total / 1024).toFixed(1), "KB");
