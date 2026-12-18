// ── The timeline of the ages ────────────────────────────────────────────────
// Every age of Arda, from the Years of the Lamps to the Age of Men, on one
// page. The server runs each event through the auto-linker, so names and
// lands are links into the Red Book; this module draws the rail, the era
// chips, and the filter. One fetch builds the whole page.
import { content, esc, setTitle, setDescription, getJson, failed, errorPanel, saveHub } from "./core.js";

// Short chip labels — "After the Third Age" would read as a second Third Age
// chip, so each era carries its own word for the chip bar.
const CHIP_LABELS = {
  before: "Before the Ages",
  trees: "Years of the Trees",
  first: "First Age",
  second: "Second Age",
  third: "Third Age",
  after: "Fourth Age",
};

export async function renderTimeline() {
  content().innerHTML = `<p class="center quiet">Unrolling the years…</p>`;
  const d = await getJson("/api/guide/timeline");
  if (failed(d) || !d || !Array.isArray(d.eras)) return errorPanel("The timeline");
  const eras = d.eras;
  setTitle("The Ages of the World");
  setDescription("A timeline of Middle-earth: the Years of the Lamps, the Years of the Trees, the First, Second and Third Ages, and the Age of Men after them — every name a page of the Red Book.");
  saveHub("/guide/timeline", "The Ages of the World");

  const total = eras.reduce((n, e) => n + e.events.length, 0);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article timeline">
      <p class="kicker">from the Years of the Lamps to the Age of Men</p>
      <h1>The Ages of the World</h1>
      <p class="timeline-intro">Every age in order, before the Sun rose and after the Ring was unmade —
        ${total} deeds of ${eras.length} ages. Names and lands are links into the Red Book.
        The page tells the endings: read on only if you are ready.</p>
      <nav class="tl-chips" aria-label="Choose an age">
        <button class="tl-chip active" data-era="all" aria-pressed="true">All ages</button>
        ${eras.map((e) => `<button class="tl-chip" data-era="${esc(e.id)}" aria-pressed="false">${esc(CHIP_LABELS[e.id] || e.title)}</button>`).join("")}
      </nav>
      <p id="tl-status" class="quiet" role="status" aria-live="polite" hidden></p>
      <div class="tl-rail">
        ${eras.map((e) => `
          <section class="tl-era" id="tl-${esc(e.id)}">
            <header class="tl-era-head">
              <h2>${esc(e.title)}</h2>
              <p class="tl-span">${esc(e.span)}</p>
              <p class="tl-kicker">${esc(e.kicker)}</p>
            </header>
            <ol class="tl-events">
              ${e.events.map((ev) => `
                <li class="tl-event">
                  <div class="tl-year">${esc(ev.year)}</div>
                  <div class="tl-body">
                    <h3>${esc(ev.title)}</h3>
                    <p>${ev.html}</p>
                  </div>
                </li>`).join("")}
            </ol>
          </section>`).join("")}
      </div>
    </div>`;

  // The era chips: "All ages" shows every era; a single chip shows one.
  // The chosen chip is marked active, and the address bar carries the era
  // so Back and refresh keep the choice.
  const chips = [...content().querySelectorAll(".tl-chip")];
  const sections = [...content().querySelectorAll(".tl-era")];
  // A chip is a toggle, so it should say so itself: without aria-pressed the
  // only sign of the chosen age is a colour, which a screen reader never sees.
  // The polite status line then says what the tap just did — how much of the
  // rail is now on the page — and the view moves to the head of the chosen
  // age, because hiding the ages above the reader's scroll position shrinks
  // the page under them and would otherwise strand them mid-list.
  const statusEl = content().querySelector("#tl-status");
  const choose = (era, push = true) => {
    for (const chip of chips) {
      const on = chip.dataset.era === era;
      chip.classList.toggle("active", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    }
    for (const section of sections) {
      section.hidden = era !== "all" && section.id !== `tl-${era}`;
    }
    const shown = eras.find((e) => e.id === era);
    const deeds = shown ? shown.events.length : total;
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.textContent = shown
        ? `Showing ${shown.title} — ${deeds} deed${deeds === 1 ? "" : "s"}.`
        : `Showing all ${eras.length} ages — ${total} deeds.`;
    }
    // Land on the head of what is now on the page, but only when it is out of
    // sight: a chip tapped from the top of the page must not jolt the view
    // when the chosen age already fills the screen.
    const head = (shown ? sections.find((s) => s.id === `tl-${era}`) : sections[0])?.querySelector("h2");
    if (head) {
      const box = head.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) {
        const calm = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        head.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
      }
    }
    if (push) history.replaceState(null, "", era === "all" ? "/guide/timeline" : `/guide/timeline#${era}`);
  };
  chips.forEach((chip) => chip.addEventListener("click", () => choose(chip.dataset.era || "all")));
  // A link like /guide/timeline#first opens already filtered to that era.
  const fromHash = location.hash.replace(/^#/, "");
  if (fromHash && sections.some((s) => s.id === `tl-${fromHash}`)) choose(fromHash, false);
}
