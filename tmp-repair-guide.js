// one-shot: repair the guide content parse breaks and schema violations.
// Idempotent: safe to re-run after a cron rewrite reverts the tree.
//
//  1. places-deep.ts — inner double quotes inside a double-quoted string
//     must be escaped (\").
//  2. elves.ts — a split tuple: the deep text was broken across lines, and
//     some entries carry an extra paragraph that overflows the 3-tuple
//     guide schema [slug, summary, deep].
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

// ── 2b. elves.ts — entries with more than 3 elements ────────────────────────
// The guide schema is [slug, summary, deep]. Extra paragraphs overflow it.
// Fold every element after the third into the third, as one string.
function foldExtraParagraphs(f) {
  const lines = fs.readFileSync(f, "utf8").split("\n");

  /** Strip the surrounding quotes from a line that holds one string literal. */
  function literalText(line) {
    const s = line.replace(/\r$/, "");
    const first = s.indexOf('"');
    const last = s.lastIndexOf('"');
    if (first < 0 || last <= first) return null;
    return s.slice(first + 1, last);
  }

  function fold(keyIdx, deepIdx) {
    const key = lines[keyIdx].match(/"([^"]+)":/);
    if (!key) return;

    const extras = [];
    for (let i = deepIdx + 1; i < lines.length; i++) {
      const l = lines[i].replace(/\r$/, "");
      if (!l.trim()) continue;
      const t = literalText(l);
      if (t === null) break;
      extras.push({ idx: i, text: t, closes: /"\],?\s*$/.test(l) });
      if (extras[extras.length - 1].closes) break;
    }
    if (!extras.length) return;

    const deepRaw = lines[deepIdx].replace(/\r$/, "");
    const deepText = literalText(deepRaw);
    if (deepText === null) return;

    const merged = deepText + " " + extras.map((e) => e.text).join(" ");
    const cr = /\r$/.test(lines[deepIdx]) ? "\r" : "";
    lines[deepIdx] = '    "' + merged + '"],' + cr;
    for (const e of extras) lines[e.idx] = "";
    console.log(`  ${f}: ${key[1]} folded ${extras.length} extra paragraph(s)`);
  }

  // Find the key lines first, then fold the later one first so the earlier
  // one's line numbers stay valid.
  const keys = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^  "([^"]+)": \[/);
    if (m) keys.push({ name: m[1], idx: i });
  }

  // Only the entries that overflow the schema need folding; find them by
  // counting the string literals between a key line and its array closer.
  const overflow = [];
  for (const k of keys) {
    let count = 0;
    let closer = -1;
    for (let i = k.idx + 1; i < lines.length; i++) {
      const l = lines[i].replace(/\r$/, "");
      if (!l.trim()) continue;
      if (literalText(l) === null) break;
      count++;
      if (/"\],?\s*$/.test(l)) {
        closer = i;
        break;
      }
    }
    if (count > 2 && closer >= 0) overflow.push({ ...k, count, deeper: k.idx + 2 });
  }

  for (const o of overflow.slice().reverse()) fold(o.idx, o.deeper);
  if (overflow.length) fs.writeFileSync(f, lines.join("\n"));
  console.log(`  ${f}: folded ${overflow.length} over-long entry/entries`);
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
foldExtraParagraphs("src/content/guide/elves.ts");
fixWorld("src/content/guide/world.ts");

for (const f of [
  "src/content/guide/places-deep.ts",
  "src/content/guide/elves.ts",
  "src/content/guide/world.ts",
]) {
  console.log(`${f}: ${parseDiags(f).length} parse diagnostics`);
}
