// ── Resolving a matchup, and the verdict it produces ──────────────────────
import { $, REDUCED, esc, state, wait } from "./core.js";
import { wireCopyLink } from "./picker.js";
import { markTapeLeads, hideError, showError, updateFightButton } from "./tape.js";
import { loadHistory, recordMatchup, refreshFooter } from "./history.js";

export async function resolveMatchup() {
  if (!state.a || !state.b || state.resolving) return;
  state.resolving = true;
  updateFightButton();
  clearResult();
  const btn = $("fight-btn");
  btn.textContent = "Resolving…";
  btn.classList.add("is-resolving");

  try {
    const [result] = await Promise.all([
      fetch("/api/fight", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ a: state.a.slug, b: state.b.slug }),
      }).then(async (r) => {
        if (!r.ok) {
          const e = await r.json().catch(() => null);
          throw new Error((e && e.error) || `The duel could not be resolved (${r.status}).`);
        }
        return r.json();
      }),
      wait(REDUCED ? 0 : 700),
    ]);
    showVerdict(result);
  } catch (e) {
    showError(e.message || "Could not resolve the matchup.");
  } finally {
    state.resolving = false;
    btn.textContent = "Resolve the duel";
    btn.classList.remove("is-resolving");
    updateFightButton();
  }
}

export function showVerdict(result) {
  const winnerSide = state.a.slug === result.winner.slug ? "a" : "b";
  const loserSide = winnerSide === "a" ? "b" : "a";

  const wCard = $(`card-${winnerSide}`), lCard = $(`card-${loserSide}`);
  wCard.classList.add("victorious");
  lCard.classList.add("defeated");
  const wBadge = $(`badge-${winnerSide}`), lBadge = $(`badge-${loserSide}`);
  wBadge.textContent = "Victor";
  wBadge.className = "badge win";
  lBadge.textContent = "Vanquished";
  lBadge.className = "badge loss";
  wBadge.hidden = false;
  lBadge.hidden = false;

  markTapeLeads();

  const wp = result.winner.power, lp = result.loser.power;
  const gap = wp - lp;
  const margin =
    gap < 2 ? "A duel decided by a hair's breadth" :
    gap < 5 ? "A narrow verdict" :
    gap < 12 ? "A clear verdict" :
    gap < 25 ? "A decisive victory" :
    "No contest";

  $("verdict-title").textContent = `${result.winner.name} prevails`;
  $("verdict-scores").innerHTML =
    `<span class="sw">${esc(result.winner.name)} ⚡${wp}</span><span class="sl">⚡${lp} ${esc(result.loser.name)}</span>`;
  $("verdict-margin").textContent = `${margin} — margin ${(Math.round(gap * 10) / 10).toFixed(1)}.`;
  $("verdict-why").textContent = result.why;

  // The book's own account, when the books record this duel.
  const canon = result.canon;
  const canonWrap = $("verdict-canon-wrap");
  if (canonWrap) {
    if (canon) {
      $("verdict-canon").textContent = `📖 ${canon.note}`;
      $("verdict-canon-src").textContent = "— " + ({ h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion" })[canon.src];
      canonWrap.hidden = false;
    } else canonWrap.hidden = true;
  }
  $("verdict").hidden = false;
  $("again-buttons").hidden = false;
  const copyBtn = $("copy-btn");
  if (copyBtn) copyBtn.addEventListener("click", copyPermalink);
||||||| f1929f6
  const copyBtn = $("copy-btn");
  if (copyBtn) copyBtn.hidden = false;
||||||| f1929f6
  wireCopyLink();
||||||| f1929f6
  wireCopyLink();
||||||| f1929f6
  $("copy-btn").hidden = false;
||||||| f1929f6
  showCopyButton();

  // The power bar settles to the winner's share of total strength.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  wFill.style.width = lFill.style.width = "50%";
  const wShare = (wp / (wp + lp)) * 100;
  requestAnimationFrame(() => setTimeout(() => {
    wFill.style.width = `${wShare}%`;
    lFill.style.width = `${100 - wShare}%`;
  }, 30));

  recordMatchup(result.winner.name, result.loser.name);
  wireCopyLink();
  loadHistory();
  refreshFooter();

  // The duel is shareable — show the copy button beside "New duel".
  const copyBtn = $("copy-btn");
  if (copyBtn) copyBtn.hidden = false;

  // On a phone the verdict lands below the fold — bring it into view.
  if (matchMedia("(max-width: 900px)").matches)
    $("verdict").scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });

  wireCopyLink();
}

/** The duel is already shareable via the URL — this just makes it visible. */
function wireCopyLink() {
  const btn = $("copy-link-btn");
  if (!btn) return;
  btn.hidden = false;
  btn.onclick = async () => {
    const url = location.href;
    try {
      await navigator.clipboard.writeText(url);
      btn.classList.add("copied");
      setTimeout(() => btn.classList.remove("copied"), 1400);
    } catch {
      // Fallback for browsers without clipboard: select the URL in a prompt
      window.prompt("Copy this link:", url);
    }
  };
}

/* ── Copy the duel's permalink to the clipboard, with a toast ── */
export function copyPermalink(btn) {
  const url = `${location.origin}/arena?${new URLSearchParams({ a: state.a?.slug, b: state.b?.slug }).toString()}`;
  const toast = document.getElementById("copy-toast");
  const show = () => {
    // The button itself says "Copied!" as well as the toast, so a reader
    // whose toast is missed still gets the confirmation (and the existing
    // [aria-label="Copied!"] rule paints it green).
    if (btn) {
      btn.setAttribute("aria-label", "Copied!");
      setTimeout(() => btn.removeAttribute("aria-label"), 1800);
    }
    if (!toast) return;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  };
  // The clipboard API needs a gesture; fall back to a hidden textarea.
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(show).catch(() => fallbackCopy(url, show));
  } else fallbackCopy(url, show);
}

