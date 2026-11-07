// ─── Keep production alive and record where it lives ───────────────────────
// The site's home is a Cloudflare Worker deployed from a *temporary* preview
// account. That account's token expires about an hour after it is created, and
// when it does the workers.dev hostname stops resolving: prod goes down until
// a new account is minted and the Worker is deployed again. Each new account
// also gets a new hostname, so the live host has to be written down.
//
// This script does both jobs in one step:
//
//   1. read .westmarch-prod-host — the hostname prod currently answers on;
//   2. check that hostname is alive and that the cached Cloudflare temporary
//      account is still valid (its token has not expired);
//   3. if either has failed, clear the cached account, redeploy the Worker
//      (which mints a fresh account and a fresh hostname) and record it.
//
// Usage:  bun run scripts/production-deploy.ts [--force] [--refresh] [--dry-run]
//
// --force redeploys even when prod is healthy and the account is still valid.
// --refresh redeploys the current tree under the *cached* account, keeping the
//           hostname — the right move when parity reports content drift and
//           production still answers: no rotation, no new hostname, same token.
// --dry-run reports the decision without deploying.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const HOST_FILE = join(ROOT, ".westmarch-prod-host");
const ACCOUNT_FILE = join(process.env.HOME ?? "", ".config/.wrangler/wrangler-temporary-account.toml");
const FORCE = process.argv.includes("--force");
const DRY_RUN = process.argv.includes("--dry-run");
const REFRESH = process.argv.includes("--refresh");

/** The hostname prod answers on, or undefined if nothing is recorded. */
function recordedHost(): string | undefined {
  if (!existsSync(HOST_FILE)) return undefined;
  const line = readFileSync(HOST_FILE, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith("#"));
  return line || undefined;
}

/** When the cached temporary account's token expires, or undefined if there is none. */
function accountExpiry(): string | undefined {
  if (!existsSync(ACCOUNT_FILE)) return undefined;
  const m = readFileSync(ACCOUNT_FILE, "utf8").match(/^expiresAt\s*=\s*"([^"]+)"/m);
  return m?.[1];
}

async function hostAlive(host: string): Promise<boolean> {
  try {
    const res = await fetch(`https://${host}/api/roster`, {
      headers: { "user-agent": "westmarch-deploy-check/1.0" },
      signal: AbortSignal.timeout(20_000),
    });
    return res.status === 200;
  } catch {
    return false;
  }
}

