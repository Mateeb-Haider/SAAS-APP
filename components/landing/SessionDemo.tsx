"use client";

import { useEffect, useRef, useState } from "react";

const script = [
  { role: "ai", text: "Hi! Today we're exploring how neurons send signals. Ready?" },
  { role: "you", text: "Yes! But how does a signal actually jump between neurons?" },
  { role: "ai", text: "Great question. It crosses a tiny gap called a synapse, carried by chemical messengers." },
  { role: "you", text: "So it's electrical inside, chemical in between?" },
  { role: "ai", text: "Exactly right. You just summarised the whole lesson in one sentence." },
] as const;

const BARS = 28;

/** A looping, scripted example conversation that plays while it's on screen. */
const SessionDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const delay = shown >= script.length ? 3600 : shown === 0 ? 500 : 1900;
    const timer = setTimeout(() => {
      setShown((n) => (n >= script.length ? 0 : n + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [inView, shown]);

  useEffect(() => {
    if (!inView) return;
    const clock = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(clock);
  }, [inView]);

  const lastRole = shown > 0 ? script[Math.min(shown, script.length) - 1].role : "ai";
  const speaking = inView && shown < script.length;
  const visible = script.slice(0, shown).slice(-4);

  return (
    <div ref={ref} className="lp-device" data-speaking={speaking ? lastRole : "none"}>
      <div className="lp-device-top">
        <div className="lp-device-who">
          <span className="lp-device-avatar" aria-hidden="true">N</span>
          <div>
            <p className="lp-device-name">Neura · Science</p>
            <p className="lp-device-status">
              <span className="lp-live-dot" /> {speaking ? (lastRole === "you" ? "Listening…" : "Speaking…") : "Session paused"}
            </p>
          </div>
        </div>
        <span className="lp-device-time lp-mono">
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
        </span>
      </div>

      <div className="lp-wave" aria-hidden="true">
        {Array.from({ length: BARS }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${(i * 53) % 700}ms` }} />
        ))}
      </div>

      <div className="lp-transcript" aria-live="polite">
        {visible.map((line, i) => (
          <p key={`${shown}-${i}-${line.text}`} className={line.role === "you" ? "lp-line lp-line-you" : "lp-line lp-line-ai"}>
            {line.text}
          </p>
        ))}
      </div>

      <div className="lp-device-controls" aria-hidden="true">
        <span className="lp-ctrl">🎙 Mic on</span>
        <span className="lp-ctrl lp-ctrl-end">End session</span>
      </div>
      <p className="lp-device-note">Example conversation</p>
    </div>
  );
};

export default SessionDemo;
