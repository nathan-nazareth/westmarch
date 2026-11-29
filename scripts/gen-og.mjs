// ─── Open Graph cards ─────────────────────────────────────────────────────────
// The share cards are drawn as SVG in public/og/. Social platforms want a
// raster image, so this renders each card to a 1200x630 PNG beside it.
//
//   node scripts/gen-og.mjs
//
// The PNG file name is the SVG stem in lower case with dashes, so
// "The Red Book.svg" becomes "the-red-book.png". The pages point at those
// names in their og:image tags.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const OG_DIR = join(import.meta.dirname, "..", "public", "og");
const WIDTH = 1200;
const HEIGHT = 630;

function pngName(svgName) {
  return svgName.replace(/\.svg$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png";
}

const cards = readdirSync(OG_DIR).filter((name) => name.endsWith(".svg"));
if (cards.length === 0) {
  console.log("no SVG cards in public/og/ — nothing to render");
  process.exit(0);
}

for (const card of cards) {
  const svg = readFileSync(join(OG_DIR, card));
  const out = join(OG_DIR, pngName(card));
  const png = await sharp(svg, { density: 96 })
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .png({ compressionLevel: 9, palette: true, quality: 88 })
    .toBuffer();
  writeFileSync(out, png);
  console.log(`${card} → ${pngName(card)} (${(png.length / 1024).toFixed(1)} kB)`);
}
