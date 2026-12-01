import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { journey } from "../data/content.js";

export default function Journey() {
  return (
    <>
      <PageHeading eyebrow="a work in progress" title="The journey" description="Not a timeline so much as a trail of little breadcrumbs. Still figuring out where it goes." />
      <section className="timeline">
        {journey.map((moment, index) => (
          <article className="timeline-item" key={moment.title}>
            <span className="timeline-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="timeline-content">
              <p className="eyebrow">{moment.date}</p>
              <h2>{moment.title}</h2>
              <p>{moment.text}</p>
            </div>
            <span className="timeline-spark" aria-hidden="true">✳</span>
          </article>
        ))}
      </section>
      <p className="endnote">the story is still being written <span aria-hidden="true">✦</span></p>
    </>
  );
}
