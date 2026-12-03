// Validates one reading-guide chapter file: the exported `chapter` must be a
// complete CliffsNotes-style companion — title, 3–5 summary paragraphs and
// 2–4 analysis paragraphs. Prints OK and exits 0, or the reason and exits 1.
// Usage: bun scripts/check-chapter.mjs src/content/reading/chapters/.../NN-....ts
const file = process.argv[2];
if (!file) { console.error("usage: bun scripts/check-chapter.mjs <chapter-file>"); process.exit(1); }

const problems = [];
const bad = (msg) => problems.push(msg);

const { chapter } = await import(`${process.cwd()}/${file}`);
if (!chapter || typeof chapter !== "object") bad("no exported `chapter` object");

const isPara = (p) =>
  typeof p === "string" && p.trim().length >= 40 && p === p.trim() &&
  !p.includes("\n") && !p.includes("<") && !p.includes(">") &&
  !p.includes("**") && !p.includes("#");

const title = chapter?.title;
if (typeof title !== "string" || title.trim().length < 2) bad("bad title");

const paras = chapter?.paras;
if (!Array.isArray(paras) || paras.length < 3 || paras.length > 5) {
  bad(`paras must be 3–5 paragraphs, got ${Array.isArray(paras) ? paras.length : typeof paras}`);
} else {
  paras.forEach((p, i) => { if (!isPara(p)) bad(`paras[${i}] fails prose check: ${JSON.stringify(String(p).slice(0, 60))}`); });
}

const analysis = chapter?.analysis;
if (!Array.isArray(analysis) || analysis.length < 2 || analysis.length > 4) {
  bad(`analysis must be 2–4 paragraphs, got ${Array.isArray(analysis) ? analysis.length : typeof analysis}`);
} else {
  analysis.forEach((p, i) => {
    if (!isPara(p)) bad(`analysis[${i}] fails prose check: ${JSON.stringify(String(p).slice(0, 60))}`);
    if (/^in this chapter|^this chapter (opens|begins|starts|shows|tells)/i.test(p.trim())) {
      bad(`analysis[${i}] retells instead of interpreting: starts with "${p.trim().slice(0, 40)}"`);
    }
  });
}

if (chapter?.help !== undefined && typeof chapter.help !== "string") bad("help must be a string if present");

const extra = Object.keys(chapter ?? {}).filter((k) => !["title", "paras", "analysis", "help"].includes(k));
if (extra.length) bad(`unexpected keys: ${extra.join(", ")}`);

if (problems.length) {
  console.error(`FAIL ${file}`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`OK ${file} — ${paras.length} summary + ${analysis.length} analysis paragraphs`);
