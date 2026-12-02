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

  // Body content — empty by default; populated by reading page modules.
  const body = document.createElement("div");
  body.className = "dash-body";
  body.id = "dash-body";
  overlay.appendChild(body);

  // Footer shortcuts + arena quick-link
  const footer = document.createElement("div");
  footer.className = "dash-footer";
  footer.innerHTML = `
    <span class="dash-shortcut"><kbd>D</kbd> Toggle</span>
    <a class="dash-arena-btn" href="/arena">⚔️ Open Arena</a>
  `;
  overlay.appendChild(footer);

  return { trigger, overlay };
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

/** Populate the dashboard body with arbitrary HTML — used by reading pages. */
export function setDashboardBody(html) {
  const body = $("dash-body");
  if (!body) return;
  body.innerHTML = html || "<p class=\"center quiet\">Nothing to display yet.</p>";
}
