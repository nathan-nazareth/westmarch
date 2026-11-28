// ── History, footer and the leaderboard ───────────────────────────────────
// On serverless (the Worker, readonly roster) matchups live in this browser's
// localStorage; on the Bun server the chronicle is authoritative.
import { $, esc, hooks, normalize, store } from "./core.js";

const localMatches = () => {
  try { return JSON.parse(localStorage.getItem("matchups") || "[]"); } catch { return []; }
};

let historyClickWired = false;

function wireHistoryList(ul) {
  if (historyClickWired) return;
  historyClickWired = true;
  ul.addEventListener("click", (e) => {
    const button = e.target instanceof Element ? e.target.closest("button[data-winner-slug]") : null;
    if (!button) return;
    const winner = button.dataset.winnerSlug;
    const loser = button.dataset.loserSlug;
    if (winner && loser) hooks.loadMatchup?.(winner, loser);
  });
}

export const recordMatchup = (winner, loser) => {
  if (!store.roster?.readonly) return; // the Bun server records it in the fights table
  const list = localMatches();
  list.unshift({ winner, loser, fought_at: new Date().toISOString().slice(0, 19).replace("T", " ") });
  localStorage.setItem("matchups", JSON.stringify(list.slice(0, 12)));
};

export async function loadHistory() {
  let list = [];
  if (store.roster && !store.roster.readonly) {
    try { list = await (await fetch("/api/fights")).json(); } catch {}
  }
  if (!Array.isArray(list) || !list.length) list = localMatches();
  const ul = $("history-list");
  wireHistoryList(ul);
  if (!list.length) {
    ul.innerHTML = '<li class="quiet">No matchups yet. <a href="/arena">Choose two warriors</a> to begin the chronicle.</li>';
    return;
  }
  ul.innerHTML = "";
  for (const f of list) {
    const wa = store.nameToSlug.get(normalize(f.winner));
    const lb = store.nameToSlug.get(normalize(f.loser));
    const li = document.createElement("li");
    if (wa && lb && store.bySlug.has(wa) && store.bySlug.has(lb)) {
      li.innerHTML = `<button class="hist-row" type="button" title="Replay this matchup" aria-label="Replay matchup: ${esc(f.winner)} defeated ${esc(f.loser)}" data-winner-slug="${wa}" data-loser-slug="${lb}"><span>Replay: <span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span></button>`;
    } else {
      li.innerHTML = `<span><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span>`;
    }
    ul.appendChild(li);
  }
}

export function setFooter() {
  if (!store.roster) return;
  const fights = (store.roster.fights_total ?? 0) + (store.roster.readonly ? localMatches().length : 0);
  $("roster-count").textContent = `${store.roster.characters.length} warriors in the chronicle · ${fights} matchups resolved`;
}

export async function refreshFooter() {
  if (store.roster && !store.roster.readonly) {
    try {
      const s = await (await fetch("/api/stats")).json();
      if (typeof s.fights === "number") store.roster.fights_total = s.fights;
    } catch {}
  }
  setFooter();
}

/* ── The leaderboard: the roster's strongest and humblest, by its own measure ── */
export function renderRanks() {
  if (!store.roster) return;
  const top = $("rank-top"), bottom = $("rank-bottom");
  if (!top || !bottom) return;
  const sorted = [...store.roster.characters].sort((a, b) => b.power - a.power);
  const row = (c) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="/arena?a=${c.slug}">${esc(c.name)}</a> <span class="p">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    return li;
  };
  top.innerHTML = bottom.innerHTML = "";
  for (const c of sorted.slice(0, 5)) top.appendChild(row(c));
  for (const c of [...sorted].reverse().slice(0, 5)) bottom.appendChild(row(c));
}
