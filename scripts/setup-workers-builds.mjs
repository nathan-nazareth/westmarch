// ─── Wire Cloudflare Workers Builds to this GitHub repo ─────────────────────
//
// The site's GitHub Actions minutes are unpaid, so CI never runs and cannot
// publish the Worker. Cloudflare's own Workers Builds can: it clones the repo
// on a push, runs the build and publishes the Worker — free, and without
// GitHub Actions.
//
// This script does the wiring. It needs an API token that carries
// "Workers CI Write" (Account → Workers Builds → Edit) and reads it from the
// environment, so the token never enters the repository or a build log:
//
//   CLOUDFLARE_API_TOKEN=... node scripts/setup-workers-builds.mjs
//
// It is safe to re-run. The Git provider connection is upserted, and the
// trigger is updated in place rather than duplicated.
//
// Two details the API does not explain:
//
//   · a trigger binds to the Worker's system-generated tag, not to the Worker
//     name — "external_script_id ... is not the Worker name" — and the tag
//     changes on every deploy, so the tag is read and refreshed here;
//   · the connection is created by the dashboard's GitHub App flow, so a
//     connection that already exists is reused rather than replaced.
//
// The account id defaults to the one this project deploys to and can be
// overridden with CLOUDFLARE_ACCOUNT_ID.

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID ?? "6057847bec3f2fbdc7c856ce2d955c5f";
const API = "https://api.cloudflare.com/client/v4";
const REPO_OWNER = "nathan-nazareth";
const REPO_NAME = "westmarch";
const WORKER = "westmarch";
const BRANCH = "main";
const BUILD_TOKEN_NAME = "westmarch build token";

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
  const found = (existing ?? []).find?.(
    (t) => t.build_token_name === BUILD_TOKEN_NAME && t.owner_type === "user",
  );
  if (found) return found;

  return cf("POST", `/accounts/${ACCOUNT_ID}/builds/tokens`, {
    build_token_name: BUILD_TOKEN_NAME,
    build_token_secret: crypto.randomUUID(),
  });
}

/**
 * The Git provider connection. The dashboard's GitHub App flow creates it, so
 * an existing connection is reused: re-creating one fails with a server error
 * because the app is already bound to the repository.
 */
async function ensureRepoConnection() {
  const connections = await cf(
    "GET",
    `/accounts/${ACCOUNT_ID}/builds/repos/connections?per_page=100`,
  ).catch(() => null);
  const found = (connections ?? []).find?.(
    (c) => c.provider_type === "github" && c.repo_name === REPO_NAME,
  );
  if (found) return found;

  return cf("PUT", `/accounts/${ACCOUNT_ID}/builds/repos/connections`, {
    provider_type: "github",
    provider_account_id: REPO_OWNER,
    provider_account_name: REPO_OWNER,
    repo_id: `${REPO_OWNER}/${REPO_NAME}`,
    repo_name: REPO_NAME,
  });
}

/**
 * The trigger the account's existing builds ran under. The trigger's id is
 * not in the build metadata, so the trigger list is tried first and the
 * build history is the fallback.
 */
async function findTrigger() {
  const triggers = await cf(
    "GET",
    `/accounts/${ACCOUNT_ID}/builds/triggers?per_page=100`,
  ).catch(() => null);
  const found = (triggers ?? []).find?.(
    (t) =>
      t.trigger_name === `${WORKER} — ${BRANCH}` ||
      ((t.branch_includes ?? []).includes(BRANCH) &&
        t.repo_connection?.repo_name === REPO_NAME),
  );
  return found ?? null;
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

  // 3. The Git provider connection.
  const connection = await ensureRepoConnection();
  const connectionUuid = connection?.repo_connection_uuid ?? connection?.connection_id;
  console.log(`Connection: ${connectionUuid}`);

  // 4. The trigger: one per (Worker, branch). Update it if it is already
  //    there, so the Worker tag stays current.
  const triggers = await cf(
    "GET",
    `/accounts/${ACCOUNT_ID}/builds/triggers?per_page=100`,
  ).catch(() => null);
  const existing = (triggers ?? []).find?.(
    (t) =>
      t.trigger_name === `${WORKER} — ${BRANCH}` ||
      (t.repo_connection?.repo_connection_uuid === connectionUuid &&
        (t.branch_includes ?? []).includes(BRANCH)),
  );

  const body = {
    trigger_name: `${WORKER} — ${BRANCH}`,
    repo_connection_uuid: connectionUuid,
    branch_includes: [BRANCH],
    path_includes: ["*"],
    // The build command is left empty on purpose: Cloudflare installs the
    // dependencies itself, and wrangler.jsonc's build.command prepares the
    // assets before the deploy.
    deploy_command: "npx wrangler deploy",
    external_script_id: externalScriptId,
    build_token_uuid: buildToken.build_token_uuid,
    root_directory: "/",
  };

  let trigger;
  if (existing) {
    trigger = await cf(
      "PATCH",
      `/accounts/${ACCOUNT_ID}/builds/triggers/${existing.trigger_uuid}`,
      body,
    );
    console.log(`Trigger: ${existing.trigger_uuid} (updated)`);
  } else {
    trigger = await cf("POST", `/accounts/${ACCOUNT_ID}/builds/triggers`, body);
    console.log(`Trigger: ${trigger?.trigger_uuid ?? "created"}`);
  }

  console.log("");
  console.log("Cloudflare will now build and publish the Worker on every push to");
  console.log(`${BRANCH}. Confirm at https://dash.cloudflare.com/${ACCOUNT_ID}/workers/builds`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
