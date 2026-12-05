import React, { useEffect, useRef } from "react";
import { projects } from "../data";

export default function Projects() {
  const gridRef = useRef(null);

  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { intersectionRatio, target } of entries) {
          if (intersectionRatio >= 0.75) {
            target.setAttribute("data-entered", "");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.75 }
    );

    gridRef.current.querySelectorAll(".project-mark").forEach((mark) => {
      observer.observe(mark);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="work" aria-labelledby="work-title">
      <div className="page-width">
        <h2 id="work-title" className="section-title">Work</h2>
        <div className="project-grid" ref={gridRef}>
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-art">
                <img src={project.header} alt="" loading="lazy" />
              </div>
              <div className="project-copy">
                <p className="project-meta">
                  {project.type}
                  <span className="project-status">{project.date}</span>
                  <span className="project-mark" aria-hidden="true" />
                </p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-tags" aria-label="Technologies">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <a className="project-link" href={project.link}>
                  <span>{project.link.replace(/^https:\/\/(www\.)?/, "")}</span>
                  <span className="project-link-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
