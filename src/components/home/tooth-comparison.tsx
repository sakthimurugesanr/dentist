"use client";

import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import type { CSSProperties } from "react";
import { ClinicImage } from "@/components/clinic-image";

export function ToothComparison() {
  const [position, setPosition] = useState(50);

  return (
    <figure className="tooth-comparison">
      <div
        className="tooth-comparison-frame"
        style={{ "--comparison-position": `${position}%` } as CSSProperties}
      >
        <ClinicImage
          src="/clinic/banner/message-tooth.webp"
          alt="Illustration of a tooth model on a blue background"
          sizes="(max-width: 760px) 90vw, 46vw"
          fill
        />
        <div className="tooth-comparison-before" aria-hidden="true" />
        <span className="tooth-comparison-label before" aria-hidden="true">
          Before
        </span>
        <span className="tooth-comparison-label after" aria-hidden="true">
          After
        </span>
        <span className="tooth-comparison-divider" aria-hidden="true">
          <span>
            <ChevronsLeftRight size={20} />
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          aria-label="Compare example tooth shades before and after"
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
        />
      </div>
      <figcaption>Simulated comparison on a tooth model.</figcaption>
    </figure>
  );
}
