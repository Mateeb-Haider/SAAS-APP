"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { subjectShowcase } from "./data";

const rotatingWords = ["maths", "coding", "science", "languages", "history", "economics"];

const heroLines = [
  { who: "Countsy", text: "Great question! Let's break that integral into two easy parts." },
  { who: "You", text: "Wait, so the area under the curve is the integral?" },
  { who: "Countsy", text: "Exactly. You just explained it better than most textbooks." },
];

const BAR_COUNT = 14;

const LandingHero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [seconds, setSeconds] = useState(12 * 60 + 41);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2200);
    const lines = setInterval(() => setLineIndex((i) => (i + 1) % heroLines.length), 3400);
    const clock = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(words);
      clearInterval(lines);
      clearInterval(clock);
    };
  }, []);

  // Gentle 3D tilt of the voice stage that follows the pointer.
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = stageRef.current;
    if (!node || event.pointerType !== "mouse") return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
  };

  // Soft light that follows the cursor across the hero background.
  const handleSpotlight = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--hx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--hy", `${event.clientY - rect.top}px`);
  };

  const resetTilt = () => {
    stageRef.current?.style.setProperty("--tilt-x", "0deg");
    stageRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  const line = heroLines[lineIndex];
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <section className="lp-hero" onPointerMove={handleSpotlight}>
      <div className="lp-aurora" aria-hidden="true">
        <span className="lp-blob lp-blob-a" />
        <span className="lp-blob lp-blob-b" />
        <span className="lp-blob lp-blob-c" />
      </div>
      <div className="lp-grid-bg" aria-hidden="true" />

      <div className="lp-container lp-hero-inner">
        <div className="lp-hero-copy">
          <p className="lp-kicker lp-enter" style={{ animationDelay: "0ms" }}>
            <span className="lp-live-dot" />
            Real-time AI voice tutors
          </p>

          <h1
            className="lp-hero-title lp-enter"
            style={{ animationDelay: "90ms" }}
            aria-label="Master any subject by simply talking."
          >
            Master{" "}
            <span className="lp-rotator" aria-hidden="true">
              {rotatingWords.map((word, i) => (
                <span
                  key={word}
                  className={i === wordIndex ? "lp-rotator-word is-active" : "lp-rotator-word"}
                  aria-hidden={i !== wordIndex}
                >
                  {word}
                </span>
              ))}
            </span>
            <br />
            by simply <em className="lp-serif lp-gradient-text">talking.</em>
          </h1>

          <p className="lp-hero-sub lp-enter" style={{ animationDelay: "180ms" }}>
            Build a personal AI companion for any topic, pick its voice and
            personality, and learn through natural spoken conversations that
            adapt to your pace.
          </p>

          <div className="lp-hero-actions lp-enter" style={{ animationDelay: "270ms" }}>
            <Link href="/companions/new" className="lp-btn lp-btn-primary">
              Start learning free
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/companions" className="lp-btn lp-btn-ghost">
              Browse companions
            </Link>
          </div>

          <ul className="lp-hero-proof lp-enter" style={{ animationDelay: "360ms" }}>
            <li>
              <span className="lp-check" aria-hidden="true">✓</span> Live voice, no typing
            </li>
            <li>
              <span className="lp-check" aria-hidden="true">✓</span> 6 subjects
            </li>
            <li>
              <span className="lp-check" aria-hidden="true">✓</span> Session history built in
            </li>
          </ul>
        </div>

        <div
          ref={stageRef}
          className="lp-stage lp-enter"
          style={{ animationDelay: "200ms" }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div className="lp-stage-inner">
            <div className="lp-orbit" aria-hidden="true">
              {subjectShowcase.map((s, i) => (
                <span
                  key={s.key}
                  className="lp-orbit-item"
                  style={{ "--angle": `${i * 60 + 30}deg`, backgroundColor: s.color } as React.CSSProperties}
                >
                  <Image src={`/icons/${s.key}.svg`} alt="" width={18} height={18} />
                </span>
              ))}
            </div>

            <div className="lp-orb-wrap" aria-hidden="true">
              <span className="lp-ring lp-ring-1" />
              <span className="lp-ring lp-ring-2" />
              <span className="lp-ring lp-ring-3" />
              <div className="lp-orb">
                <div className="lp-orb-bars">
                  {Array.from({ length: BAR_COUNT }).map((_, i) => (
                    <span key={i} style={{ animationDelay: `${(i * 97) % 900}ms` }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="lp-float lp-float-tutor">
              <div className="lp-float-icon" style={{ backgroundColor: subjectShowcase[0].color }}>
                <Image src="/icons/maths.svg" alt="" width={22} height={22} />
              </div>
              <div>
                <p className="lp-float-title">Countsy · Maths</p>
                <p className="lp-float-sub">Derivatives &amp; Integrals</p>
              </div>
            </div>

            <div className="lp-float lp-float-live">
              <span className="lp-live-dot" />
              Live session <span className="lp-mono">{time}</span>
            </div>

            <div className="lp-float lp-float-bubble">
              <p key={lineIndex} className="lp-bubble-text">
                <strong className={line.who === "You" ? "lp-who-you" : "lp-who-ai"}>{line.who}:</strong>{" "}
                {line.text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;
