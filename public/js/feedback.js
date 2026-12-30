// ── The feedback box — one form, every page ──────────────────────────────
// A reader who spots a wrong stat, a portrait that does not fit, or a name
// the book leaves out should not have to hunt for a form. This module hangs
// a launcher on every page and holds the form in a dialog. The guide's own
// /guide/request page renders the same form, so there is one implementation,
// one payload and one place to change the wording.
//
// The request goes to the keeper's inbox through POST /api/request, which
// mails it via Formspree (or Resend, or hands back a prefilled letter).

const KINDS = [
  ["person", "Person (character suggestion/correction)"],
  ["place", "Place (suggestion/correction)"],
  ["word", "Word or thing (correction)"],
  ["other", "Stats / Outcomes / Images (duel, balance, portrait)"],
  ["general", "General feedback"],
];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** The form itself — the fields the keeper needs to act on a report. */
export function feedbackForm(preset = {}) {
  const kind = KINDS.some(([k]) => k === preset.kind) ? preset.kind : "other";
  return `
    <form class="fb-form" novalidate>
      <div class="fb-row">
        <label class="fb-label">Feedback type
          <select class="fb-select" name="kind">
            ${KINDS.map(([k, label]) => `<option value="${k}"${k === kind ? " selected" : ""}>${esc(label)}</option>`).join("")}
          </select>
        </label>
        <label class="fb-label">Name or description
          <input class="fb-input" name="name" type="text" maxlength="80" required placeholder="e.g. Boromir or Minas Tirith" value="${esc(preset.name || "")}" />
        </label>
      </div>
      <label class="fb-label">What about it? (as the books tell it)
        <textarea class="fb-text" name="meaning" rows="4" maxlength="1200" required placeholder="Describe the issue or suggestion — who, what, where, and what should change"></textarea>
      </label>
      <div class="fb-row">
        <label class="fb-label">Where does it appear? (optional)
          <input class="fb-input" name="book" type="text" maxlength="120" placeholder="e.g. The Fellowship of the Ring, ch. 7" />
        </label>
        <label class="fb-label">Your email (optional, for a reply)
          <input class="fb-input" name="email" type="email" maxlength="80" placeholder="you@example.com" />
        </label>
      </div>
      <p class="fb-privacy">Your email travels only to the keeper's inbox, is used for no other purpose, is never published or shared, and is struck from the record at your word.</p>
      <button type="submit" class="fb-submit">Send the feedback</button>
      <p class="fb-status" role="status"></p>
    </form>`;
}

/** Wire a form built by feedbackForm() to POST /api/request. */
export function bindFeedback(form) {
  if (!form || form.dataset.fbBound) return;
  form.dataset.fbBound = "1";
  const status = form.querySelector(".fb-status");
  const submit = form.querySelector(".fb-submit");
  // Clear the "still needed" mark the moment the reader starts filling that
  // field in, so the flag never outlives the mistake it was raised for.
  form.addEventListener("input", (e) => {
    if (e.target instanceof Element) e.target.removeAttribute("aria-invalid");
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = form.elements;
    // The form carries `required` but `novalidate`, so a reader who taps Send
    // with an empty box would otherwise seal a blank letter and get the
    // keeper's generic failure back. Name what is missing, mark it, and hand
    // the keys to the first empty field so one tap on Send is one keystroke
    // from finishing the report.
    const missing = [
      [fields.name, "a name or description"],
      [fields.meaning, "a note on what is wrong"],
    ].filter(([el]) => !el.value.trim());
    if (missing.length) {
      status.textContent = `The letter still needs ${missing.map(([, label]) => label).join(" and ")}.`;
      const [first] = missing[0];
      first.setAttribute("aria-invalid", "true");
      first.focus();
      return;
    }
    submit.disabled = true;
    status.textContent = "Sealing the letter…";
    try {
      const r = await fetch("/api/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: fields.kind.value, name: fields.name.value.trim(), meaning: fields.meaning.value.trim(),
          book: fields.book.value.trim(), email: fields.email.value.trim(),
        }),
      });
      const body = await r.json().catch(() => null);
      if (r.ok && body && body.ok && body.delivered) {
        status.textContent = "Sent — thank you. Your feedback is on its way to the book's keeper.";
        form.reset();
      } else if (r.ok && body && body.ok && body.mailto) {
        const addressed = /^mailto:[^?]/.test(body.mailto);
        status.innerHTML = `The raven is resting tonight, so the letter must go by hand: <a href="${body.mailto}">open it, ready written, in your own mail</a>${addressed ? " and send it along." : " — it will open addressed and filled in; send it to the book's keeper."}`;
      } else {
        throw new Error((body && body.error) || "could not send");
      }
    } catch (err) {
      status.textContent = (err && err.message ? err.message : "The letter blew away — try again in a moment.");
    }
    submit.disabled = false;
  });
}

/** The launcher and the dialog it opens. Mounted once, on every page. */
function mount() {
  if (!document.body || document.querySelector("[data-fb-launcher]")) return;

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "fb-launcher";
  launcher.dataset.fbLauncher = "";
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.innerHTML = `<span class="fb-launcher-mark" aria-hidden="true">✉</span><span class="fb-launcher-text">Feedback</span>`;

  const dialog = document.createElement("dialog");
  dialog.className = "fb-dialog";
  dialog.dataset.fbDialog = "";
  dialog.setAttribute("aria-labelledby", "fb-title");
  dialog.innerHTML = `
    <div class="fb-head">
      <h2 class="fb-title" id="fb-title">Give Feedback</h2>
      <button type="button" class="fb-close" aria-label="Close the feedback box">×</button>
    </div>
    <p class="fb-intro">A wrong stat, a portrait that does not fit, or something the book leaves out? Tell the keeper.</p>
    ${feedbackForm()}`;

  document.body.append(launcher, dialog);
  bindFeedback(dialog.querySelector(".fb-form"));

  launcher.addEventListener("click", () => {
    // A page about a subject names it; a report about that page should too.
    const about = /^\/guide\/(character|place|article)\//.test(location.pathname);
    const heading = about ? document.querySelector(".book-page #content h1") : null;
    const name = dialog.querySelector('[name="name"]');
    const prefill = !!(heading && name && !name.value.trim());
    if (prefill) name.value = heading.textContent.trim();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    // A page about a subject already named it: the reader's next act is to
    // say what is wrong, so land them on the report box instead of the kind
    // picker. No prefill means the subject is unknown — the picker leads.
    const first = prefill ? dialog.querySelector('.fb-form [name="meaning"]') : dialog.querySelector(".fb-select");
    if (first) first.focus();
  });
  dialog.querySelector(".fb-close").addEventListener("click", () => dialog.close());
  // A click on the backdrop lands on the dialog itself.
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  // Keys typed in the box belong to the box: the arena's duel shortcuts must
  // not fire while a reader is writing a report. Escape closes the box here
  // too — where showModal() is unavailable the dialog is a plain open element
  // and the key otherwise does nothing — and however the box closes (×,
  // backdrop, or Escape), the keys go back to the launcher so a keyboard
  // reader is not left stranded on the page.
  dialog.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.isComposing) return;
    if (e.key === "Escape") dialog.close();
  });
  dialog.addEventListener("close", () => launcher.focus());
}

mount();
