import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { papers } from "../data/content.js";

export default function Papers() {
  return (
    <>
      <PageHeading eyebrow="longer thoughts, loosely held" title="Papers & pieces" description="A few longer things I've been turning over. Read slowly, or don't — they're not going anywhere." />
      <section className="paper-list">
        {papers.map((paper, index) => (
          <article className="paper-card" key={paper.title}>
            <span className="paper-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="eyebrow">{paper.tag}</p>
              <h2>{paper.title}</h2>
              <p>{paper.text}</p>
              <span className="paper-read">a little essay <span aria-hidden="true">↗</span></span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
