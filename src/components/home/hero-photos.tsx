"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const slides = [
  {
    name: "smiling-patient",
    alt: "A patient having a dental check-up",
    position: "52% 32%",
  },
  {
    name: "banner-2",
    alt: "A dentist speaking with a patient in a treatment room",
    position: "58% 35%",
  },
  {
    name: "banner-3",
    alt: "A patient smiling during a dental appointment",
    position: "63% 32%",
  },
];

export function HeroPhotos() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const photos = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (reducedMotion.matches) return;
      const loaded = Array.from(
        photos.current?.querySelectorAll("img") ?? [],
        (image) => image.naturalWidth > 0,
      );
      setActive((current) => {
        const next = (current + 1) % slides.length;
        return loaded[next] ? next : current;
      });
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <>
      <div className="clinic-hero-media hero-photos" data-visual ref={photos}>
        {slides.map(({ name, alt, position }, index) => (
          // Pre-sized images bypass on-demand processing and keep the first photo a high priority.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={name}
            className="clinic-hero-background"
            src={`/clinic/banner/${name}-768.webp`}
            srcSet={`/clinic/banner/${name}-768.webp 768w, /clinic/banner/${name}-1280.webp 1280w`}
            sizes="(max-width: 760px) 900px, (max-width: 1420px) 47vw, 665px"
            style={{ "--slide-position": position } as React.CSSProperties}
            alt={alt}
            aria-hidden={index !== active}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}
      </div>
      <button
        className="hero-photo-toggle"
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play hero photos" : "Pause hero photos"}
        title={paused ? "Play hero photos" : "Pause hero photos"}
      >
        {paused ? (
          <Play size={18} aria-hidden="true" />
        ) : (
          <Pause size={18} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
