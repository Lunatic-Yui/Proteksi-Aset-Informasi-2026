import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { books } from "../data/content.js";

export default function Books() {
  return (
    <>
      <PageHeading eyebrow="the well-loved shelf" title="Books & borrowed worlds" description="A few stories that found their way into my hands — and stayed a little longer." />
      <section className="book-list">
        {books.map((book, index) => (
          <article className="book-row" key={book.title}>
            <span className="book-index">{String(index + 1).padStart(2, "0")}</span>
            <div className={`book-cover cover-${index + 1}`} aria-label={`Cover for ${book.title}`}>
              <span>{book.title.split(" ").slice(0, 3).join(" ")}</span>
              <small>{book.author}</small>
            </div>
            <div className="book-info">
              <p className="eyebrow">on the shelf</p>
              <h2>{book.title}</h2>
              <p className="book-author">by {book.author}</p>
              <p>{book.note}</p>
            </div>
            <span className="book-star" aria-hidden="true">✳</span>
          </article>
        ))}
      </section>
      <div className="small-note">the shelf is always growing <span aria-hidden="true">↗</span></div>
    </>
  );
}
