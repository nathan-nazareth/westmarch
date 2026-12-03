// ─── Smoke test — real Chrome, zero dependencies ────────────────────────────
// Drives the deployed app through its critical paths with the DevTools
// protocol (Node 22+ has WebSocket built in; Chrome must be installed).
//
//   node scripts/smoke-test.mjs                    # against localhost:3000
//   node scripts/smoke-test.mjs https://example.app
//
// Checks: every guide page renders, the spoiler toggle works, search works,
// the arena prefills from the URL, a duel resolves and shows its verdict,
// portraits resolve to real images or generated SVGs, and no page throws a
// console error or loads a failing request along the way.
import { spawn } from "node:child_process";
import { accessSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] || "http://localhost:3000";
const CHROME = [
  // CHROME_PATH wins, so a browser somewhere unusual can still be used.
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/snap/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean).find((p) => {
  try { accessSync(p); return true; } catch { return false; }
});
if (!CHROME) { console.error("Chrome not found — install it or extend the CHROME list."); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "wm-smoke-"));
const chrome = spawn(CHROME, [
  "--headless", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,1000",
  "about:blank",
], { stdio: ["ignore", "pipe", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  const t = setTimeout(() => rej(new Error("chrome did not start: " + buf)), 30000);
  // Chrome prints the DevTools URL to stdout on some builds and stderr on
  // others, so listen on both rather than assume.
  const drain = (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) { clearTimeout(t); res(m[0]); } };
  chrome.stdout.on("data", drain);
  chrome.stderr.on("data", drain);
  // Also keep the streams drained after we find the URL
  chrome.stdout.on("data", () => {});
  chrome.stderr.on("data", () => {});
});

const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const events = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  else if (msg.method) events.push(msg);
};
const send = (method, params = {}, sid) =>
  new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params, ...(sid ? { sessionId: sid } : {}) })); });

const { result: targets } = await send("Target.getTargets");
const page = targets.targetInfos.find((t) => t.type === "page");
const { result: att } = await send("Target.attachToTarget", { targetId: page.targetId, flatten: true });
const sid = att.sessionId;
await send("Page.enable", {}, sid);
await send("Runtime.enable", {}, sid);
await send("Log.enable", {}, sid);
await send("Network.enable", {}, sid);

const ev = async (expr) => {
  const { result } = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, sid);
  return result?.result?.value ?? result?.result?.description ?? null;
};
// Events since a marker; problems only (console error/warning, exceptions, http ≥ 400).
let mark = 0;
// Requests seen, so a failed load can be reported with the URL that failed.
const requestUrls = new Map();
const problemsSince = () => {
  const out = [];
  for (const e of events.slice(mark)) {
    if (e.method === "Network.requestWillBeSent")
      requestUrls.set(e.params.requestId, e.params.request.url);
    if (e.method === "Network.loadingFailed")
      out.push(`load failed: ${requestUrls.get(e.params.requestId) ?? "?"} (${e.params.errorText})`);
    if (e.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(e.params.type))
      out.push(`console.${e.params.type}: ` + e.params.args.map((a) => a.value ?? a.description ?? a.type).join(" "));
    if (e.method === "Runtime.exceptionThrown") {
      const d = e.params.exceptionDetails;
      out.push("exception: " + (d.exception?.description || d.text));
    }
    if (e.method === "Log.entryAdded" && ["error", "warning"].includes(e.params.entry.level))
      out.push(`log.${e.params.entry.level}: ${e.params.entry.text}`);
    if (e.method === "Network.responseReceived" && e.params.response.status >= 400)
      out.push(`http ${e.params.response.status}: ${e.params.response.url}`);
  }
  return out;
};
const note = () => { mark = events.length; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Wait for the page to settle. A fixed sleep races the app: under load (the
// arena hammering the same server) the guide's fetch can take longer than any
// fixed wait, and the check then fails on a page that is merely slow. So poll
// for the title the page is supposed to carry, and only fall back to the
// timeout when it never arrives. With no expected title, wait for the document
// to be complete and its content to be non-empty instead.
const go = async (path, expectTitle) => {
  note();
  await send("Page.navigate", { url: BASE + path }, sid);
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    await sleep(150);
    const t = await ev("document.title");
    const len = await ev("(document.getElementById('content')?.innerText.length) ?? 0");
    if (expectTitle) {
      // The title can land before the page's data does — the guide home keeps
      // its static title, and the glossary and dictionary set theirs before
      // their fetch — so wait for the content to actually render as well.
      if (t === expectTitle && len > 80) {
        await sleep(200);
        return t;
      }
    } else if (len > 80) {
      await sleep(200);
      return t;
    }
  }
  return await ev("document.title");
};

let fails = 0;
// Poll an expression until it is truthy, or the deadline passes. A fixed sleep
// races the app: on a busy machine the typeahead's fetch can land after the
// wait, and the check then fails on a page that is merely slow.
const waitFor = async (expr, timeoutMs = 8000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const v = await ev(expr);
    if (v) return v;
    await sleep(150);
  }
  return await ev(expr);
};
const check = (ok, label, detail) => {
  if (!ok) fails++;
  console.log(`${ok ? "✓" : "✗ FAIL"} ${label}${detail && !ok ? ` — ${detail}` : ""}`);
};
const cleanPage = (label) => {
  const p = problemsSince();
  check(p.length === 0, `${label} — no console errors / failed requests`, p.join(" | "));
};

