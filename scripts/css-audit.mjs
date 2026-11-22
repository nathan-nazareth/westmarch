// ── CSS audit ──────────────────────────────────────────────────────────────
// Scans public/*.css for:
//   1. Unused classes — defined but never referenced in HTML or JS
//   2. Non-compliant spacing — hardcoded px margins/paddings that should
//      use the theme's --space-N scale
//
// Run: node scripts/css-audit.mjs
// Exit 1 on any finding.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const cssDir = join(root, "public");

const CSS_FILES = ["theme.css", "guide.css", "style.css", "nightshift.css"];
const HTML_FILES = ["arena.html", "guide.html", "nightshift.html"];

function stripComments(txt) {
  return txt.replace(/\/\*[\s\S]*?\*\//g, "");
}

function definedClasses(cssText) {
  const classes = new Set();
  // Walk the text and track brace depth; only collect selectors at depth 0
  // (i.e. not nested inside @media / @keyframes / :root blocks — those still
  // define real classes, but a simple split on { is enough here because the
  // selector list is always the text between the previous } and this {).
  const blocks = cssText.split("{");
  for (let i = 0; i < blocks.length - 1; i++) {
    const sel = blocks[i];
    // Skip @-rule headers: they end with { but are not selectors.
    if (/^\s*@/.test(sel)) continue;
    for (const part of sel.split(/[,\s]+/)) {
      const m = part.trim().match(/^\.([A-Za-z][A-Za-z0-9_-]*)/);
      if (m) classes.add(m[1]);
    }
  }
  return classes;
}

function pxDeclarations(cssText) {
  const hits = [];
  const re = /(?:^|[;{])\s*((?:margin|padding)(?:-[\w-]+)?)\s*:\s*([^;{}]*?)(?=;|})/g;
  let m;
  while ((m = re.exec(cssText)) !== null) {
    const prop = m[1];
    const val = m[2].trim();
    if (val.includes("var(--space")) continue;
    if (/\dpx/.test(val)) hits.push({ prop, val });
  }
  return hits;
}

function collectUsageText() {
  let text = "";
  for (const f of HTML_FILES) {
    text += readFileSync(join(cssDir, f), "utf8");
  }
  for (const f of readdirSync(cssDir)) {
    if (f.endsWith(".js")) text += readFileSync(join(cssDir, f), "utf8");
  }
  const jsDir = join(cssDir, "js");
  try {
    function walk(dir) {
      for (const f of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, f.name);
        if (f.isDirectory()) walk(p);
        else if (f.name.endsWith(".js") || f.name.endsWith(".ts"))
          text += readFileSync(p, "utf8");
      }
    }
    walk(jsDir);
  } catch {}
  const workerDir = join(root, "worker");
  try {
    function walk(dir) {
      for (const f of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, f.name);
        if (f.isDirectory()) walk(p);
        else if (f.name.endsWith(".js") || f.name.endsWith(".ts"))
          text += readFileSync(p, "utf8");
      }
    }
    walk(workerDir);
  } catch {}
  return text;
}

function main() {
  const usage = collectUsageText();
  let errors = 0;
  let warnings = 0;

  console.log("=== CSS audit ===\n");

  for (const f of CSS_FILES) {
    const raw = readFileSync(join(cssDir, f), "utf8");
    const css = stripComments(raw);

    const defined = definedClasses(css);
    const unused = [];
    for (const c of defined) {
      const re = new RegExp(
        "(?<![\\w-])" + c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\w-])"
      );
      if (!re.test(usage)) unused.push(c);
    }
    if (unused.length) {
      console.log(`[${f}] UNUSED CLASSES (${unused.length}):`);
      for (const c of unused) console.log(`  .${c}`);
      errors += unused.length;
    }

    const hits = pxDeclarations(css);
    if (hits.length) {
      console.log(`[${f}] HARDCODED px MARGIN/PADDING (${hits.length}):`);
      for (const h of hits) console.log(`  ${h.prop}: ${h.val}`);
      warnings += hits.length;
    }
    console.log();
  }

  console.log(`Result: ${errors} error(s), ${warnings} warning(s)`);
  if (errors > 0) process.exit(1);
}

main();