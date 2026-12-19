"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface Feature {
  title: string;
  body: string;
  icon: ReactNode;
  className?: string;
  href?: string;
  cta?: string;
}

const icon = (path: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {path}
  </svg>
);

const features: Feature[] = [
  {
    title: "Real-time voice conversations",
    body: "Speak naturally and get spoken answers in real time. Interrupt, ask follow-ups, and think out loud, just like with a great tutor.",
    icon: icon(<><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" /><path d="M19 11a7 7 0 0 1-14 0M12 18v3" /></>),
    className: "lp-bento-wide",
    href: "/companions",
    cta: "Try a companion",
  },
  {
    title: "Your tutor, your style",
    body: "Choose a male or female voice and a casual or formal personality.",
    icon: icon(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  },
  {
    title: "Any topic, any depth",
    body: "From derivatives to debate skills: tell your companion exactly what to teach.",
    icon: icon(<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z" /><path d="M8 7h8M8 11h6" /></>),
  },
  {
    title: "Track your journey",
    body: "Every completed lesson is saved, so you can see your progress and pick up where you left off.",
    icon: icon(<><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></>),
    className: "lp-bento-wide",
    href: "/my-journey",
    cta: "Open My Journey",
  },
  {
    title: "Secure, one-click sign-in",
    body: "Sign in in seconds. Your companions and history follow you on every device.",
    icon: icon(<><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>),
  },
  {
    title: "Lessons that fit your day",
    body: "Set a session length that suits you, from a quick 5-minute refresher to a deep-dive.",
    icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
    className: "lp-bento-wide",
  },
];

/** Feature grid with a soft spotlight that follows the cursor across each card. */
const FeatureBento = () => {
  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className="lp-bento">
      {features.map((feature) => (
        <article
          key={feature.title}
          className={`lp-bento-card ${feature.className ?? ""}`}
          onPointerMove={handleMove}
        >
          <div className="lp-bento-icon">{feature.icon}</div>
          <h3 className="lp-bento-title">{feature.title}</h3>
          <p className="lp-bento-body">{feature.body}</p>
          {feature.href && (
            <Link href={feature.href} className="lp-link-arrow">
              {feature.cta} →
            </Link>
          )}
        </article>
      ))}
    </div>
  );
};

export default FeatureBento;