/** Mint a fresh temporary account (the cached one is stale or gone) and deploy. */
function deploy(): string {
  // A cached account is reused by wrangler only while it is still valid;
  // removing the file forces a fresh one, and with it a fresh hostname.
  if (existsSync(ACCOUNT_FILE)) {
    execFileSync("rm", ["-f", ACCOUNT_FILE]);
  }
  // wrangler prints the deployed URL on stderr, and its asset log is far
  // larger than a pipe buffer, so tee both streams to a file and read it back.
  const logFile = join("/tmp", `wrangler-deploy-${Date.now()}.log`);
  execFileSync("bash", [
    "-lc",
    `bun node_modules/wrangler/bin/wrangler.js deploy --temporary > "${logFile}" 2>&1`,
  ], { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
  const out = readFileSync(logFile, "utf8");
  // The hostname is westmarch.<account-slug>.workers.dev — the slug may itself
  // carry digits, and the worker name is separated from the slug by a dot.
  const m = out.match(/https:\/\/([a-z0-9.-]+\.workers\.dev)/);
  if (!m) throw new Error(`could not find the deployed host in wrangler output:\n${out.slice(-800)}`);
  return m[1];
}

/** Write the host file: the hostname first (the parity script reads it), then notes. */
function recordHost(host: string, expiry: string | undefined, previous: string | undefined): void {
  const notes = [
    host,
    "# Live production = Cloudflare Worker (NOT westmarch.vercel.app, which 500s on every /api route).",
    `# Deployed ${new Date().toISOString().replace(/\.\d+Z$/, "Z")} via: bun node_modules/wrangler/bin/wrangler.js deploy --temporary`,
    "#   (needs a `node` on PATH for the build step; `node` is absent, so shim node -> /data/.bun/bin/bun)",
    "# The temporary Cloudflare account's token expires ~1h after the account was created; when it",
    "# expires the workers.dev hostname stops resolving and prod goes down until the next deploy.",
    "# The account is cached in ~/.config/.wrangler/wrangler-temporary-account.toml — delete that file",
    "# to force wrangler to mint a fresh account (and a new hostname) on the next deploy.",
    expiry
      ? `# Current temp-account token expires: ${expiry} (see the toml for the apiToken + the claim URL that turns this temp account into a permanent one).`
      : "# No cached temporary account on disk — the next deploy will mint a fresh one.",
    previous ? `# Previous host: ${previous}.` : null,
    "# Parity check: bun run scripts/production-parity.ts",
    "#   (the script reads this file when no base URL is passed on the command line)",
  ].filter(Boolean);
  writeFileSync(HOST_FILE, notes.join("\n") + "\n");
}

const host = recordedHost();
const expiry = accountExpiry();
const alive = host ? await hostAlive(host) : false;
// Rotate when the cached account is gone, expired, or close enough to expiry
// that the next hourly check could land after the hostname stops resolving.
// The token dies about an hour after the account was created and the checks
// are an hour apart, so "still valid" is not the same as "valid when the next
// run happens".
const MIN_REMAINING_MS = 30 * 60 * 1000;
const remaining = expiry ? new Date(expiry).getTime() - Date.now() : -Infinity;
const accountValid = !!expiry && remaining > 0;
const accountStale = !accountValid || remaining < MIN_REMAINING_MS;

console.log(`recorded host: ${host ?? "(none)"}`);
console.log(`host alive:    ${alive}`);
console.log(
  `account until: ${expiry ?? "(none)"} (valid: ${accountValid}, ` +
    `remaining: ${accountValid ? Math.round(remaining / 60000) + " min" : "none"})`,
);

if (!FORCE && !REFRESH && alive && !accountStale) {
  console.log("\nPRODUCTION IS UP — nothing to do.");
  process.exit(0);
}
if (!FORCE && host && alive) {
  console.log(
    `\nThe cached Cloudflare account expires in ${Math.round(remaining / 60000)} min, ` +
      "before the next hourly check — rotating to a fresh one.",
  );
} else if (!FORCE && host && !alive) {
  console.log("\nThe recorded host is not answering; rotating to a fresh account.");
}

if (REFRESH && !accountValid) {
  console.error(
    "\n--refresh needs a still-valid cached account; it has none (expired or missing). " +
      "Run without --refresh to rotate to a fresh account.",
  );
  process.exit(1);
}

if (DRY_RUN) {
  console.log(
    REFRESH
      ? `\n[dry run] would redeploy under the cached account, keeping https://${host} ` +
          `(account ${accountValid ? "valid" : "expired"}, ` +
          `remaining ${accountValid ? Math.round(remaining / 60000) : 0} min).`
      : `\n[dry run] would rotate to a fresh account (host ${host ?? "(none)"} ` +
          `alive: ${alive}, account ${accountValid ? "valid" : "expired"}, ` +
          `remaining ${accountValid ? Math.round(remaining / 60000) : 0} min).`,
  );
  process.exit(0);
}

if (REFRESH) {
  // Deploy under the cached account: same worker, same hostname, same token —
  // only the content changes. Wrangler reuses the account while it is valid,
  // and deploy() below is what removes it, so we simply never call it here.
  const logFile = join("/tmp", `wrangler-refresh-${Date.now()}.log`);
  execFileSync("bash", [
    "-lc",
    `bun node_modules/wrangler/bin/wrangler.js deploy --temporary > "${logFile}" 2>&1`,
  ], { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
  const out = readFileSync(logFile, "utf8");
  const url = out.match(/https:\/\/([a-z0-9.-]+\.workers\.dev)/);
  if (!url || url[1] !== host) {
    console.error(
      `\nUnexpected result: expected to redeploy to ${host}, got ${url?.[1] ?? "nothing"}.\n` +
        out.slice(-600),
    );
    process.exit(1);
  }
  console.log(`\nRefreshed https://${host} under the cached account (token expires ${expiry}).`);
  console.log("Hostname unchanged — no rotation.");
  process.exit(0);
}

const next = deploy();
const nextExpiry = accountExpiry();
recordHost(next, nextExpiry, host);

console.log(`\nDeployed: https://${next}`);
console.log(`Account token expires: ${nextExpiry ?? "(unknown)"}`);
console.log(`Recorded in ${HOST_FILE}`);
