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
// It is safe to re-run. The trigger is updated in place, never duplicated.
//
// Three details the API does not explain:
//
//   · a trigger binds to the Worker's system-generated tag, not to the Worker
//     name — "external_script_id ... is not the Worker name" — and the tag
//     changes on every deploy, so the tag is read and written here;
//   · the build command is left empty on purpose: Cloudflare installs the
//     dependencies itself, and wrangler.jsonc's build.command prepares the
//     assets before the deploy;
//   · the listing endpoints (/builds/triggers, /builds/repos/connections) are
//     closed to a scoped token, but reading a build by id returns the trigger
//     and the connection it used, so the wiring is found that way.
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
 * The trigger and the Git provider connection the account's builds already
 * used. A build carries both — the trigger's uuid, and the connection's uuid
 * with the repository it points at — which is the only way to find them with
 * a scoped token, since the listing endpoints are closed to it.
 *
 * The builds endpoint is keyed on the Worker's system-generated tag, not on
 * its name, so the tag has to be read first.
 */
async function findWiring(externalScriptId) {
  const builds = await cf(
    "GET",
    `/accounts/${ACCOUNT_ID}/builds/workers/${externalScriptId}/builds?per_page=20`,
  ).catch(() => null);

  for (const build of builds ?? []) {
    const trigger = build.trigger ?? {};
    const connection = trigger.repo_connection ?? {};
    if (connection.repo_name !== REPO_NAME) continue;
    if (!(trigger.branch_includes ?? []).includes(BRANCH)) continue;
    return { trigger, connection };
  }
  return null;
}

/** The most recent build for the Worker, read in full. */
async function findWiringFromLastBuild(externalScriptId) {
  const builds = await cf(
    "GET",
    `/accounts/${ACCOUNT_ID}/builds/workers/${externalScriptId}/builds?per_page=1`,
  ).catch(() => null);
  const build = (builds ?? [])[0];
  if (!build) return null;
  const full = await cf("GET", `/accounts/${ACCOUNT_ID}/builds/builds/${build.id}`).catch(() => null);
  const trigger = full?.trigger;
  if (!trigger?.repo_connection) return null;
  return { trigger, connection: trigger.repo_connection };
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

  // 3. The Git provider connection and the trigger that uses it. The
  //    dashboard's GitHub App flow creates the connection; when it is already
  //    there, the existing trigger is updated rather than a second one made.
  const wiring =
    (await findWiring(externalScriptId)) ?? (await findWiringFromLastBuild(externalScriptId));

  let connectionUuid;
  let triggerUuid;
  if (wiring) {
    connectionUuid = wiring.connection?.repo_connection_uuid;
    triggerUuid = wiring.trigger?.trigger_uuid;
    console.log(`Connection: ${connectionUuid}`);
    console.log(`Trigger: ${triggerUuid}`);
  } else {
    console.log("No existing connection found — creating one.");
    const connection = await cf("PUT", `/accounts/${ACCOUNT_ID}/builds/repos/connections`, {
      provider_type: "github",
      provider_account_id: REPO_OWNER,
      provider_account_name: REPO_OWNER,
      repo_id: `${REPO_OWNER}/${REPO_NAME}`,
      repo_name: REPO_NAME,
    });
    connectionUuid = connection?.repo_connection_uuid ?? connection?.connection_id;
    console.log(`Connection: ${connectionUuid}`);
  }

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

  if (triggerUuid) {
    await cf("PATCH", `/accounts/${ACCOUNT_ID}/builds/triggers/${triggerUuid}`, body);
    console.log(`Trigger: ${triggerUuid} (updated)`);
  } else {
    const trigger = await cf("POST", `/accounts/${ACCOUNT_ID}/builds/triggers`, body);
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
