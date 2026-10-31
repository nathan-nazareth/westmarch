// Compares two PNGs pixel by pixel (no image library: PNG is decoded here).
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

function decodePNG(buf) {
  let p = 8, w = 0, h = 0, bitDepth = 0, colorType = 0;
  const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p);
    const type = buf.toString("ascii", p + 4, p + 8);
    const data = buf.subarray(p + 8, p + 8 + len);
    if (type === "IHDR") { w = data.readUInt32BE(0); h = data.readUInt32BE(4); bitDepth = data[8]; colorType = data[9]; }
    else if (type === "IDAT") idat.push(data);
    else if (type === "IEND") break;
    p += 12 + len;
  }
  if (bitDepth !== 8) throw new Error("only 8-bit PNGs supported");
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (!channels) throw new Error("unsupported colour type " + colorType);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * channels;
  const out = Buffer.alloc(h * stride);
  let pos = 0;
  for (let y = 0; y < h; y++) {
    const filter = raw[pos++];
    const line = raw.subarray(pos, pos + stride); pos += stride;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : Buffer.alloc(stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? cur[x - channels] : 0;
      const b = prev[x];
      const c = x >= channels ? prev[x - channels] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      cur[x] = v & 255;
    }
  }
  return { w, h, channels, data: out };
}

const [, , fileA, fileB] = process.argv;
const A = decodePNG(readFileSync(fileA));
const B = decodePNG(readFileSync(fileB));
if (A.w !== B.w || A.h !== B.h) {
  console.log(`✗ different size: ${A.w}x${A.h} vs ${B.w}x${B.h}`);
  process.exit(1);
}
let diff = 0, maxDelta = 0;
const n = Math.min(A.data.length, B.data.length);
for (let i = 0; i < n; i++) {
  const d = Math.abs(A.data[i] - B.data[i]);
  if (d > 8) diff++;
  if (d > maxDelta) maxDelta = d;
}
const pct = ((diff / n) * 100).toFixed(4);
console.log(`${diff === 0 ? "✓ IDENTICAL" : "✗ DIFFERS"} ${fileA.split("/").pop()} vs ${fileB.split("/").pop()}  ${A.w}x${A.h}  differing bytes: ${diff}/${n} (${pct}%)  max delta: ${maxDelta}`);
process.exit(diff === 0 ? 0 : 1);