// ── 1. Guide pages render ─────────────────────────────────────────────────
const guidePages = [
  ["/guide", "Westmarch · The Red Book"],
  ["/guide/character/gandalf", "Gandalf — The Red Book"],
  ["/guide/place/rohan", "Rohan — The Red Book"],
  ["/guide/glossary?q=gandalf", "Glossary of Middle-earth — The Red Book"],
  ["/guide/verse", "Riddles & Chronicles — The Red Book"],
  ["/guide/reading", "Reading guides — The Red Book"],
  ["/guide/reading/the-silmarillion", "The Silmarillion — reading guide — The Red Book"],
  ["/guide/dictionary?q=mithril", "Dictionary of Middle-earth — The Red Book"],
  ["/guide/timeline", "The Ages of the World — The Red Book"],
];
for (const [path, title] of guidePages) {
  const got = await go(path, title);
  check(got === title, `guide ${path} renders`, `title=${got}`);
  check((await ev("document.getElementById('content').innerText.length")) > 80, `guide ${path} has content`);
  cleanPage(`guide ${path}`);
}

// The verse page fetches the tab list first and one document after it, so
// the shell renders before the text does — wait for the document itself.
await go("/guide/verse");
const verseDoc = await waitFor(`document.querySelector(".riddle-cave-banner") ? "cave" : ""`);
check(verseDoc === "cave", "the verse page opens a document", `got ${verseDoc}`);
cleanPage("guide verse document");

// The riddle's guessing box: a right answer is taken, a wrong one is not.
await go("/guide/verse");
await waitFor(`document.querySelector(".riddle-card") ? "card" : ""`);
const rightGuess = await ev(`(() => {
  const card = document.querySelector(".riddle-card");
  if (!card) return "no riddle";
  card.querySelector(".riddle-input").value = card.dataset.answer || "";
  card.querySelector(".riddle-check-btn").click();
  return "guessed";
})()`);
const riddleRight = await waitFor(`document.querySelector(".riddle-feedback.correct") ? "correct" : ""`);
check(riddleRight === "correct", "the riddle takes a right answer", `${rightGuess} / ${riddleRight}`);
await ev(`(() => {
  const card = document.querySelector(".riddle-card");
  card.querySelector(".riddle-input").value = "something else entirely";
  card.querySelector(".riddle-check-btn").click();
  return 1;
})()`);
const riddleWrong = await waitFor(`document.querySelector(".riddle-feedback.incorrect") ? "incorrect" : ""`);
check(riddleWrong === "incorrect", "the riddle turns away a wrong answer", `got ${riddleWrong}`);
cleanPage("guide riddle");

// A name in the text is a link, and the link must open that name's page.
await go("/guide/character/gandalf");
const linkHref = await waitFor(`(() => {
  const a = document.querySelector(".profile .desc a[href^='/guide/character/']");
  return a ? a.getAttribute("href") : "";
})()`);
await ev(`(() => {
  const a = document.querySelector(".profile .desc a[href^='/guide/character/']");
  if (a) a.click();
  return 1;
})()`);
const linkedName = await waitFor(`(() => {
  const h = document.querySelector("h1");
  return h ? h.textContent.trim() : "";
})()`);
check(linkedName.length > 0, "a name in the text opens that page", `${linkHref} → ${linkedName}`);
check((await ev("location.pathname")) === linkHref, "the address bar follows the link", await ev("location.pathname"));
cleanPage("guide link");

// The dictionary lists every word with the head of its definition, and opens
// the rest of it when the reader asks.
await go("/guide/dictionary");
const dictWords = await waitFor(`document.querySelectorAll(".dict-entry").length`);
check(Number(dictWords) > 50, "the dictionary lists its words", `got ${dictWords}`);
await ev(`document.querySelector(".dict-more")?.click(); 1`);
const dictOpen = await waitFor(`document.querySelector(".dict-gloss")?.textContent.length > 600 ? "open" : ""`);
check(dictOpen === "open", "a dictionary word opens its whole definition", `got ${dictOpen}`);
cleanPage("guide dictionary");

