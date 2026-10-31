// ── The tale of the tape: power, the five weighted stats, and vigour ─────
import { $ } from "./core.js";
import { state, store } from "./core.js";

const rawOf = (c) =>
  c.strength * store.weights.strength + c.mental * store.weights.mental + c.weapon * store.weights.weapon +
  c.agility * store.weights.agility + c.experience * store.weights.experience;
const vigourOf = (c) => { const raw = rawOf(c); return raw > 0 ? Math.max(0, Math.min(100, Math.round((c.power / raw) * 100))) : 0; };

const TAPE = [
  { key: "power", label: "Power", get: (c) => c.power, fmt: (v) => v.toFixed(1), isPower: true },
  { key: "weapon", label: "Weapon", weight: "weapon", get: (c) => c.weapon },
  { key: "strength", label: "Strength", weight: "strength", get: (c) => c.strength },
  { key: "experience", label: "Experience", weight: "experience", get: (c) => c.experience },
  { key: "mental", label: "Mental", weight: "mental", get: (c) => c.mental },
  { key: "agility", label: "Agility", weight: "agility", get: (c) => c.agility },
  { key: "vigour", label: "Vigour", get: vigourOf, fmt: (v) => `${Math.round(v)}` },
];

export function updateCenter() {
  const both = !!(state.a && state.b);
  $("tape").hidden = !both;
  $("tape-label").hidden = !both;
  updateFightButton();
  if (both) renderTape();
}

function renderTape() {
  const tape = $("tape");
  tape.innerHTML = "";
  for (const row of TAPE) {
    const va = row.get(state.a), vb = row.get(state.b);
    const div = document.createElement("div");
    div.className = "tape-row" + (row.isPower ? " is-power" : "");
    div.dataset.key = row.key;
    const wt = row.weight ? `<span class="wt">×${store.weights[row.weight].toFixed(2)}</span>` : "";
    const fmt = row.fmt ?? ((v) => Math.round(v));
    div.innerHTML =
      `<span class="tv left">${fmt(va)}</span>` +
      `<span class="tbar left"><span class="tfill"></span></span>` +
      `<span class="tlabel">${row.label}${wt}</span>` +
      `<span class="tbar right"><span class="tfill"></span></span>` +
      `<span class="tv right">${fmt(vb)}</span>`;
    tape.appendChild(div);
    const wl = div.querySelector(".tbar.left .tfill").style;
    const wr = div.querySelector(".tbar.right .tfill").style;
    requestAnimationFrame(() => setTimeout(() => {
      wl.width = `${Math.min(100, va)}%`;
      wr.width = `${Math.min(100, vb)}%`;
    }, 20));
  }
}

export function markTapeLeads() {
  for (const div of $("tape").querySelectorAll(".tape-row")) {
    const row = TAPE.find((r) => r.key === div.dataset.key);
    const va = row.get(state.a), vb = row.get(state.b);
    div.classList.toggle("lead-a", va > vb);
    div.classList.toggle("lead-b", vb > va);
  }
}

/** The Resolve button: enabled only for two different warriors. */
export function updateFightButton() {
  const btn = $("fight-btn");
  const both = !!(state.a && state.b);
  const same = both && state.a.slug === state.b.slug;
  btn.disabled = !both || same || state.resolving;
  if (same) showError("Choose two different warriors — no warrior duels himself.");
  else hideError();
}

export function showError(msg) { const el = $("arena-error"); el.textContent = msg; el.hidden = false; }
export function hideError() { $("arena-error").hidden = true; }
