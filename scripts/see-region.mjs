// ─── Render a small region at 1:1 — full-resolution ASCII ───────────────────
//   node scripts/see-region.mjs <file> <left> <top> <w> <h>
import sharp from "sharp";
const [file, L, T, W, H] = process.argv.slice(2);
const meta = await sharp(file).metadata();
const left = Math.max(0, Math.min(Number(L), meta.width - 2));
const top = Math.max(0, Math.min(Number(T), meta.height - 2));
const w = Math.min(Number(W) || 160, meta.width - left);
const h = Math.min(Number(H) || 40, meta.height - top);
const { data } = await sharp(file).greyscale()
  .extract({ left, top, width: w, height: h })
  .raw().toBuffer({ resolveWithObject: true });
const RAMP = " .:-=+*#%@";
let out = `\n${file} @ (${left},${top}) ${w}x${h}:\n`;
for (let y = 0; y < h; y += 2) {
  let line = "";
  for (let x = 0; x < w; x++) {
    const v = (data[y * w + x] + data[(y + 1) * w + x]) / 2;
    line += RAMP[Math.min(9, Math.floor(v / 25.6))];
  }
  out += line + "\n";
}
console.log(out);
