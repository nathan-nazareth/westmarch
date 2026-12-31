const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const IMAGES = path.join(ROOT, "images");
const files = fs.readdirSync(IMAGES).filter(f => /\.(webp|png|jpe?g|svg|gif)$/i.test(f));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "images.json"), "utf8"));

// Replicate src/portrait.js rules
function slug(s) { return s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function matchPortraitFile(files, keys) {
  // exact file-name match first (case-insensitive)
  for (const key of keys) {
    const found = files.find(f => f.toLowerCase() === key + ".webp" || f.toLowerCase().replace(/\.[^.]+$/, "") === key);
    if (found) return found;
  }
  // slug match
  for (const key of keys) {
    const found = files.find(f => f.toLowerCase().replace(/\.[^.]+$/, "") === key);
    if (found) return found;
  }
  return null;
}

// Parse roster rows
const spec = fs.readFileSync(path.join(ROOT, "src", "content", "roster.ts"), "utf8");
const rows = [...spec.matchAll(/\[\s*"([^"]+)"\s*,\s*(\[[^\]]*\])\s*,\s*"([^"]*)"/g)].map(m => [m[1], m[2], m[3]]);

console.log("Manifest entries:", Object.keys(manifest).length, "Image files:", files.length);
const missing = Object.entries(manifest).filter(([, f]) => !files.includes(f));
console.log("Missing manifest files:", missing.length ? missing : "none");

for (const [name, aliasesRaw, species] of rows) {
  const aliases = JSON.parse(aliasesRaw || "[]");
  const sl = slug(name);
  const keys = [sl, ...aliases.map(slug)].filter((k, i, a) => k && a.indexOf(k) === i);
  const live = matchPortraitFile(files, keys);
  const manifestVal = manifest[sl];
  if ((live ?? undefined) !== (manifestVal ?? undefined)) {
    console.log("DRIFT:", sl, "live=", JSON.stringify(live), "manifest=", JSON.stringify(manifestVal));
  }
}
console.log("Done.");
