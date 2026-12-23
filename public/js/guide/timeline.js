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
      <p class="tl-foot"><button type="button" class="tl-top" data-tl-top>Back to the ages</button></p>
    </div>`;

  // The era chips: "All ages" shows every era; a single chip shows one.
  // The chosen chip is marked active, and the address bar carries the era
  // so Back and refresh keep the choice.
  // The rail is long and the chips that choose an age sit at its head, so a
  // reader who has walked to the last deed of an age used to have to scroll
  // the whole rail back up by hand to pick another. The foot of the rail
  // carries one control that hands them straight back, and moves focus to the
  // chosen chip so a keyboard reader continues from the choices rather than
  // from the top of the document. One delegated listener on this render's own
  // article, so it dies with the page and never stacks up across visits.
  content().querySelector(".article.timeline")?.addEventListener("click", (e) => {
    if (!e.target.closest("[data-tl-top]")) return;
    const bar = content().querySelector(".tl-chips");
    if (!bar) return;
    const calm = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    bar.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    const chosen = bar.querySelector(".tl-chip.active") || bar.querySelector(".tl-chip");
    if (chosen) chosen.focus({ preventScroll: true });
  });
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
  // One delegated click on the bar chooses a chip: no chip is wired on its own,
  // so re-rendering or adding a chip can never double-fire or miss one.
  const chipBar = content().querySelector(".tl-chips");
  chipBar?.addEventListener("click", (e) => {
    const chip = e.target.closest(".tl-chip");
    if (chip) choose(chip.dataset.era || "all");
  });
  // A chip bar is a row of choices, so a keyboard reader should be able to walk
  // it with the arrow keys instead of tabbing past every chip to reach the next
  // age. Left/Right step along the row and wrap at the ends; Home/End jump to
  // the first and last chip. The keys only move the hands — Enter and Space
  // still choose, exactly as a click does — so nothing is filtered behind the
  // reader's back. Up/Down are left alone on purpose: they keep scrolling the
  // page for a reader whose focus happens to rest on a chip. One delegated
  // listener on the bar, so no chip is wired twice.
  // (chipBar already declared above)
  chipBar?.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const active = document.activeElement;
    if (e.key === "Escape" && active?.classList.contains("tl-chip") && active?.dataset.era && active.dataset.era !== "all") {
      e.preventDefault();
      choose("all");
      return;
    }
    const at = chips.indexOf(document.activeElement);
    if (at === -1 || chips.length === 0) return;
    const last = chips.length - 1;
    const to = e.key === "ArrowRight" ? (at === last ? 0 : at + 1)
      : e.key === "ArrowLeft" ? (at === 0 ? last : at - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (to === -1) return;
    e.preventDefault();
    chips[to].focus();
  });
  // A link like /guide/timeline#first opens already filtered to that era.
  const fromHash = location.hash.replace(/^#/, "");
  if (fromHash && sections.some((s) => s.id === `tl-${fromHash}`)) choose(fromHash, false);
}
