// ─── Crop the generator's badge off every portrait ───────────────────────────
// Does what the batch websites do — for all 233 at once, locally, free.
// Git holds the originals, so every crop is reversible with:
//   git checkout -- images/
//
// Usage:
//   node scripts/crop-watermark.mjs --dry-run --corner bl --percent 8
//   node scripts/crop-watermark.mjs --only "images/Gandalf the Grey.png" --corner bl --percent 8
//   node scripts/crop-watermark.mjs --all --corner bl --percent 8
//
//   --corner  bl | br | tl | tr    where the badge sits
//   --percent N                    fraction of that EDGE to cut (default 8)
//   --px N                         or a fixed pixel count instead of percent
//   --all | --only <file>          everything, or one file to test first
//   --dry-run                      report what would change, change nothing
//
// A corner badge spans both edges of that corner, so the crop removes a
// strip along BOTH: e.g. bl cuts N% of the height off the bottom AND N% of
// the width off the left. Use the smaller percent that still clears it.
import { readdirSync, statSync, existsSync } from "node:fs";
import { join, basename, extname } from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : dflt;
};

const CORNER = value("corner", "bl");
const PERCENT = Number(value("percent", 0)) || 0;
const PX = Number(value("px", 0)) || 0;
const ONLY = value("only", null);
const DRY = flag("dry-run");
const ALL = flag("all");

if (!ALL && !ONLY) {
  console.log("usage: node scripts/crop-watermark.mjs --all|--only <file> --corner bl|br|tl|tr --percent 8 [--dry-run]");
  process.exit(1);
}
if (!PERCENT && !PX) {
  console.log("say how much to cut: --percent 8  or  --px 40");
  process.exit(1);
}

const DIR = "images";
const files = ONLY
  ? [ONLY.replace(/^images[\\/]/, "")]
  : readdirSync(DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

console.log(`${DRY ? "[dry run] " : ""}cropping the ${CORNER} corner from ${files.length} image(s): cut ${PERCENT ? PERCENT + "% of each edge" : PX + "px of each edge"}\n`);

let changed = 0, skipped = 0, failed = 0, saved = 0;
for (const f of files) {
  const path = join(DIR, f);
  try {
    const meta = await sharp(path).metadata();
    const w = meta.width, h = meta.height;
    // How many pixels to cut from each edge of the corner.
    const cutX = Math.round(PERCENT ? (w * PERCENT) / 100 : Math.min(PX, Math.floor(w / 4)));
    const cutY = Math.round(PERCENT ? (h * PERCENT) / 100 : Math.min(PX, Math.floor(h / 4)));
    if (w - cutX < 40 || h - cutY < 40) {
      console.log(`  skip  ${f} — image too small to crop ${cutX}x${cutY}`);
      skipped++; continue;
    }
    // The region to KEEP: everything except the two strips meeting at that corner.
    const left = CORNER.includes("l") ? cutX : 0;
    const top = CORNER.includes("t") ? cutY : 0;
    const width = w - cutX;
    const height = h - cutY;
    const before = statSync(path).size;
    if (DRY) {
      console.log(`  would  ${f}  ${w}x${h} → ${width}x${height}  (-${cutX}px wide, -${cutY}px tall)`);
      changed++; continue;
    }
    const outFormat = extname(f).toLowerCase().match(/jpe?g/) ? "jpeg" : extname(f).toLowerCase() === ".webp" ? "webp" : "png";
    const buf = await sharp(path)
      .extract({ left, top, width, height })
      [outFormat === "jpeg" ? "jpeg" : outFormat === "webp" ? "webp" : "png"](outFormat === "jpeg" ? { quality: 95 } : {})
      .toBuffer();
    const { writeFileSync } = await import("node:fs");
    writeFileSync(path, buf);
    saved += before - buf.length;
    console.log(`  done   ${f}  ${w}x${h} → ${width}x${height}  (${((before - buf.length) / 1024).toFixed(0)}KB ${before > buf.length ? "smaller" : "larger"})`);
    changed++;
  } catch (e) {
    console.log(`  FAIL   ${f} — ${e.message}`);
    failed++;
  }
}

console.log(`\n${changed} ${DRY ? "would change" : "changed"}, ${skipped} skipped, ${failed} failed${!DRY && saved > 0 ? `, ${(saved / 1048576).toFixed(1)}MB saved` : ""}`);
if (!DRY && changed > 0) {
  console.log("\nNext:");
  console.log("  1. Look at a portrait in the guide — the badge should be gone.");
  console.log("  2. bun start (if not running) and eyeball a few pages.");
  console.log("  3. Happy? Commit. Not happy? git checkout -- images/  restores every original.");
}
