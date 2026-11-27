import fs from "fs";
const t = fs.readFileSync("src/content/book-outcomes.ts","utf8");
const re = /["']([^"']+) \| ([^"']+)["']\s*:\s*\{/gs;
const entries = [];
let m;
while ((m = re.exec(t))) {
  const start = m.index + m[0].length;
  const block = t.slice(start, start + 400);
  const winner = /winner\s*:\s*["']([^"']*)["']/.exec(block)?.[1] ?? "?";
  const kind = /kind\s*:\s*["']([^"']*)["']/.exec(block)?.[1] ?? "?";
  entries.push(`${m[1]} vs ${m[2]} -> ${winner} (${kind})`);
}
console.log(entries.length + " entries:");
console.log(entries.join("\n"));
