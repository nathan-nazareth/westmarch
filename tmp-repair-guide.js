// one-shot: repair the parse breaks in the guide content files.
// Idempotent: safe to re-run after a cron rewrite reverts the tree.
//
//  1. places-deep.ts — inner double quotes inside a double-quoted string
//     must be escaped (\").
//  2. elves.ts — a split tuple: the deep text was broken across lines.
//  3. world.ts — the shire-messenger-service article lost its body.

const fs = require("fs");
const ts = require("typescript");

function parseDiags(f) {
  const sf = ts.createSourceFile(
    f,
    fs.readFileSync(f, "utf8"),
    ts.ScriptTarget.ES2022,
    true,
    ts.ScriptKind.TS,
  );
  return sf.parseDiagnostics || [];
}

function report(label, f) {
  const d = parseDiags(f);
  console.log(`${label}: ${d.length} parse diagnostics`);
  return d;
}

// ── 1. places-deep.ts ────────────────────────────────────────────────────────
// Pattern per broken line:  "key": "value ... "inner quote" ... ",
// The value string opens at the 3rd quote and closes at the last one; every
// quote between them is content and must be escaped.
function fixInnerQuotes(f) {
  const lines = fs.readFileSync(f, "utf8").split("\n");
  let fixed = 0;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const q = [];
    for (let j = 0; j < l.length; j++) if (l[j] === '"') q.push(j);
    if (q.length < 4) continue;
    const valOpen = q[2];
    const valClose = q[q.length - 1];
    if (valClose - valOpen < 2) continue;
    const seg = l.split("");
    let changed = false;
    for (let j = valOpen + 1; j < valClose; j++) {
      if (seg[j] === '"') {
        seg[j] = '\\"';
        changed = true;
      }
    }
    if (changed) {
      lines[i] = seg.join("");
      fixed++;
    }
  }
  if (fixed) fs.writeFileSync(f, lines.join("\n"));
  console.log(`  ${f}: escaped inner quotes on ${fixed} line(s)`);
}

// ── 2. elves.ts ──────────────────────────────────────────────────────────────
// The maglor deep text was split into two lines: the first ended with `",`
// and the continuation lost its opening `"`. The celegorm array was closed
// one line early (`"],` on a middle line instead of `",`).
function fixElves(f) {
  const lines = fs.readFileSync(f, "utf8").split("\n");
  let changed = false;

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const trimmed = l.replace(/\r$/, "");
    const q = [];
    for (let j = 0; j < trimmed.length; j++) if (trimmed[j] === '"') q.push(j);

    // A deep-text line whose string never closed: exactly one quote, and the
    // line starts with a quote -> append the closing quote.
    if (q.length === 1 && /^\s*"/.test(trimmed) && !/,\s*$/.test(trimmed)) {
      lines[i] = trimmed + '",' + (/\r$/.test(l) ? "\r" : "");
      changed = true;
      continue;
    }

    // A continuation paragraph with no opening quote but a closing `"],`
    // -> give it an opening quote and the array indent.
    if (q.length === 1 && !/^\s*"/.test(trimmed) && /\],?\s*$/.test(trimmed)) {
      lines[i] = '    "' + trimmed;
      changed = true;
      continue;
    }

    // A middle string that closes the array too early. The array for one
    // entry ends with `"],`; every string before it ends with `",`.
    if (q.length === 2 && /"\],\s*$/.test(trimmed)) {
      // Scan forward for the real closer of this entry: the first line that
      // ends the array. If one exists further down, this line must not.
      for (let k = i + 1; k < lines.length; k++) {
        const nxt = lines[k].replace(/\r$/, "");
        if (!nxt.trim()) continue;
        if (/^\s*"\w[\w-]*":/.test(nxt)) break; // next entry starts
        if (/"\],\s*$/.test(nxt)) {
          lines[i] = trimmed.replace(/"\],\s*$/, '",');
          changed = true;
          break;
        }
      }
      continue;
    }
  }

  if (changed) fs.writeFileSync(f, lines.join("\n"));
  console.log(`  ${f}: ${changed ? "repaired" : "no change needed"}`);
}

// ── 3. world.ts ──────────────────────────────────────────────────────────────
// The shire-messenger-service entry lost its body: the slot holds a copy of
// the start-here body. Restore the real one from the commit that had it.
function fixWorld(f) {
  const lines = fs.readFileSync(f, "utf8").split("\n");
  const idx = lines.findIndex((l) => /^\s*slug: "shire-messenger-service"/.test(l));
  if (idx < 0) {
    console.log(`  ${f}: shire-messenger-service not found`);
    return;
  }
  // The body line is two lines after the slug line.
  const bodyIdx = idx + 3;
  const cur = (lines[bodyIdx] || "").replace(/\r$/, "");
  if (/body:\s*"/.test(cur)) {
    console.log(`  ${f}: body already present`);
    return;
  }
  const { execSync } = require("child_process");
  const body = execSync(
    "git show 5211868:src/content/guide/world.ts | sed -n '429p'",
    { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 },
  ).replace(/\r?\n$/, "");
  lines[bodyIdx] = body + (/\r$/.test(lines[bodyIdx] || "") ? "\r" : "");
  fs.writeFileSync(f, lines.join("\n"));
  console.log(`  ${f}: restored shire-messenger-service body`);
}

console.log("repairing guide content parse breaks");
fixInnerQuotes("src/content/guide/places-deep.ts");
fixElves("src/content/guide/elves.ts");
fixWorld("src/content/guide/world.ts");

for (const f of [
  "src/content/guide/places-deep.ts",
  "src/content/guide/elves.ts",
  "src/content/guide/world.ts",
]) {
  report(f, f);
}
