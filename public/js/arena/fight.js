// ── Resolving a matchup, and the verdict it produces ──────────────────────
import { $, REDUCED, esc, isEldest, state, wait } from "./core.js";
import { markTapeLeads, hideError, showError, updateFightButton } from "./tape.js";
import { loadHistory, recordMatchup, refreshFooter } from "./history.js";

/**
 * The Eldest is no champion of the Ring. When he is in the matchup the
 * arena cannot settle it in the ordinary way: the page tears itself apart
 * and answers in song instead.
 */
const glitching = () => isEldest(state.a) || isEldest(state.b);

export async function resolveMatchup() {
  if (!state.a || !state.b || state.resolving) return;
  state.resolving = true;
  updateFightButton();
  clearResult();
  const btn = $("fight-btn");
  const eldest = glitching();
  btn.textContent = eldest ? "The Master is listening…" : "Resolving…";
  btn.classList.add("is-resolving");
  if (eldest) startGlitch();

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
      wait(REDUCED ? 0 : eldest ? 1400 : 700),
    ]);
    showVerdict(result);
    if (eldest) openSong(result);
  } catch (e) {
    stopGlitch();
    showError(e.message || "Could not resolve the matchup.");
  } finally {
    state.resolving = false;
    btn.textContent = "Resolve the duel";
    btn.classList.remove("is-resolving");
    updateFightButton();
  }
}

/* ── The glitch ─────────────────────────────────────────────────────────── */
export function startGlitch() {
  if (REDUCED) return; // no shaking for readers who ask for stillness
  document.body.classList.add("is-glitching");
}

export function stopGlitch() {
  document.body.classList.remove("is-glitching");
}

/* ── The song ───────────────────────────────────────────────────────────── */
export function openSong(result) {
  const el = $("bombadil");
  if (!el) return;
  const other = isEldest(state.a) ? state.b : state.a;
  $("bombadil-kicker").textContent = other
    ? `${other.name} meets the Eldest of the Forest — and the Forest wins.`
    : "The Eldest of the Forest cannot be weighed.";
  el.hidden = false;
  el.classList.add("is-open");
  stopGlitch();
  const close = $("bombadil-close");
  if (close) close.focus();
  // The verdict sits underneath, ready for whoever wants to read the tally.
  void result;
}

export function closeSong() {
  const el = $("bombadil");
  if (!el) return;
  el.classList.remove("is-open");
  el.hidden = true;
  const btn = $("fight-btn");
  if (btn) btn.focus();
}

/** Wire the song's dismissal (click, Escape). Called once at start-up. */
export function wireSong() {
  const close = $("bombadil-close");
  if (close) close.addEventListener("click", closeSong);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const el = $("bombadil");
    if (el && !el.hidden) closeSong();
  });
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

  // The power bar settles to the winner's share of total strength.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  wFill.style.width = lFill.style.width = "50%";
  const wShare = (wp / (wp + lp)) * 100;
  requestAnimationFrame(() => setTimeout(() => {
    wFill.style.width = `${wShare}%`;
    lFill.style.width = `${100 - wShare}%`;
  }, 30));

  recordMatchup(result.winner.name, result.loser.name);
  loadHistory();
  refreshFooter();

  // On a phone the verdict lands below the fold — bring it into view.
  if (matchMedia("(max-width: 900px)").matches)
    $("verdict").scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
}

/* ── Copy the duel's permalink to the clipboard, with a toast ───────────
   Every verdict is deterministic and the URL carries the matchup, so a
   reader can paste the result into a message and anyone who opens the link
   sees the same fight. The button sits beside "New duel" once a verdict
   lands. */
export function copyPermalink() {
  const url = `${location.origin}/arena?${new URLSearchParams({ a: state.a?.slug, b: state.b?.slug }).toString()}`;
  const toast = $("copy-toast");
  const show = () => {
    if (!toast) return;
    // Setting the text (not just a class) is what makes the live region
    // announce the copy to a screen reader.
    toast.textContent = "Link copied";
    toast.classList.add("show");
    clearTimeout(show._t);
    show._t = setTimeout(() => {
      toast.classList.remove("show");
      toast.textContent = "";
    }, 1800);
  };
  // The clipboard API needs a user gesture; fall back to a hidden textarea.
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
export function clearResult() {
  $("verdict").hidden = true;
  $("again-buttons").hidden = true;
  const cw = $("verdict-canon-wrap");
  if (cw) cw.hidden = true;
  const song = $("bombadil");
  if (song && !song.hidden) {
    song.classList.remove("is-open");
    song.hidden = true;
  }
  stopGlitch();
  hideError();
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated"));
  document.querySelectorAll(".badge").forEach((el) => (el.hidden = true));
  $("tape").querySelectorAll(".tape-row").forEach((el) => el.classList.remove("lead-a", "lead-b"));
}
