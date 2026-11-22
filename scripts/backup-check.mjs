// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| c06022e
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| c6c48c4
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| c06022e
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| c80437b
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| c06022e
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| e2331f5
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| 883dc17
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
||||||| fe9b581
// ─── Is data/backups/duels.db stale? ────────────────────────────────────────
//
// Compares the committed backup against the live db/duels.db on two axes:
//   1. roster shape — character count and a checksum of the seeded data
//      (name/slug/faction/power), so a retune or a roster edit is detected;
//   2. chronicle depth — the highest fight id, so duels fought since the
//      backup was taken are not silently dropped by a re-backup.
//
// Prints "fresh" (exit 0) or "stale: <reason>" (exit 1).
import { Database } from "bun:sqlite";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DB = join(HERE, "..", "db", "duels.db");
const BACKUP = join(HERE, "..", "data", "backups", "duels.db");

if (!existsSync(BACKUP)) {
  console.log("stale: no backup at data/backups/duels.db");
  process.exit(1);
}

const live = new Database(DB, { readonly: true });
const backed = new Database(BACKUP, { readonly: true });

function rosterFingerprint(db) {
  const rows = db.query(
    "SELECT name, slug, faction, power FROM characters ORDER BY slug"
  ).all();
  const h = createHash("sha256");
  for (const r of rows) h.update(JSON.stringify(r) + "|");
  return { count: rows.length, hash: h.digest("hex").slice(0, 16) };
}

function maxFightId(db) {
  const r = db.query("SELECT MAX(id) AS m FROM fights").get();
  return r?.m ?? 0;
}

const reasons = [];
const lf = rosterFingerprint(live);
const bf = rosterFingerprint(backed);
if (lf.count !== bf.count) reasons.push(`roster count ${bf.count} → ${lf.count}`);
if (lf.hash !== bf.hash) reasons.push("roster data changed");
if (maxFightId(live) !== maxFightId(backed)) {
  reasons.push(`chronicle depth ${maxFightId(backed)} → ${maxFightId(live)}`);
}

if (reasons.length) {
  console.log("stale: " + reasons.join("; "));
  process.exit(1);
}
console.log("fresh: backup matches db/duels.db");
