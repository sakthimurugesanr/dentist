"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const quotes = [
  "Every dental visit starts with a conversation.",
  "Good care starts with listening.",
  "A smile is personal. Your care should be, too.",
];

export function HeroQuotes() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % quotes.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <div className="hero-quote-rotator">
      <div className="hero-quote-stack">
        {quotes.map((quote, index) => (
          <blockquote
            key={quote}
            className="hero-quote"
            aria-hidden={active !== index}
          >
            {quote}
          </blockquote>
        ))}
      </div>
      {reducedMotion ? (
        <button
          type="button"
          className="text-link hero-quote-toggle"
          onClick={() => setActive((current) => (current + 1) % quotes.length)}
        >
          Next quote
        </button>
      ) : (
        <button
          type="button"
          className="text-link hero-quote-toggle"
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <Play size={14} aria-hidden="true" />
          ) : (
            <Pause size={14} aria-hidden="true" />
          )}
          {paused ? "Play quotes" : "Pause quotes"}
        </button>
      )}
    </div>
  );
}
