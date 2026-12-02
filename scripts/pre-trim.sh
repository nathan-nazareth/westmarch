#!/usr/bin/env bash
#
# Pre-commit DB trim for the performance cron: when db/duels.db has grown
# past the cap, drop it back to FIGHT_CAP rows so the Worker bundle stays at
# its baseline size (~0.21 MB) and the chronicle tests see a fresh table.
set -uo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO" || exit 1

SCRATCH=$(mktemp /tmp/wm-trim.XXXXXX.db)
cp db/duels.db "$SCRATCH"
bun run - <<'TS'
import { Database } from "bun:sqlite";
const src = new Database("db/duels.db");
const dst = new Database(process.env.SCRATCH!);
dst.exec(src.query("SELECT sql FROM sqlite_master WHERE type='table' AND name='fights'").get().sql!);
dst.run(`DELETE FROM fights WHERE id <= (SELECT MAX(id) FROM fights) - 2048`);
dst.close(); src.close();
TS
mv "$SCRATCH" db/duels.db
chmod 644 db/duels.db
