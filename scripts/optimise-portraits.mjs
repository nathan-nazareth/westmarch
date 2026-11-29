// ── Re-encode the portraits so a character page does not cost two megabytes ──
//
// The portraits in images/ are full-size PNGs — a good half of them are over
// a megabyte, and the largest are near two. The app draws them at 400px wide
// at most, so every character page was shipping ten times the pixels it
// shows. This rewrites each portrait as a WebP at the size the page actually
// uses.
//
//   node scripts/optimise-portraits.mjs [--max 640] [--quality 82] [--dry]
//
// The file name keeps its stem, so src/portrait.js still matches the picture
// to its fighter (it looks for any of .png/.jpg/.jpeg/.webp). A file that
// does not get smaller keeps the one it had.

import { readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// Run from the project root, like the other image scripts.
const IMAGES = "images";
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf("--" + name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const MAX = Number(flag("max", 640));
const QUALITY = Number(flag("quality", 82));
const DRY = args.includes("--dry");

const files = readdirSync(IMAGES).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
let before = 0, after = 0, changed = 0, kept = 0, failed = 0;

for (const file of files) {
  const path = join(IMAGES, file);
  const originalSize = statSync(path).size;
  before += originalSize;
  const stem = file.replace(/\.(png|jpe?g|webp)$/i, "");
  const target = `${stem}.webp`;
  try {
    const buf = await sharp(path)
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toBuffer();
    if (buf.length >= originalSize && file.toLowerCase().endsWith(".webp")) {
      // Already WebP and no smaller — leave it alone.
      after += originalSize;
      kept++;
      continue;
    }
    if (DRY) {
      after += Math.min(buf.length, originalSize);
      if (buf.length < originalSize) changed++; else kept++;
      console.log(`${file} → ${target}: ${kb(originalSize)} → ${kb(buf.length)}`);
      continue;
    }
    if (buf.length >= originalSize) {
      // The re-encode did not help; keep the original file.
      after += originalSize;
      kept++;
      continue;
    }
    writeFileSync(join(IMAGES, target), buf);
    if (file !== target) unlinkSync(path);
    after += buf.length;
    changed++;
    console.log(`${file} → ${target}: ${kb(originalSize)} → ${kb(buf.length)}`);
  } catch (err) {
    failed++;
    after += originalSize;
    console.error(`! ${file}: ${err.message}`);
  }
}

function kb(n) { return (n / 1024).toFixed(0) + " KB"; }

console.log(
  `\n${files.length} portraits: ${kb(before)} → ${kb(after)} ` +
  `(${changed} re-encoded, ${kept} kept, ${failed} failed)`
);
console.log(`Saved ${kb(before - after)} (${((1 - after / before) * 100).toFixed(1)}%)`);
