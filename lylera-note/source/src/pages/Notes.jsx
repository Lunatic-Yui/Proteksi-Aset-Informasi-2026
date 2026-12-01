import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { notes } from "../data/content.js";

export default function Notes() {
  return (
    <>
      <PageHeading eyebrow="scribbles & soft reminders" title="Notes to keep" description="Little things collected in the margins. Some are for a future me; some are for whoever needs them." />
      <section className="note-grid">
        {notes.map((note, index) => (
          <article className={`note-card note-card-${index + 1}`} key={note.title}>
            <p className="eyebrow">{note.date}</p>
            <span className="note-pin" aria-hidden="true">✳</span>
            <h2>{note.title}</h2>
            <p>{note.text}</p>
            <span className="note-number">{String(index + 1).padStart(2, "0")}</span>
          </article>
        ))}
      </section>
    </>
  );
}
