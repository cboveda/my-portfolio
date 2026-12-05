import React from "react";

export default function About() {
  return (
    <section id="about" className="page-width about" aria-labelledby="intro-title">
      <div className="intro">
        <h1 id="intro-title" className="intro-title">
          Hello, I'm <span>Chris.</span>
        </h1>
        <p className="intro-tagline">I love to solve problems.</p>
        <ul className="intro-bio">
          <li>
            I build minigames for MONOPOLY GO! at Scopely, where I developed and
            shipped key parts of Blocks Boutique.
          </li>
          <li>
            I came to game development from packaging engineering, where I spent
            more than a decade as an engineer and manager supporting the
            aerospace, semiconductor, and medical industries.
          </li>
          <li>
            I graduated summa cum laude from Arizona State University in December
            2022 with a B.S. in Software Engineering.
          </li>
        </ul>
        <a className="work-link" href="#projects">
          View work <span aria-hidden="true">↓</span>
        </a>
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
    </section>
  );
}
