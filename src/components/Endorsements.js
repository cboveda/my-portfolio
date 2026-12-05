import React, { useState } from "react";
import { endorsements } from "../data";

export default function Endorsements() {
  const [expandedEndorsements, setExpandedEndorsements] = useState(() =>
    Array(endorsements.length).fill(false)
  );

  function toggleExpandedEndorsement(index) {
    setExpandedEndorsements((expanded) =>
      expanded.map((value, i) => (i === index ? !value : value))
    );
  }

  return (
    <section
      id="endorsements"
      className="endorsements"
      aria-labelledby="endorsements-title"
    >
      <div className="page-width">
        <h2 id="endorsements-title" className="section-title">Endorsements</h2>
        <div className="endorsement-grid">
          {endorsements.map((endorsement, index) => {
            const expanded = expandedEndorsements[index];
            const quoteId = `endorsement-quote-${index}`;

            return (
              <figure className="endorsement-card" key={endorsement.name}>
                <div className="endorsement-copy">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote id={quoteId}>
                    <p>{expanded ? endorsement.quote : endorsement.summary}</p>
                  </blockquote>
                  <button
                    type="button"
                    className="quote-toggle"
                    aria-expanded={expanded}
                    aria-controls={quoteId}
                    onClick={() => toggleExpandedEndorsement(index)}
                  >
                    {expanded ? "Show excerpt" : "Read full quote"}
                    <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                  </button>
                </div>
                <figcaption>
                  <img src={endorsement.image} alt="" width="56" height="56" loading="lazy" />
                  <div>
                    <strong>{endorsement.name}</strong>
                    <span>{endorsement.title} · {endorsement.company}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
