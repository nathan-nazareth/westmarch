// ── Request an addition ────────────────────────────────────────────────────
// Reached from the bottom of every search: the reader names something the
// book lacks, and the request goes to the editor's email (via the API's
// provider) — or, where no mail is configured, as a prefilled letter they
// send themselves.
import { $, content, esc, setTitle } from "./core.js";

export function renderRequest(presetQuery = "") {
  setTitle("Request an addition");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article request-page">
      <p class="kicker">the margins of the book</p>
      <h1>Request an addition</h1>
      <p class="desc intro">The Red Book is missing something? Name it — a person, a place, a word of the books — and say what it is. Good requests get their own page, credited to the shelf.</p>
      <form id="request-form">
        <div class="req-row">
          <label>It is a…
            <select name="kind">
              <option value="person">Person</option>
              <option value="place">Place</option>
              <option value="word">Word or thing</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label>Name or word
            <input name="name" type="text" placeholder="e.g. Goldberry" maxlength="80" required value="${esc(presetQuery)}" />
          </label>
        </div>
        <label>What is it? (as the books tell it)
          <textarea name="meaning" rows="4" placeholder="A sentence or three is plenty — who they are, or what the word means…" maxlength="1200" required></textarea>
        </label>
        <div class="req-row">
          <label>Where it appears (optional)
            <input name="book" type="text" placeholder="e.g. The Fellowship of the Ring, ch. 7" maxlength="120" />
          </label>
          <label>Your email (optional, for a reply)
            <input name="email" type="email" placeholder="you@example.com" maxlength="80" />
          </label>
        </div>
        <p class="quiet quiet-small">Your email travels only to the keeper's inbox, is used for no other purpose, is never published or shared, and is struck from the record at your word.</p>
        <button type="submit" class="retry-btn">Send the request</button>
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
        note.innerHTML = `Sent — thank you. Your request is on its way to the book's keeper.`;
        f.reset();
      } else if (r.ok && body && body.ok && body.mailto) {
        const addressed = !/^mailto:\?/.test(body.mailto);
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
