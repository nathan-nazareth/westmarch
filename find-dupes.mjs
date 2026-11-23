import { readdirSync, readFileSync, statSync } from "fs";
import { createHash } from "crypto";

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const hashes = {};
for (const f of files) {
  const buf = readFileSync("images/" + f);
  const hash = createHash("md5").update(buf).digest("hex");
  if (!hashes[hash]) hashes[hash] = [];
  hashes[hash].push(f);
}

console.log("=== Exact duplicate content ===");
for (const [hash, fs] of Object.entries(hashes)) {
  if (fs.length > 1) {
    console.log(fs.join(" <-> "));
  }
}

console.log("\n=== Same size (likely same image) ===");
const sizes = {};
for (const f of files) {
  const stats = statSync("images/" + f);
  if (!sizes[stats.size]) sizes[stats.size] = [];
  sizes[stats.size].push(f);
}
for (const [size, fs] of Object.entries(sizes)) {
  if (fs.length > 1) {
    console.log(`Size ${size}: ${fs.join(", ")}`);
  }
}