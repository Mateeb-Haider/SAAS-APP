"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { subjectShowcase, type LandingCompanion } from "./data";

interface SubjectExplorerProps {
  companions: LandingCompanion[];
}

const SubjectExplorer = ({ companions }: SubjectExplorerProps) => {
  const [activeKey, setActiveKey] = useState(subjectShowcase[0].key);
  const active = subjectShowcase.find((s) => s.key === activeKey) ?? subjectShowcase[0];
  const realMatches = companions.filter((c) => c.subject === active.key).slice(0, 2);

  return (
    <div className="lp-explorer">
      <div className="lp-tabs" role="tablist" aria-label="Subjects">
        {subjectShowcase.map((subject) => {
          const selected = subject.key === active.key;
          return (
            <button
              key={subject.key}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? "lp-tab is-active" : "lp-tab"}
              onClick={() => setActiveKey(subject.key)}
              onMouseEnter={() => setActiveKey(subject.key)}
            >
              <span className="lp-tab-icon" style={{ backgroundColor: subject.color }}>
                <Image src={`/icons/${subject.key}.svg`} alt="" width={18} height={18} />
              </span>
              {subject.label}
            </button>
          );
        })}
      </div>

      <article
        key={active.key}
        className="lp-preview"
        role="tabpanel"
        style={{ "--subject": active.color, "--subject-accent": active.accent } as React.CSSProperties}
      >
        <div className="lp-preview-glow" aria-hidden="true" />
        <div className="lp-preview-head">
          <div className="lp-preview-icon">
            <Image src={`/icons/${active.key}.svg`} alt={active.label} width={40} height={40} />
          </div>
          <div>
            <p className="lp-preview-eyebrow">Example tutor</p>
            <h3 className="lp-preview-name">{active.tutor}</h3>
            <p className="lp-preview-topic">{active.topic}</p>
          </div>
        </div>

        <blockquote className="lp-preview-quote">
          <span className="lp-quote-mark" aria-hidden="true">&ldquo;</span>
          {active.opener}
        </blockquote>

        {realMatches.length > 0 && (
          <div className="lp-preview-real">
            <p className="lp-preview-eyebrow">Live in the library</p>
            {realMatches.map((c) => (
              <Link key={c.id} href={`/companions/${c.id}`} className="lp-preview-real-item">
                <span className="lp-preview-real-name">{c.name}</span>
                <span className="lp-preview-real-meta">{c.duration} min</span>
              </Link>
            ))}
          </div>
        )}

        <div className="lp-preview-actions">
          <Link href={`/companions?subject=${active.key}`} className="lp-btn lp-btn-dark">
            Explore {active.label.toLowerCase()} companions
          </Link>
          <Link href="/companions/new" className="lp-link-arrow">
            Build your own →
          </Link>
        </div>
      </article>
    </div>
  );
};

export default SubjectExplorer;