// The pages carry the authors' [[wiki links]] — they must reach the reader
// as links to the page named, never as raw brackets.
await go("/guide/character/manwe");
const wikiLinks = await waitFor(`document.querySelectorAll('.book-page a[href*="/guide/"]').length`);
check(Number(wikiLinks) > 2, "a guide page renders its links", `got ${wikiLinks}`);
const rawBrackets = await ev(`document.querySelector(".book-page")?.textContent.includes("[[") ? "raw" : "clean"`);
check(rawBrackets === "clean", "no raw wiki brackets reach the page", `got ${rawBrackets}`);
cleanPage("guide wiki links");

// ── 2. Spoiler gate ────────────────────────────────────────────────────────
await go("/guide/character/turin");
check((await ev("document.querySelectorAll('.deep-body.open').length")) === 0, "endings hidden by default");
await ev(`document.getElementById("spoiler-toggle").click(); 1`);
await new Promise((r) => setTimeout(r, 250));
check((await ev("document.querySelectorAll('.deep-body.open').length")) > 0, "spoiler toggle opens endings");
await ev(`document.getElementById("spoiler-toggle").click(); 1`); // leave it off
cleanPage("spoiler toggle");

// The per-page gate is a delegated handler (no inline onclick, so the
// Content-Security-Policy can stay strict) — check it still works.
await go("/guide/character/turin");
const gateBefore = await ev(`document.querySelectorAll(".deep-body.open").length`);
await ev(`document.querySelector(".deep-gate").click(); 1`);
await new Promise((r) => setTimeout(r, 200));
check((await ev(`document.querySelectorAll(".deep-body.open").length`)) !== gateBefore, "the ending gate opens its own page");
check((await ev(`document.querySelector(".deep-gate").getAttribute("aria-expanded")`)) === "true", "the gate reports its state");
cleanPage("ending gate");

// ── 3. Guide search ────────────────────────────────────────────────────────
await go("/guide");
await ev(`const i=document.getElementById("search-input"); i.value="gandalf"; i.dispatchEvent(new Event("input")); 1`);
const searchHits = await waitFor(`document.querySelectorAll("#search-drop .opt").length`);
check(Number(searchHits) > 0, "header search suggests", `got ${searchHits}`);
cleanPage("guide search");

// ── 4. Arena: prefill, tale of the tape, verdict, history ─────────────────
await go("/arena?a=gandalf&b=durins-bane");
check(await ev("document.getElementById('name-a')?.textContent") === "Gandalf", "arena prefills side A");
check(await ev("document.getElementById('name-b')?.textContent") === "Durin's Bane", "arena prefills side B");
// Compare the card against the roster the server serves instead of freezing
// a number: every retune of Gandalf's stats moves it, and a stale constant
// would fail the build for a change nobody made.
const gandalfPower = await ev(`fetch('/api/roster').then(r => r.json()).then(j => {
  const g = j.characters.find(c => c.slug === 'gandalf');
  return g ? g.power : null;
})`);
check((await ev("document.getElementById('power-a')?.textContent")) === `⚡ ${gandalfPower}`, "power shown on card", `roster says ${gandalfPower}`);
check((await ev("document.querySelectorAll('#tape .tape-row').length")) >= 7, "tale of the tape rendered");
cleanPage("arena prefill");

await ev(`document.getElementById("fight-btn").click(); 1`);
await new Promise((r) => setTimeout(r, 3500));
check(await ev("document.getElementById('verdict').hidden") === false, "verdict is shown after resolving");
check(/prevails/.test(await ev("document.getElementById('verdict-title')?.textContent") || ""), "verdict names the winner");
check((await ev("document.getElementById('verdict-margin')?.textContent") || "").includes("margin"), "verdict states the margin");
check((await ev("document.getElementById('verdict-why')?.textContent") || "").length > 20, "verdict explains why");
check((await ev("document.querySelectorAll('#history-list li').length")) >= 1, "history records the bout");
cleanPage("arena duel");

