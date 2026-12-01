import React from "react";
import { useEffect, useState } from "react";
import PageHeading from "../components/PageHeading.jsx";

async function getErrorMessage(response) {
  try {
    const body = await response.json();
    return body.error || "Something went wrong. Please try again.";
  } catch {
    return "Something went wrong. Please try again.";
  }
}

export default function Confess() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/confessions", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(await getErrorMessage(response));
        return response.json();
      })
      .then((data) => setEntries(data.confessions))
      .catch((loadError) => {
        if (loadError.name !== "AbortError") {
          setStatus("could not load the notes right now. please try again later.");
          setLoadError(true);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setStatus("sending your note…");
    setError(false);

    try {
      const response = await fetch("/api/confessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (!response.ok) throw new Error(await getErrorMessage(response));

      const { confession } = await response.json();
      setEntries((current) => [confession, ...current]);
      setName("");
      setMessage("");
      setStatus("your note is here. thank you for leaving it.");
    } catch (submitError) {
      setStatus(submitError.message || "Something went wrong. Please try again.");
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeading
        eyebrow="a small open mailbox"
        title="Leave a little note"
        description="A hello, a thought, a secret you don't need to sign. Leave your words here and they might keep someone company."
      />
      <section className="confess-layout">
        <form className="confess-form" onSubmit={handleSubmit}>
          <label htmlFor="name">what should we call you? <span>(optional)</span></label>
          <input
            id="name"
            name="name"
            type="text"
            maxLength={48}
            placeholder="a quiet stranger"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <label htmlFor="message">your note <span>· up to 1000 characters</span></label>
          <textarea
            id="message"
            name="message"
            maxLength={1000}
            rows={6}
            placeholder="write whatever feels right..."
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <div className="form-footer">
            <span>{message.length} / 1000</span>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "sending…" : "leave it here"} <span aria-hidden="true">↗</span>
            </button>
          </div>
          <p className={`form-message${error ? " is-error" : ""}`} role="status" aria-live="polite">{status}</p>
          <p className="privacy-note">Your note is saved on this site and visible to anyone who visits. Please don't include anything private.</p>
        </form>
        <aside className="confess-aside">
          <span className="aside-spark" aria-hidden="true">✳</span>
          <p className="eyebrow">a little reminder</p>
          <blockquote>“You never know which small kindness will become somebody's reason to stay soft.”</blockquote>
          <span className="quote-credit">— left here for you</span>
        </aside>
      </section>
      <section className="wall-section">
        <div className="wall-heading">
          <div><p className="eyebrow">from the open mailbox</p><h2>Notes left here</h2></div>
          <span className="wall-count">{loading ? "loading…" : `${entries.length} ${entries.length === 1 ? "note" : "notes"}`}</span>
        </div>
        <div className="confession-list">
          {loading && <p className="empty-state">gathering the little notes…</p>}
          {!loading && entries.length === 0 && !loadError && (
            <p className="empty-state">nothing here just yet. you could be the first <span aria-hidden="true">✳</span></p>
          )}
          {!loading && loadError && <p className="empty-state">{status}</p>}
          {entries.map((entry) => (
            <article className="confession-card" key={entry.id}>
              <p className="confession-message" dangerouslySetInnerHTML={{ __html: entry.message }} />
              <p className="confession-byline">— {entry.name}</p>
            </article>
          ))}
        </div>
        <p className="privacy-note">
          If something here felt out of place,{" "}
          <a href="http://localhost:3001" target="_blank" rel="noreferrer">let yui know</a>.
        </p>
      </section>
    </>
  );
}
