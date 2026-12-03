// One-off: recover lost chapter files from the cliff-run session transcripts.
// A concurrent git operation in the shared worktree reverted some rewritten
// chapters to their committed (pre-analysis) state; each chapter's verified
// content lives in its assigned worker session's toolCall entries.
// For each target file: find sessions whose first user message is that
// chapter's brief, collect write/edit toolCalls in chronological order, and
// rebuild candidates (newest window first) until check-chapter passes.
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SESSIONS = "logs/cliff-sessions";
const TARGETS = [
  "the-hobbit/06-out-of-the-frying-pan-into-the-fire.ts",
  "the-lord-of-the-rings/30-helm-s-deep.ts",
  "the-lord-of-the-rings/37-the-black-gate-is-closed.ts",
  "the-silmarillion/23-of-turin-turambar.ts",
  "the-silmarillion/24-of-the-ruin-of-doriath.ts",
  "the-silmarillion/26-of-the-voyage-of-earendil-and-the-war-of-wrath.ts",
  "the-silmarillion/28-of-the-rings-of-power-and-the-third-age.ts",
];
const ABS = (rel) => `src/content/reading/chapters/${rel}`;

const originalOf = (rel) =>
  execFileSync("git", ["show", `HEAD:${ABS(rel)}`], { encoding: "utf8", maxBuffer: 1 << 24 });

function extractCalls(lines, targetRel) {
  const calls = [];
  let assigned = false;
  for (const line of lines) {
    let j;
    try { j = JSON.parse(line); } catch { continue; }
    const msg = j.message;
    if (!msg) continue;
    const flat = typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content);
    if (msg.role === "user" && flat.includes("Edit ONLY this file") && flat.includes(ABS(targetRel))) assigned = true;
    if (msg.role !== "assistant" || !Array.isArray(msg.content)) continue;
    for (const part of msg.content) {
      if (part.type !== "toolCall") continue;
      const a = part.arguments ?? {};
      if (part.name === "write" && a.path === ABS(targetRel) && typeof a.content === "string") {
        calls.push({ kind: "write", content: a.content });
      } else if (part.name === "edit" && a.path === ABS(targetRel) && Array.isArray(a.edits)) {
        calls.push({ kind: "edit", edits: a.edits });
      }
    }
  }
  return { assigned, calls };
}

function applyCalls(base, calls) {
  let content = base;
  for (const c of calls) {
    if (c.kind === "write") content = c.content;
    else for (const e of c.edits) {
      if (content.includes(e.oldText)) content = content.replace(e.oldText, e.newText);
    }
  }
  return content;
}

const files = readdirSync(SESSIONS).filter((f) => f.endsWith(".jsonl")).sort(); // chronological
for (const rel of TARGETS) {
  const windows = []; // per-session call lists, chronological
  for (const f of files) {
    const lines = readFileSync(join(SESSIONS, f), "utf8").split("\n").filter(Boolean);
    const { assigned, calls } = extractCalls(lines, rel);
    if (assigned && calls.length) windows.push({ file: f, calls });
  }
  if (!windows.length) { console.log(`NO SESSIONS for ${rel}`); continue; }
  const base = originalOf(rel);
  let recovered = null;
  // newest window first: try [last], [last two], ... down to the full history
  for (let take = 1; take <= windows.length && !recovered; take++) {
    const slice = windows.slice(-take).flatMap((w) => w.calls);
    const candidate = applyCalls(base, slice);
    if (!candidate.includes("analysis:") || candidate === base) continue;
    writeFileSync(ABS(rel), candidate);
    const r = execFileSync("bun", ["scripts/check-chapter.mjs", ABS(rel)], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    if (r.startsWith("OK")) recovered = { take, sessions: windows.slice(-take).map((w) => w.file.slice(11, 26)) };
  }
  if (recovered) console.log(`RECOVERED ${rel} (from last ${recovered.take} session(s): ${recovered.sessions.join(", ")})`);
  else console.log(`FAILED ${rel} — no transcript candidate passes the checker`);
}
