// Temporary: report how many paragraphs in each local text look truncated
// (i.e. do not end in sentence-ending punctuation).
import { readFileSync } from "fs";

const files = [
  [".tmp-books/silmarillion.txt", "Silmarillion"],
  [".tmp-books/lotrCombined.txt", "LOTR(TwoTowers+ROTK)"],
  [".tmp-books/fot.txt", "Fellowship"],
];

for (const [f, label] of files) {
  const t = readFileSync(f, "utf8");
  const paras = t.split(/\n\s*\n/);
  let trunc = 0;
  let sample = null;
  for (const p of paras) {
    const s = p.trim();
    if (s.length < 200) continue;
    if (!/[.!?…"'\)\]]\s*$/.test(s)) {
      trunc++;
      if (!sample) sample = s.slice(-160);
    }
  }
  console.log(`${label}: ${paras.length} paragraphs, ${trunc} look truncated`);
  if (sample) console.log("   sample tail:", JSON.stringify(sample));
}
