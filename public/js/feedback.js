// ── The feedback box — one form ─────────────────────────────────────────
// The guide's own /guide/request page renders the request form, so there is
// one implementation, one payload and one place to change the wording.
//
// The request goes to the keeper's inbox through POST /api/request, which
// mails it via Formspree (or Resend, or hands back a prefilled letter).

const KINDS = [
  ["person", "Person (character suggestion/correction)"],
  ["place", "Place (suggestion/correction)"],
  ["word", "Word or thing (correction)"],
  ["other", "Stats / Outcomes / Images (duel, balance, portrait)"],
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
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = form.elements;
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

