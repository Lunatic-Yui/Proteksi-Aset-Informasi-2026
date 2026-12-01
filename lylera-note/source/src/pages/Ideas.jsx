import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { ideas } from "../data/content.js";

export default function Ideas() {
  return (
    <>
      <PageHeading eyebrow="seeds for another day" title="Ideas & maybes" description="Some have roots; some are just floating past. No pressure to make every thought into a thing." />
      <section className="idea-board">
        {ideas.map((idea, index) => (
          <article className="idea-card" key={idea.title}>
            <span className="idea-index">idea {String(index + 1).padStart(2, "0")}</span>
            <span className="idea-spark" aria-hidden="true">{index % 2 ? "✦" : "✳"}</span>
            <h2>{idea.title}</h2>
            <p>{idea.text}</p>
            <span className="idea-status">{idea.status}</span>
          </article>
        ))}
      </section>
    </>
  );
}
