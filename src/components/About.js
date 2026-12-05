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
            I’m an engineer on Scopely’s MONOPOLY GO! minigames team, where I
            developed and shipped key parts of Blocks Boutique.
          </li>
          <li>
            I spent more than a decade in packaging engineering, including as a
            manager, supporting the aerospace, semiconductor, and medical
            industries.
          </li>
          <li>
            I earned a B.S. in Software Engineering from Arizona State University,
            graduating summa cum laude in December 2022.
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
