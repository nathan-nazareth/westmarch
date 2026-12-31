// ─── Wave planner ───────────────────────────────────────────────────────────
// Prints the next N pending-but-not-yet-handed-out items as JSON lines the
// orchestrator spawns one subagent each for:
//   {"slug":"...","kind":"...","brief":"/tmp/opencode/deep-read/briefs/x.md"}
//
// Handed-out items are recorded in claims.json so a wave is never handed out
// twice — even if the orchestrating session restarts. pending.json itself is
// NOT modified here: status.ts rebuilds it from disk truth (done items drop
// out on their own), and failed/unfinished items can be re-handed later by
// clearing their claim. Run: bun scripts/deep-read/next-wave.ts [count]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = "/tmp/opencode/deep-read";
const n = Math.max(1, parseInt(process.argv[2] ?? "60", 10));
const pending: string[] = JSON.parse(readFileSync(join(OUT, "pending.json"), "utf8"));
const manifest = JSON.parse(readFileSync(join(OUT, "manifest.json"), "utf8"));
const byKey = new Map(manifest.map((m) => [`${m.kind} ${m.slug}`, m]));
const claimsPath = join(OUT, "claims.json");
const claims: Record<string, 1> = existsSync(claimsPath)
  ? JSON.parse(readFileSync(claimsPath, "utf8"))
  : {};

const wave = [];
for (const key of pending) {
  if (wave.length >= n) break;
  if (claims[key]) continue;
  const m = byKey.get(key);
  if (!m) { console.error(`unknown key ${key}`); process.exit(1); }
  claims[key] = 1;
  wave.push({ slug: m.slug, kind: m.kind, brief: `/tmp/opencode/deep-read/${m.brief}` });
}
writeFileSync(claimsPath, JSON.stringify(claims, null, 1));
for (const w of wave) console.log(JSON.stringify(w));
console.error(`handed out ${wave.length}; claimed total ${Object.keys(claims).length}; pending list unchanged (${pending.length})`);
