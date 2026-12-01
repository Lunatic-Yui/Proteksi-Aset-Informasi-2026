import React from "react";
import { Link } from "react-router-dom";

const doors = [
  { to: "/book", number: "01 / shelf", icon: "↗", title: "Books", text: "Stories I've carried home.", color: "lilac" },
  { to: "/note", number: "02 / margins", icon: "✳", title: "Notes", text: "Things worth keeping close.", color: "peach" },
  { to: "/ideas", number: "03 / someday", icon: "✦", title: "Ideas", text: "Seeds waiting for rain.", color: "sage" },
  { to: "/character", number: "04 / imagined", icon: "↗", title: "Characters", text: "People from other worlds.", color: "blue" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> a little corner of the internet</p>
          <h1>For the things<br />that <em>stay</em> with us.</h1>
          <p className="hero-description">A home for unfinished thoughts, well-loved stories, made-up people, and everything I don't want to lose.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/journey">wander around <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to="/profile">a little about me <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-footnote"><span className="scribble" aria-hidden="true">✳</span> take what you need, leave what you can</div>
        </div>
        <div className="hero-art" role="img" aria-label="Illustration of a moon above a quiet landscape">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="moon" />
          <div className="star star-one">✳</div><div className="star star-two">✦</div><div className="star star-three">·</div>
          <div className="hill hill-back" /><div className="hill hill-front" />
          <div className="art-caption"><span>somewhere soft</span><span>no. 001</span></div>
        </div>
      </section>

      <section className="home-grid">
        <div className="section-intro">
          <p className="eyebrow">the little archive</p>
          <h2>Pick a door.<br /><em>Any door.</em></h2>
          <p>There isn't really a map. Just little rooms filled with the things I like.</p>
        </div>
        <div className="door-grid">
          {doors.map((door) => (
            <Link className={`door-card door-${door.color}`} key={door.to} to={door.to}>
              <span className="door-number">{door.number}</span>
              <span className="door-icon" aria-hidden="true">{door.icon}</span>
              <h3>{door.title}</h3>
              <p>{door.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="quote-strip">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>We are all made of little things we thought nobody noticed.</blockquote>
        <span className="quote-credit">— a note to myself</span>
      </section>

      <section className="confess-banner">
        <div><p className="eyebrow">a note from you</p><h2>Leave something<br /><em>here, if you like.</em></h2></div>
        <p>No names required. A thought, a secret, a little hello — this corner has room.</p>
        <Link className="button button-light" to="/confess">leave a note <span aria-hidden="true">↗</span></Link>
        <span className="banner-star" aria-hidden="true">✳</span>
      </section>
    </>
  );
}
