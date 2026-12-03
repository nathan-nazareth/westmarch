// CliffsNotes run: one pi session per reading-guide chapter, at most N
// concurrent (default 7), each rewriting its own chapter file with a fresh
// summary + analysis, verified by scripts/check-chapter.mjs. Resumable:
// finished chapters are recorded in logs/cliff-state.json and skipped.
//
// Usage: bun scripts/cliff-run.mjs [--workers 7] [--limit N] [--only substr]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { readingBooks } from "../src/content/reading/index.ts";

const slugify = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// CLI flags
const args = process.argv.slice(2);
const flag = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true) : dflt;
};
const WORKERS = Number(flag("workers", 7));
const LIMIT = Number(flag("limit", Infinity));
const ONLY = flag("only", null);

const STATE_PATH = "logs/cliff-state.json";
const SESSION_DIR = "logs/cliff-sessions";
const PI = "C:\\Users\\Admin\\.bun\\bin\\pi.exe";
const SESSION_TIMEOUT_MS = 25 * 60 * 1000;
const ATTEMPTS = 3;

const assignments = [];
for (const book of readingBooks) {
  let n = 0;
  for (const part of book.parts) {
    for (const ch of part.chapters) {
      n += 1;
      const rel = `src/content/reading/chapters/${book.slug}/${String(n).padStart(2, "0")}-${slugify(ch.title)}.ts`;
      assignments.push({
        rel,
        book: book.title,
        part: part.title,
        title: ch.title,
        num: n,
      });
    }
  }
}
const picked = (ONLY
  ? assignments.filter((a) => a.rel.includes(ONLY) || a.title.toLowerCase().includes(String(ONLY).toLowerCase()))
  : assignments).slice(0, LIMIT);

mkdirSync("logs", { recursive: true });
mkdirSync(SESSION_DIR, { recursive: true });
const state = existsSync(STATE_PATH) ? JSON.parse(readFileSync(STATE_PATH, "utf8")) : { done: {}, failed: {} };
const saveState = () => writeFileSync(STATE_PATH, JSON.stringify(state, null, 2));

const brief = (a) => `You are rewriting one chapter of the Westmarch reading guide. Edit ONLY this file:
${a.rel}

Context: chapter ${a.num} of "${a.book}" (${a.part} — "${a.title}"). The guide gives each chapter of the book a reader's companion. Today it has a summary only; your job is a CliffsNotes-style rewrite: a fresh SUMMARY plus a new ANALYSIS.

The file must keep exactly this shape (edit the strings, nothing else):
  import type { ReadingChapter } from "../../types.js";
  export const chapter: ReadingChapter = {
    title: "<keep the existing title exactly>",
    paras: [ /* 3-4 paragraphs */ ],
    analysis: [ /* 2-4 paragraphs */ ],
    /* keep any existing help field unchanged */
  };

paras — the SUMMARY. What happens: the essential people, deeds, sequence. Descriptive, not interpretive. Condense; do not retell scene by scene. Written fresh in your own words.
analysis — what the chapter MEANS. The CliffsNotes distinction: summary tells what the author says, analysis tells what it signifies. Why do events unfold as they do; what does Tolkien accomplish by presenting the chapter this way; motives and inner conflicts; symbols and their weight; how structure carries meaning; how the chapter serves the book's larger themes (and, where genuinely relevant, Tolkien's myth-making, his war experience, his Catholic imagination). Every claim must be supportable from the chapter itself. Make the implicit explicit: the reader should see something they might have missed even after reading the chapter. Analysis must never merely repeat the summary.

Rules:
- Voice: match the guide's existing prose — plain, concrete, quietly witty, short sentences. No markdown, no bullet points, no headings, no newlines inside a string.
- Spoiler promise: the page promises "Nothing here spoils beyond the chapter it describes." Analysis may note how the chapter sets things up, but must NOT reveal later chapters' outcomes.
- Canon: the books themselves (and Tolkien's letters). Never films, games or invented lore.
- NEVER open or quote the book's text: never read .tmp-books/, .tmpwork/, _after/, _baseline/, Python/ or any corpus directory. Write from your own knowledge of the book.
- You may read neighbouring chapter files under ${a.rel.split("/").slice(0, -1).join("/")} for continuity.
- Edit ONLY the assigned file. Never run git. Never commit.

Verify before finishing:
  bun scripts/check-chapter.mjs ${a.rel}
It must print OK. Fix and re-run until it does.${flag("calm", false) ? `

Important, to keep you from stalling: do NOT try to recall the book's exact wording, and do not second-guess canon details. The file's current paras already state exactly what happens in this chapter — treat them as the authority for events and names, and build the summary and analysis from them plus broad, well-established knowledge of the book. Use only names that appear in the file or are universally agreed. Decide quickly, write the file, run the checker, finish. Budget your thinking: a few sentences of planning, then write.` : ""}`;

function runOnce(a) {
  return new Promise((resolve) => {
    const proc = Bun.spawn([PI, "-p", brief(a), "--no-extensions", "--no-skills", "--no-mcp",
      "--session-dir", SESSION_DIR, "--name", `cliff-${a.rel.split("/").pop().replace(/\.ts$/, "")}`],
      { stdout: "pipe", stderr: "pipe" });
    const timer = setTimeout(() => { try { proc.kill(); } catch {} }, SESSION_TIMEOUT_MS);
    proc.exited.then((code) => {
      clearTimeout(timer);
      resolve({ code, killed: code === null || code === undefined ? true : false });
    });
  });
}

async function verify(a) {
  const proc = Bun.spawn(["bun", "scripts/check-chapter.mjs", a.rel], { stdout: "pipe", stderr: "pipe" });
  const out = await new Response(proc.stdout).text();
  const err = await new Response(proc.stderr).text();
  const code = await proc.exited;
  return { ok: code === 0, detail: (out + err).trim().split("\n").slice(0, 6).join(" | ") };
}

async function work(a) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    process.stdout.write(`[${a.rel.split("/").pop()}] session attempt ${attempt}...\n`);
    await runOnce(a);
    const v = await verify(a);
    if (v.ok) return { status: "done", ...v };
    process.stdout.write(`[${a.rel.split("/").pop()}] attempt ${attempt} failed verify: ${v.detail}\n`);
    await new Promise((r) => setTimeout(r, 15000 * attempt));
  }
  return { status: "failed", detail: "verification failed after retries" };
}

let cursor = 0;
let completed = 0;
async function runner(id) {
  while (true) {
    const a = picked[cursor++];
    if (!a) return;
    if (state.done[a.rel]) { completed++; continue; }
    delete state.failed[a.rel];
    const r = await work(a);
    completed++;
    if (r.status === "done") { state.done[a.rel] = { paras: "ok", analysis: "ok" }; delete state.failed[a.rel]; }
    else state.failed[a.rel] = r.detail;
    saveState();
    process.stdout.write(`== ${completed}/${picked.length} ${r.status === "done" ? "OK" : "FAIL"} ${a.rel} ${r.status === "done" ? r.detail : ""}\n`);
  }
}

process.stdout.write(`cliff-run: ${picked.length} chapters, ${WORKERS} workers\n`);
await Promise.all(Array.from({ length: WORKERS }, (_, i) => runner(i)));
const fails = Object.keys(state.failed).length;
process.stdout.write(`cliff-run finished: ${Object.keys(state.done).length} done, ${fails} failed\n`);
process.exit(fails ? 1 : 0);
