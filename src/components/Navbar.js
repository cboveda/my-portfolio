import React from "react";
import { FaDev, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page-width header-inner">
        <a className="site-name" href="#about">Chris Boveda</a>
        <nav className="section-nav" aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#endorsements">Endorsements</a>
        </nav>
        <nav className="social-nav" aria-label="Social profiles">
          <a href="https://github.com/cboveda" aria-label="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href="https://www.linkedin.com/in/chris-boveda/" aria-label="LinkedIn">
            <FaLinkedin aria-hidden="true" />
          </a>
          <a href="https://dev.to/cboveda" aria-label="DEV">
            <FaDev aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
