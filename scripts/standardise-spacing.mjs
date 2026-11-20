// ── Standardise spacing ────────────────────────────────────────────────────
// Replaces hardcoded px margins/paddings in public/*.css with the theme's
// --space-N variables, where the px value matches a variable exactly.
// Values that do not match any --space-N are reported and left alone.
//
// Run: node scripts/standardise-spacing.mjs
// The script is idempotent — re-running it on already-standardised CSS is a no-op.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const cssDir = join(root, "public");

const CSS_FILES = ["theme.css", "guide.css", "style.css", "nightshift.css"];

function spaceScale(cssText) {
  const scale = {};
  const re = /--space-(\d+):\s*(\d+)px/g;
  let m;
  while ((m = re.exec(cssText)) !== null) {
    scale[parseInt(m[1], 10)] = parseInt(m[2], 10);
  }
  return scale;
}

function pxToVar(px, scale) {
  for (const [n, v] of Object.entries(scale)) {
    if (v === px) return `var(--space-${n})`;
  }
  return null;
}

function standardise(cssText, scale) {
  let out = cssText;
  const remaining = [];
  // Match a margin/padding declaration: the property, its value, and the
  // terminating ; or }. We only replace the value, never the property name,
  // and we skip anything already using var(--space…).
  const re = /(\b(?:margin|padding)(?:-[\w-]+)?\s*:\s*)([^;{}]*?)([;}])/g;
  let m;
  while ((m = re.exec(cssText)) !== null) {
    const prefix = m[1];
    const val = m[2].trim();
    const suffix = m[3];
    if (val.includes("var(--space")) continue;
    const tokens = val.split(/(\s+|,)/);
    let changed = false;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i].trim();
      const mm = t.match(/^(\d+)px$/);
      if (!mm) continue;
      const px = parseInt(mm[1], 10);
      const v = pxToVar(px, scale);
      if (v) {
        tokens[i] = v;
        changed = true;
      } else {
        remaining.push({ px, val });
      }
    }
    if (changed) {
      const newVal = tokens.join("");
      out = out.replace(m[0], prefix + newVal + suffix);
    }
  }
  return { out, remaining };
}

function main() {
  const themeRaw = readFileSync(join(cssDir, "theme.css"), "utf8");
  const scale = spaceScale(themeRaw);
  console.log("Space scale:", scale);
  console.log();

  let totalRemaining = 0;
  for (const f of CSS_FILES) {
    if (f === "theme.css") continue; // the source of truth
    const raw = readFileSync(join(cssDir, f), "utf8");
    const { out, remaining } = standardise(raw, scale);
    if (remaining.length) {
      const counts = {};
      for (const r of remaining) counts[r.px] = (counts[r.px] || 0) + 1;
      console.log(`[${f}] non-standard px values remaining:`);
      for (const px of Object.keys(counts).sort((a, b) => a - b)) {
        console.log(`  ${px}px: ${counts[px]} occurrence(s)`);
      }
      totalRemaining += remaining.length;
    }
    writeFileSync(join(cssDir, f), out);
  }
  console.log(`\nTotal non-standard px values remaining: ${totalRemaining}`);
}

main();