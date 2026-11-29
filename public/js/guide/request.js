// ── Feedback request ────────────────────────────────────────────────────
// Reached from the bottom of every search: the reader reports something
// that needs attention — a suggestion, incorrect info, wrong stats,
// wrong duel outcomes, or images that don't fit. The request goes to the
// editor's email via Formspree (or Resend, or as a prefilled letter).
//
// Feedback types:
//   person   - Character suggestion or correction
//   place    - Place suggestion or correction
//   word     - Word, phrase, or concept correction
//   other    - Stats, outcomes, images, or other feedback
import { $, esc, content, setTitle, setDescription } from "./core.js";

export function renderRequest(presetQuery = "", presetType = "other") {
  setTitle("Give Feedback");
  setDescription("Tell the keeper what the Red Book got wrong or left out — a suggestion, a correction, or a note on the stats.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article request-page">
      <p class="kicker">the margins of the book</p>
      <h1>Give Feedback</h1>
      <p class="desc intro">Is something wrong or missing from the Red Book? Tell the keeper — a suggestion, a correction, or feedback on stats/outcomes/images. Good feedback gets reviewed and the book is kept accurate.</p>
      <form id="request-form">
        <div class="req-row">
          <label>Feedback type
            <select name="kind">
              <option value="person"${presetType === "person" ? ' selected' : ''}>Person (character suggestion/correction)</option>
              <option value="place"${presetType === "place" ? ' selected' : ''}>Place (suggestion/correction)</option>
              <option value="word"${presetType === "word" ? ' selected' : ''}>Word or thing (correction)</option>
              <option value="other"${presetType === "other" ? ' selected' : ''}>Stats / Outcomes / Images (duel, balance, portrait)</option>
            </select>
          </label>
          <label>Name or description
            <input name="name" type="text" placeholder="e.g. Boromir or Minas Tirith" maxlength="80" required value="${esc(presetQuery)}" />
          </label>
        </div>
        <label>What about it? (as the books tell it)
          <textarea name="meaning" rows="4" placeholder="Describe the issue or suggestion — who, what, where, and what should change" maxlength="1200" required></textarea>
        </label>
        <div class="req-row">
          <label>Where does it appear? (optional)
            <input name="book" type="text" placeholder="e.g. The Fellowship of the Ring, ch. 7" maxlength="120" />
          </label>
          <label>Your email (optional, for a reply)
            <input name="email" type="email" placeholder="you@example.com" maxlength="80" />
          </label>
        </div>
        <p class="quiet quiet-small">Your email travels only to the keeper's inbox, is used for no other purpose, is never published or shared, and is struck from the record at your word.</p>
        <button type="submit" class="retry-btn">Send the feedback</button>
        <p id="request-note" class="quiet"></p>
      </form>
    </div>`;

  const note = $("request-note");
  $("request-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true;
    note.textContent = "Sealing the letter…";
    try {
      const r = await fetch("/api/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: f.kind.value, name: f.name.value.trim(), meaning: f.meaning.value.trim(),
          book: f.book.value.trim(), email: f.email.value.trim(),
        }),
      });
      const body = await r.json().catch(() => null);
      if (r.ok && body && body.ok && body.delivered) {
        note.innerHTML = `Sent — thank you. Your feedback is on its way to the book's keeper.`;
        f.reset();
      } else if (r.ok && body && body.ok && body.mailto) {
        const addressed = !/^mailto:/.test(body.mailto);
        note.innerHTML = `The raven is resting tonight, so the letter must go by hand: <a href="${body.mailto}">open it, ready written, in your own mail</a>${addressed ? " and send it along." : " — it will open addressed and filled in; send it to the book's keeper."}`;
      } else {
        throw new Error((body && body.error) || "could not send");
      }
    } catch (err) {
      note.textContent = (err && err.message ? err.message : "The letter blew away — try again in a moment.");
    }
    btn.disabled = false;
  });
}