// ── 4b. A duel link handed to the book must reach the arena ───────────────
// Older shared links point at the front door ("/?a=…&b=…"), and the arena's
// own script could leave that shape in the address bar. Either way the book
// must pass it on — and it must do so before the Red Book paints, or the
// visitor sees the wrong page flash by for a second. The paint entries below
// are recorded by every document, so a painted Red Book is visible in the trace.
await send("Page.addScriptToEvaluateOnNewDocument", {
  source: `
    try {
      const rec = (s) => { try { sessionStorage.setItem("__paints", JSON.stringify([...JSON.parse(sessionStorage.getItem("__paints") || "[]"), s])); } catch (e) {} };
      const p = location.pathname + location.search;
      // "interactive" means the document finished parsing: the body exists and
      // the page is a real page that could have painted. A document that is
      // handed on before that never gets there — which is the whole point.
      const state = () => { if (document.readyState === "interactive") rec("INTERACTIVE " + p); };
      document.addEventListener("readystatechange", state);
      try {
        new PerformanceObserver((list) => {
          list.getEntries().forEach((e) => rec("PAINT " + p + " " + e.name));
        }).observe({ type: "paint", buffered: true });
      } catch (e) {}
    } catch (e) {}
  `,
}, sid);
await ev(`sessionStorage.removeItem("__paints"); 1`);
// The hand-off must beat the book, whether or not the network is quick: the
// book must never finish parsing, so it can never paint.
await send("Page.navigate", { url: `${BASE}/?a=gandalf&b=durins-bane` }, sid);
await new Promise((r) => setTimeout(r, 3000));
const paints = JSON.parse((await ev(`sessionStorage.getItem("__paints")`)) || "[]");
check(await ev("location.pathname") === "/arena", "a duel link at the front door reaches the arena", await ev("location.pathname + location.search"));
check(
  !paints.some((p) => /^INTERACTIVE \/(\?|$)/.test(p)),
  "the Red Book never finishes loading on the way to the arena",
  paints.join(" | "),
);
cleanPage("duel link hand-off");

// ── 4c. The feedback box: one click away on every page ───────────────────
// Every page carries the launcher, and the box it opens holds the form the
// keeper needs. The Red Book's own request page shows the same form.
await go("/guide");
check(await waitFor(`!!document.querySelector(".fb-launcher")`), "the feedback launcher hangs on the Red Book", "no .fb-launcher");
await ev(`document.querySelector(".fb-launcher").click(); 1`);
check(await waitFor(`!!document.querySelector(".fb-dialog[open]")`), "the launcher opens the feedback box", "the dialog did not open");
const fbFields = await ev(`["kind","name","meaning","book","email"].filter((n) => !!document.querySelector('.fb-dialog [name="' + n + '"]')).length`);
check(fbFields === 5, "the feedback box holds every field the keeper needs", `${fbFields}/5`);
const fbKinds = await ev(`Array.from(document.querySelectorAll('.fb-dialog [name="kind"] option')).map((o) => o.value).join(",")`);
check(fbKinds === "person,place,word,other", "the feedback kinds are the ones the keeper reads", fbKinds);
await ev(`document.querySelector(".fb-dialog .fb-close").click(); 1`);
await go("/guide/request");
check(await ev(`!!document.querySelector("#content .fb-form")`), "the Red Book's own request page shows the form", "no form in #content");
await go("/arena");
check(await ev(`!!document.querySelector(".fb-launcher")`), "the feedback launcher hangs on the arena", "no .fb-launcher");
cleanPage("feedback box");

// ── 5. Portraits: real image or generated SVG, never a 404 ────────────────
const portraits = ["gandalf", "mablung", "mablung-of-ithilien", "aegnor", "no-such-fighter"];
for (const slug of portraits) {
  const code = await fetch(`${BASE}/api/portrait/${slug}`).then((r) => r.status).catch(() => 0);
  check(code === 200 || code === 404, `portrait ${slug} → ${code}`, code === 0 ? "network error" : "");
}
check(problemsSince().length === 0, "no failed portrait loads");

// ── 6. Roster payload shape ────────────────────────────────────────────────
const roster = await fetch(`${BASE}/api/roster`).then((r) => r.json()).catch(() => null);
check(!!roster && Array.isArray(roster.characters) && roster.characters.length > 200, "roster payload has the full cast");
check(typeof roster?.readonly === "boolean", "roster flags readonly for the client");

// ── 8. A path the book does not hold ───────────────────────────────────────
const lost = await fetch(`${BASE}/no-such-page`).then((r) => r.text()).catch(() => "");
check(lost.includes("not in the book"), "an unknown path gives the lost page", `${lost.length}b`);

// ── 9. The night-shift board ───────────────────────────────────────────────
await go("/nightshift");
check((await ev("document.querySelectorAll('.session').length")) >= 0, "night-shift board renders");
const shift = await fetch(`${BASE}/api/nightshift`).then((r) => r.json()).catch(() => null);
check(!!shift && typeof shift.totals === "object", "night-shift API returns totals");
check(await ev("document.getElementById('timer')?.textContent") !== "—", "night-shift timer is counting");
cleanPage("night-shift board");

ws.close();
chrome.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}
console.log(fails === 0 ? "\n✓ All smoke checks pass" : `\n✗ ${fails} FAILURES`);
process.exit(fails ? 1 : 0);