function fallbackCopy(text, show) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("aria-hidden", "true");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
  show();
}
||||||| f1929f6
export function clearCopyLink() {
  const btn = $("copy-link");
  if (btn) { btn.textContent = "Copy link"; btn.classList.remove("copied"); }
}

||||||| f1929f6
export function copyPermalink() {
  const url = `${location.origin}/arena?${new URLSearchParams({ a: state.a?.slug, b: state.b?.slug }).toString()}`;
  const btn = $("copy-btn");
  const original = btn.textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = original; btn.classList.remove("copied"); }, 1800);
    }).catch(() => fallbackCopy(url, btn, original));
  } else {
    fallbackCopy(url, btn, original);
  }
}

function fallbackCopy(text, btn, original) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    btn.textContent = "Copied!";
    btn.classList.add("copied");
  } catch {
    btn.textContent = "Copy manually";
  }
  setTimeout(() => { btn.textContent = original; btn.classList.remove("copied"); }, 1800);
  document.body.removeChild(ta);
}

||||||| f1929f6
/* ── A duel is already shareable (syncUrl keeps the URL in step), but a
   reader needs a way to reach for the link. Copy it, and say so plainly. ── */
export function copyPermalink() {
  const url = location.href;
  const btn = $("copy-btn");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(url).then(() => flash(btn, "Copied!"), () => fallback(btn, url));
  } else fallback(btn, url);
}

function flash(btn, text) {
  const prev = btn.textContent;
  btn.textContent = text;
  btn.classList.add("is-copied");
  clearTimeout(flash._t);
  flash._t = setTimeout(() => { btn.textContent = prev; btn.classList.remove("is-copied"); }, 1600);
}

function fallback(btn, url) {
  const ta = document.createElement("textarea");
  ta.value = url;
  ta.setAttribute("readonly", "");
  ta.style.position = "absolute";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
  flash(btn, ok ? "Copied!" : "Copy the URL");
}

||||||| f1929f6
/* ── Copy the duel's permalink to the clipboard ──
   The URL is always in step with the matchup (picker.syncUrl), so the
   shareable link is just the one the page is already showing. */
function copyDuelLink(btn) {
  const url = `${location.origin}/arena${location.search}`;
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = url;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    document.body.removeChild(ta);
    return ok;
  };
  const done = (ok) => {
    const prev = btn.textContent;
    btn.textContent = ok ? "Copied!" : "Could not copy";
    btn.classList.add("copied");
    setTimeout(() => { btn.textContent = prev; btn.classList.remove("copied"); }, 1400);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => done(true), () => done(fallback()));
  } else {
    done(fallback());
  }
}

function wireCopyLink() {
  const btn = $("copy-link-btn");
  if (!btn || btn._wired) return;
  btn._wired = true;
  btn.addEventListener("click", () => copyDuelLink(btn));
}

||||||| f1929f6
export function showCopyButton() {
  const btn = $("copy-btn");
  if (!btn) return;
  btn.hidden = false;
}

export function clearResult() {
  $("verdict").hidden = true;
  $("again-buttons").hidden = true;
  clearCopyLink();
||||||| f1929f6
  const copyBtn = $("copy-btn");
  if (copyBtn) copyBtn.hidden = true;
||||||| f1929f6
  $("copy-btn").hidden = true;
||||||| f1929f6
  const cb = $("copy-btn");
  if (cb) cb.hidden = true;
  const cw = $("verdict-canon-wrap");
  if (cw) cw.hidden = true;
  const copyBtn = $("copy-btn");
  if (copyBtn) copyBtn.hidden = true;
||||||| f1929f6
  const copyBtn = $("copy-link-btn");
  if (copyBtn) { copyBtn.hidden = true; copyBtn.classList.remove("copied"); copyBtn.onclick = null; }
  hideError();
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated"));
  document.querySelectorAll(".badge").forEach((el) => (el.hidden = true));
  $("tape").querySelectorAll(".tape-row").forEach((el) => el.classList.remove("lead-a", "lead-b"));
}

/** Copy the current duel's URL to the clipboard, so any verdict is shareable. */
export function copyPermalink() {
  const url = location.href;
  const show = (msg) => {
    const btn = $("copy-btn");
    if (!btn) return;
    const saved = btn.textContent;
    btn.textContent = msg;
    setTimeout(() => { btn.textContent = saved; }, 1400);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(
      () => show("Copied!"),
      () => fallbackCopy(url, show),
    );
  } else {
    fallbackCopy(url, show);
  }
}

function fallbackCopy(text, show) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    show("Copied!");
  } catch {
    show("Copy manually");
  }
  document.body.removeChild(ta);
}
||||||| f1929f6

/** Copy the current duel link to the clipboard — the URL is already in the
    address bar (syncUrl keeps it current), this just reaches for it. */
function wireCopyLink() {
  const btn = $("copy-btn");
  if (!btn) return;
  const link = location.href;
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(link);
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = "Copy link"; }, 1400);
    } catch {
      // Fallback: select the URL in the address bar so the reader can copy it.
      prompt("Copy this link to share the duel:", link);
    }
  };
}
