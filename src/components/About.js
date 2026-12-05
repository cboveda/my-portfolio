import React from "react";

export default function About() {
  return (
    <section id="about" className="page-width about" aria-labelledby="intro-title">
      <div className="intro">
        <h1 id="intro-title" className="intro-title">
          Hi, I’m <span>Chris.</span>
        </h1>
        <p className="intro-tagline">I make minigames for MONOPOLY GO! at Scopely.</p>
        <ul className="intro-bio">
          <li>
            Before games, I spent over a decade in packaging engineering and
            management, supporting the aerospace, semiconductor, and medical
            industries.
          </li>
          <li>
            Arizona State University · B.S. in Software Engineering · December
            2022 · summa cum laude
          </li>
        </ul>
        <a className="work-link" href="#projects">
          View work <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="portrait">
        <div className="portrait-registration" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>
        <div className="portrait-frame">
          <img
            src="./headshot3.webp"
            alt="Chris Boveda"
            width="1663"
            height="1663"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
