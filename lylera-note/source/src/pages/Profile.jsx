import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <>
      <PageHeading eyebrow="the person behind the pages" title="A little about me" description="Hi, I'm Lylera. This is where the things I think about get to stretch their legs." />
      <section className="profile-layout">
        <div className="profile-art" role="img" aria-label="A soft sun setting over a quiet landscape">
          <div className="profile-sun" />
          <span className="profile-star profile-star-a">✳</span>
          <span className="profile-star profile-star-b">✦</span>
          <div className="profile-caption">still learning<br />how to be here</div>
        </div>
        <div className="profile-copy">
          <p className="eyebrow">hello, nice to meet you</p>
          <h2>Collector of little things.<br /><em>Writer of almost-stories.</em></h2>
          <p>I like quiet corners, words that feel like a warm drink, and making up people who are braver than I am. This space is my notebook with the pages left open.</p>
          <p>Stay as long as you like. There is no right way to wander around here.</p>
          <Link className="text-link" to="/confess">say something, if you want <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
