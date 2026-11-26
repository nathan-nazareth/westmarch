// Repair the guide content parse breaks and schema violations.
// Idempotent: safe to re-run after a cron rewrite reverts the tree.
//
//  1. places-deep.ts — inner double quotes inside a double-quoted string
//     must be escaped (\").
//  2. elves.ts — a split tuple: the deep text was broken across lines, and
//     some entries carry an extra paragraph that overflows the 3-tuple
//     guide schema [slug, summary, deep].
//  3. world.ts — the shire-messenger-service article lost its body.
//
// The tool used to run every few minutes from the root of the tree, which
// made a wrong rewrite land in every commit. It now lives in scripts/ so it
// is tracked, and it no longer rewrites a file it has nothing to fix.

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
    // Count only the quotes that are NOT already escaped. Counting an
    // escaped quote as a delimiter made the tool re-escape its own output
    // on the second run, which is what re-broke the file.
    const q = [];
    for (let j = 0; j < l.length; j++) {
      if (l[j] !== '"') continue;
      // Is this quote preceded by an odd number of backslashes?
      let backslashes = 0;
      for (let k = j - 1; k >= 0 && l[k] === "\\"; k--) backslashes++;
      if (backslashes % 2 === 1) continue; // already escaped
      q.push(j);
    }
    if (q.length < 4) continue;
    const valOpen = q[2];
    const valClose = q[q.length - 1];
    if (valClose - valOpen < 2) continue;
    const seg = l.split("");
    let changed = false;
    for (let j = valOpen + 1; j < valClose; j++) {
      if (seg[j] !== '"') continue;
      // Normalise any run of backslashes before this quote to a single
      // backslash, so the quote stays escaped and stays escaped on the
      // next run. `\\"` is an escaped backslash followed by a delimiter;
      // `\\\"` is three backslashes and a quote - neither is what we want.
      let backslashes = 0;
      for (let k = j - 1; k >= 0 && seg[k] === "\\"; k--) backslashes++;
      if (backslashes % 2 === 1) continue; // already a single escape
      // Drop the backslash run and write one backslash.
      for (let k = j - 1; k >= j - backslashes; k--) seg[k] = null;
      seg[j] = '\\"';
      changed = true;
      j += 1;
    }
    if (changed) {
      lines[i] = seg.filter((c) => c !== null).join("");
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
//
// The element boundaries come from the parsed AST, not from line offsets:
// a desc that spans two lines used to shift the guess by one, and the tool
// then merged the desc into the deep slot - losing a paragraph of text.
function foldExtraParagraphs(f) {
  const src = fs.readFileSync(f, "utf8");
  const lines = src.split("\n");
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TS);

  /** The inner text of a string literal, escapes left intact. */
  function innerText(line) {
    const s = line.replace(/\r$/, "");
    let body = s;
    if (body.endsWith("\"],")) body = body.slice(0, -3);
    else if (body.endsWith("\",")) body = body.slice(0, -2);
    else if (body.endsWith("\"]")) body = body.slice(0, -2);
    else if (body.endsWith("\"")) body = body.slice(0, -1);
    const first = body.indexOf('"');
    if (first < 0) return null;
    body = body.slice(first + 1);
    return body.length ? body : null;
  }

  /** Collect the string elements of one tuple, with their line spans. */
  function tupleElements(node) {
    if (!ts.isArrayLiteralExpression(node)) return null;
    const els = [];
    for (const el of node.elements) {
      if (!ts.isStringLiteral(el)) continue;
      els.push({
        text: el.text,
        start: el.getStart(sf),
        end: el.getEnd(),
        line: sf.getLineAndCharacterOfPosition(el.getStart(sf)).line,
      });
    }
    return els;
  }

  // Walk the AST for every object-literal property that is an array literal.
  const targets = [];
  function visit(node) {
    if (ts.isPropertyAssignment(node) && ts.isArrayLiteralExpression(node.initializer)) {
      const els = tupleElements(node.initializer);
      if (els && els.length > 3) {
        const name = node.name && ts.isStringLiteral(node.name) ? node.name.text : "?";
        targets.push({
          name,
          els,
          arrStart: node.initializer.getStart(sf),
          arrEnd: node.initializer.getEnd(),
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);

  if (!targets.length) {
    console.log(`  ${f}: no change needed`);
    return;
  }

  // Rewrite each over-long tuple: keep the tag and the desc, fold every
  // element from the third on into ONE deep string.
  const edits = [];
  for (const t of targets) {
    const keep = t.els.slice(0, 2);
    const deep = t.els.slice(2);
    const deepText = deep.map((e) => e.text).join(" ");
    // Replace only the array literal - the key and its `": [` stay put.
    const arrStart = t.arrStart;
    const arrEnd = t.arrEnd;
    const replacement =
      '["' + t.els[0].text + '",\n' +
      '    "' + escapeInner(t.els[1].text) + '",\n' +
      '    "' + escapeInner(deepText) + '"],';
    edits.push({
      start: arrStart,
      end: arrEnd,
      text: replacement,
      name: t.name,
      count: deep.length,
    });
    console.log(`  ${f}: ${t.name} folded ${deep.length - 1} extra paragraph(s)`);
  }

  // Apply the edits from the end of the file backwards.
  edits.sort((a, b) => b.start - a.start);
  let out = src;
  for (const e of edits) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }
  fs.writeFileSync(f, out);
  console.log(`  ${f}: folded ${edits.length} over-long entry/entries`);
}

/** Escape the quotes inside a string that is written with double quotes. */
function escapeInner(text) {
  return text.replace(/"/g, '\\"');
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
