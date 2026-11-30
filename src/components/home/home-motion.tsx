"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Quote } from "lucide-react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const reducedMotionSnapshot = () =>
  window.matchMedia(reducedMotionQuery).matches;
const serverMotionSnapshot = () => false;

function subscribeToMotionPreference(notify: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    reducedMotionSnapshot,
    serverMotionSnapshot,
  );
}

export function SecondaryBanner() {
  const reducedMotion = useReducedMotion();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setRequested(true), 1500);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  if (!requested || reducedMotion) return null;

  return (
    <Image
      className="clinic-hero-background clinic-hero-slide"
      data-ready={ready}
      src="/clinic/banner/dental-examination.webp"
      alt=""
      fill
      sizes="100vw"
      onLoad={() => setReady(true)}
    />
  );
}

export function ReviewMotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="motion-toggle review-motion-toggle"
      aria-pressed={paused}
      onClick={() => setPaused((value) => !value)}
    >
      {paused ? "Play reviews" : "Pause reviews"}
    </button>
  );
}

const quotes = [
  "Good dental care starts with listening.",
  "Small daily habits help protect your smile.",
  "A clear plan makes the next step easier.",
];

export function HeroQuotes() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    if (paused || interacting || reduceMotion) return;
    const interval = window.setInterval(
      () => setCurrent((index) => (index + 1) % quotes.length),
      6500,
    );
    return () => window.clearInterval(interval);
  }, [paused, interacting, reduceMotion]);

  return (
    <div
      className="hero-quotes"
      data-hero-paused={paused}
      aria-label="Dental quotes"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
    >
      <Quote className="hero-quote-icon" size={22} aria-hidden="true" />
      <div className="hero-quote-stack">
        {quotes.map((quote, index) => (
          <blockquote key={quote} aria-hidden={current !== index}>
            {quote}
          </blockquote>
        ))}
      </div>
      <div className="hero-quote-controls" aria-label="Choose a quote">
        {quotes.map((quote, index) => (
          <button
            type="button"
            key={quote}
            aria-label={`Show quote ${index + 1}`}
            aria-pressed={current === index}
            onClick={() => {
              setCurrent(index);
              setPaused(true);
            }}
          />
        ))}
        {(!reduceMotion || paused) && (
          <button
            type="button"
            className="motion-toggle"
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play motion" : "Pause motion"}
          </button>
        )}
      </div>
    </div>
  );
}

export function HomeSectionMotion() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (reducedMotion.matches) continue;
          entry.target.animate(
            [
              { opacity: 0.55, translate: "0 16px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 500, easing: "ease-out" },
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document
      .querySelectorAll("[data-home-reveal]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
