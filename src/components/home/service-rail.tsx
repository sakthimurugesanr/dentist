"use client";

import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function MovingRail({
  children,
  label,
  desktopOnly = false,
}: {
  children: ReactNode;
  label: string;
  desktopOnly?: boolean;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={
        desktopOnly ? "moving-rail moving-rail-desktop" : "moving-rail"
      }
      data-paused={paused}
    >
      <button
        className="moving-rail-toggle text-link"
        type="button"
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <Play size={16} aria-hidden="true" />
        ) : (
          <Pause size={16} aria-hidden="true" />
        )}
        {paused ? "Play" : "Pause"} {label}
      </button>
      {children}
    </div>
  );
}
