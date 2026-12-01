import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { characters } from "../data/content.js";

export default function Characters() {
  return (
    <>
      <PageHeading eyebrow="people who live between the lines" title="Character files" description="Not quite real, but real enough to miss. Meet a few people from the stories still taking shape." />
      <section className="character-grid">
        {characters.map((character) => (
          <article className={`character-card character-${character.color}`} key={character.name}>
            <span className="character-number">{character.symbol}</span>
            <div className="character-avatar" aria-hidden="true">{character.name.slice(0, 1)}</div>
            <p className="eyebrow">a work in progress</p>
            <h2>{character.name}</h2>
            <p>{character.role}</p>
            <span className="character-bottom">file / {character.symbol.toLowerCase()}</span>
          </article>
        ))}
      </section>
      <p className="endnote">more lives are still unfolding <span aria-hidden="true">✦</span></p>
    </>
  );
}
