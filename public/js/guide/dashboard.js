// ── Dashboard overlay — quick stats & controls always accessible while reading ──
import { $ } from "./core.js";

const HIDDEN_CLASS = "dashboard-hidden";
const OVERLAY_ID = "dashboard-overlay";
let visible = false;

function buildDashboard() {
  const frag = document.createDocumentFragment();

  // ── Toggle trigger (floating button) ──
  const trigger = document.createElement("button");
  trigger.id = "dashboard-toggle";
  trigger.className = "dashboard-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-label", "Toggle dashboard");
  trigger.title = "Dashboard (D to toggle)";
  trigger.textContent = "✦";
  frag.appendChild(trigger);

  // ── Overlay panel ──
  const overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.hidden = true;
  overlay.classList.add(HIDDEN_CLASS);

  // Header
  const header = document.createElement("div");
  header.className = "dash-header";
  header.innerHTML = `<span class="dash-title">Dashboard</span><button id="dash-close" type="button" aria-label="Close dashboard">×</button>`;
  overlay.appendChild(header);

  // Rows
  const body = document.createElement("div");
  body.className = "dash-body";

  // Row 1: fighter status (populated dynamically)
  const rowA = makeDashRow("Fighter A", "—", "dash-fighter-a");
  const rowB = makeDashRow("Fighter B", "—", "dash-fighter-b");
  const rowResult = makeDashRow("Result", "—", "dash-result");
  const rowVerdict = makeDashRow("Verdict", "—", "dash-verdict");
  body.append(rowA, rowB, rowResult, rowVerdict);

  overlay.appendChild(body);

  // Footer shortcuts
  const footer = document.createElement("div");
  footer.className = "dash-footer";
  footer.innerHTML = `
    <span class="dash-shortcut"><kbd>D</kbd> Toggle</span>
    <span class="dash-shortcut"><kbd>C</kbd> Copy link</span>
    <span class="dash-shortcut"><kbd>R</kbd> Roll random</span>
    <span class="dash-shortcut"><kbd>T</kbd> Compare</span>
  `;
  overlay.appendChild(footer);

  return { trigger, overlay };
}

function makeDashRow(label, value, id) {
  const row = document.createElement("div");
  row.className = "dash-row";
  row.innerHTML = `<span class="dash-label">${label}</span><span class="dash-value" id="${id}">${value}</span>`;
  return row;
}

export function initDashboard() {
  const { trigger, overlay } = buildDashboard();
  document.body.appendChild(trigger);
  document.body.appendChild(overlay);

  trigger.addEventListener("click", () => toggleDashboard());
  $("dash-close")?.addEventListener("click", () => toggleDashboard());

  document.addEventListener("keydown", (e) => {
    if ((e.key.toLowerCase() === "d" && !e.ctrlKey && !e.metaKey && !e.altKey)) {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      toggleDashboard();
    }
  });
}

function toggleDashboard() {
  visible = !visible;
  const overlay = $(OVERLAY_ID);
  const trigger = $("dashboard-toggle");
  if (!overlay || !trigger) return;
  overlay.hidden = !visible;
  if (visible) {
    overlay.classList.remove(HIDDEN_CLASS);
    trigger.setAttribute("aria-pressed", "true");
  } else {
    overlay.classList.add(HIDDEN_CLASS);
    trigger.setAttribute("aria-pressed", "false");
  }
}

export function updateDashboard({ fighterA, fighterB, winner, verdict } = {}) {
  const setVal = (id, val) => {
    const el = $(id);
    if (el) el.textContent = val ?? "—";
  };
  setVal("dash-fighter-a", fighterA ?? null);
  setVal("dash-fighter-b", fighterB ?? null);
  setVal("dash-result", winner ?? null);
  setVal("dash-verdict", verdict ?? null);
}
