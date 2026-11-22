/* ── Westmarch · the Red Book ──
   Boots from a single /api/roster payload (sessionStorage-cached), so search,
   picks, the tale of the tape and stats render instantly, client-side.

   Split into modules by concern:
     core.js     — shared helpers and the mutable store
     search.js   — fuzzy scoring (mirrors src/domain/matcher.ts)
     roster.js   — bootstrap from /api/roster
     prefill.js  — the featured matchup
     picker.js   — search boxes, dropdowns, the duel cards
     tape.js     — the tale of the tape and the Resolve button
     fight.js    — resolving a duel and the verdict
     history.js  — matchup history, footer, leaderboard
     main.js     — wiring and start-up
*/
import { $, hooks, state, store } from "./core.js";
import { clearResult, copyPermalink, resolveMatchup } from "./fight.js";
import { pick, wireSearchBoxes } from "./picker.js";
import { boot } from "./roster.js";
import { updateCenter } from "./tape.js";

/* ── Tools ── */
$("fight-btn").addEventListener("click", resolveMatchup);
$("copy-btn")?.addEventListener("click", copyPermalink);
$("new-btn").addEventListener("click", reset);
$("copy-btn").addEventListener("click", () => {
  if (!state.a || !state.b) return;
  copyPermalink($("copy-btn"));
});
||||||| f1929f6
$("copy-btn").addEventListener("click", copyPermalink);
||||||| 7634b4f
$("copy-link-btn").addEventListener("click", copyVerdictLink);

/** The verdict page carries the matchup in its URL, so it is shareable with
    one tap — copy the link, and announce it. */
function copyVerdictLink() {
  const btn = $("copy-link-btn");
  const url = location.href;
  const textEl = btn.querySelector(".copy-text");
  const done = (ok) => {
    if (!ok) return; // leave the label alone — never claim a copy that did not happen
    btn.classList.add("copied");
    const old = textEl.textContent;
    textEl.textContent = "Copied!";
    btn.disabled = true;
    setTimeout(() => {
      btn.classList.remove("copied");
      textEl.textContent = old;
      btn.disabled = false;
    }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => done(true), () => done(false));
  } else {
    // Fallback for locked-down contexts: select the URL in a hidden field.
    const ta = document.createElement("textarea");
    ta.value = url;
    ta.setAttribute("aria-hidden", "true");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    document.body.removeChild(ta);
    done(ok);
  }
}
||||||| f1929f6
$("copy-btn").addEventListener("click", copyPermalink);
||||||| f1929f6
$("copy-btn").addEventListener("click", () => {
  const url = `${location.origin}/arena?a=${state.a.slug}&b=${state.b.slug}`;
  const label = $("copy-btn");
  const original = label.textContent;
  const done = (ok) => {
    label.textContent = ok ? "Copied!" : "Could not copy";
    label.setAttribute("aria-label", ok ? "Link copied" : "Copy failed");
    setTimeout(() => { label.textContent = original; label.setAttribute("aria-label", "Copy this duel's link to share"); }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => done(true), () => done(false));
  } else {
    try {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done(true);
    } catch { done(false); }
  }
});
$("random-btn").addEventListener("click", () => {
  if (!store.roster || store.roster.characters.length < 2) return;
  clearResult();
  let i = Math.floor(Math.random() * store.roster.characters.length);
  let j = Math.floor(Math.random() * (store.roster.characters.length - 1));
  if (j >= i) j++;
  pick("a", store.roster.characters[i], { setInput: true, quiet: true });
  pick("b", store.roster.characters[j], { setInput: true, quiet: true });
});

/* ── Copy a duel's permalink to the clipboard ── */
function copyPermalink() {
  const url = location.href;
  const btn = $("copy-btn");
  const original = btn.textContent;
  function flash(msg) {
    btn.textContent = msg;
    setTimeout(() => { btn.textContent = original; }, 1400);
  }
  // navigator.clipboard is the clean path; the execCommand fallback keeps
  // it working on http and on older browsers that lack the async API.
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => flash("Copied!"), () => {
      fallbackCopy(url, flash);
    });
  } else {
    fallbackCopy(url, flash);
  }
}

function fallbackCopy(text, flash) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    flash("Copied!");
  } catch {
    flash("Copy manually");
  }
  document.body.removeChild(ta);
}

function reset() {
  clearResult();
  for (const side of ["a", "b"]) {
    $(`input-${side}`).value = "";
    $(`clear-${side}`)?.setAttribute("hidden", "");
    state[side] = null;
    $(`card-${side}`).hidden = true;
    $(`hint-${side}`).hidden = false;
  }
  updateCenter();
  history.replaceState(null, "", "/arena");
  document.title = "Westmarch · The Arena";
  $("input-a").focus();
}

/* ── "/" focuses the first search from anywhere (parity with the guide) ── */
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  e.preventDefault();
  $("input-a").focus();
  $("input-a").select();
});

// "c" copies the duel link — only when a verdict is on the board.
document.addEventListener("keydown", (e) => {
  if (e.key !== "c" || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (!$("verdict").hidden && state.a && state.b) {
    e.preventDefault();
    copyPermalink();
  }
});

/* ── Start ── */
// A history row reloads its matchup onto the board. Wired here to keep the
// module graph free of import cycles.
hooks.loadMatchup = (wa, lb) => {
  clearResult();
  pick("a", store.bySlug.get(wa), { setInput: true, quiet: true });
  pick("b", store.bySlug.get(lb), { setInput: true, quiet: true });
};

wireSearchBoxes();
boot();

/* ── Handle famous duel links ────────────────────────────────────── */
document.addEventListener("click", (e) => {
  const link = e.target.closest("a.famous-link");
  if (!link) return;
  
  e.preventDefault();
  const params = new URLSearchParams(link.href.split("?")[1]);
  const pa = params.get("a");
  const pb = params.get("b");
  
  if (pa && store.bySlug.has(pa)) {
    pick("a", store.bySlug.get(pa), { setInput: true, quiet: true });
  }
  if (pb && store.bySlug.has(pb)) {
    pick("b", store.bySlug.get(pb), { setInput: true, quiet: true });
  }
  updateCenter();
  $("input-a").focus();
});