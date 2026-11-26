// ─── Wire Cloudflare Workers Builds to this GitHub repo ─────────────────────
//
// The site's GitHub Actions minutes are unpaid, so CI never runs and cannot
// publish the Worker. Cloudflare's own Workers Builds can: it clones the repo
// on a push, runs the build command and publishes the Worker — free, and
// without GitHub Actions.
//
// This script does the wiring once. It needs an API token that carries
// "Workers CI Write" (Account → Workers Builds → Edit) and reads it from the
// environment, so the token never enters the repository or a build log:
//
//   CLOUDFLARE_API_TOKEN=... node scripts/setup-workers-builds.mjs
//
// It is idempotent: running it again re-points the connection and trigger at
// the same repo rather than creating duplicates.
//
// The account id defaults to the one this project deploys to and can be
// overridden with CLOUDFLARE_ACCOUNT_ID.

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID ?? "6057847bec3f2fbdc7c856ce2d955c5f";
const API = "https://api.cloudflare.com/client/v4";
const REPO_OWNER = "nathan-nazareth";
const REPO_NAME = "westmarch";
const WORKER = "westmarch";
const BRANCH = "main";
const BUILD_TOKEN_NAME = "Westmarch Build Token";

const token = process.env.CLOUDFLARE_API_TOKEN;
if (!token) {
  console.error("CLOUDFLARE_API_TOKEN is not set.");
  console.error("Usage: CLOUDFLARE_API_TOKEN=... node scripts/setup-workers-builds.mjs");
  process.exit(1);
}

/** Call the Cloudflare API and surface the error message on failure. */
async function cf(method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { success: false, errors: [{ message: text.slice(0, 300) }] };
  }
  if (!res.ok || json.success === false) {
    const msgs = (json.errors ?? []).map((e) => e.message ?? e).join("; ");
    throw new Error(`${method} ${path} -> ${res.status}: ${msgs || "unknown error"}`);
  }
  return json.result;
}

/**
 * The Worker's system-generated tag. A build trigger binds to this, not to
 * the Worker name — "external_script_id ... is not the Worker name" — and the
 * tag changes on every deploy, so it is read at setup time.
 */
async function workerTag() {
  const scripts = await cf("GET", `/accounts/${ACCOUNT_ID}/workers/scripts`);
  const script = (scripts ?? []).find((s) => s.id === WORKER);
  if (!script) throw new Error(`no Worker named "${WORKER}" on this account`);
  return script.tag;
}

/** The build token the Worker build authenticates to Cloudflare with. */
async function ensureBuildToken() {
  const existing = await cf("GET", `/accounts/${ACCOUNT_ID}/builds/tokens?per_page=100`).catch(
    () => null,
  );
  const found = (existing ?? []).find?.((t) => t.build_token_name === BUILD_TOKEN_NAME);
  if (found) return found;

  return cf("POST", `/accounts/${ACCOUNT_ID}/builds/tokens`, {
    build_token_name: BUILD_TOKEN_NAME,
    build_token_secret: crypto.randomUUID(),
  });
}

async function main() {
  console.log(`Account:  ${ACCOUNT_ID}`);
  console.log(`Worker:   ${WORKER}`);
  console.log(`Repo:     ${REPO_OWNER}/${REPO_NAME} (branch ${BRANCH})`);

  // 1. The Worker's system-generated tag — the trigger binds to this.
  const externalScriptId = await workerTag();
  console.log(`Worker tag: ${externalScriptId}`);

  // 2. A build token: the Worker build authenticates to Cloudflare with it.
  const buildToken = await ensureBuildToken();
  console.log(`Build token: ${buildToken.build_token_name} (${buildToken.build_token_uuid})`);

  // 3. The Git provider connection. PUT upserts, so this is idempotent.
  const connection = await cf("PUT", `/accounts/${ACCOUNT_ID}/builds/repos/connections`, {
    provider_type: "github",
    provider_account_id: REPO_OWNER,
    provider_account_name: REPO_OWNER,
    repo_id: `${REPO_OWNER}/${REPO_NAME}`,
    repo_name: REPO_NAME,
  });
  const connectionUuid = connection?.repo_connection_uuid;
  console.log(`Connection: ${connectionUuid}`);

  // 4. Bind the Worker to that connection on the branch. Delete any earlier
  //    trigger first: one trigger per (Worker, branch) is the rule.
  const triggers = await cf("GET", `/accounts/${ACCOUNT_ID}/builds/triggers?per_page=100`).catch(
    () => null,
  );
  for (const t of triggers ?? []) {
    if (t.script_name === WORKER && (t.branch_includes ?? []).includes(BRANCH)) {
      await cf("DELETE", `/accounts/${ACCOUNT_ID}/builds/triggers/${t.trigger_uuid}`).catch(
        () => {},
      );
      console.log(`Removed the previous trigger ${t.trigger_uuid}`);
    }
  }

  const trigger = await cf("POST", `/accounts/${ACCOUNT_ID}/builds/triggers`, {
    trigger_name: `${WORKER} — ${BRANCH}`,
    repo_connection_uuid: connectionUuid,
    branch_includes: [BRANCH],
    path_includes: ["*"],
    build_command: "npm ci --no-audit --no-fund",
    deploy_command: "npx wrangler deploy",
    external_script_id: externalScriptId,
    build_token_uuid: buildToken.build_token_uuid,
    root_directory: "/",
  });
  console.log(`Trigger: ${trigger?.trigger_uuid ?? "created"}`);

  console.log("");
  console.log("Cloudflare will now build and publish the Worker on every push to");
  console.log(`${BRANCH}. Confirm at https://dash.cloudflare.com/${ACCOUNT_ID}/workers/builds`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
