"use client";

import Image, { type ImageProps } from "next/image";

export function ClinicImage({ alt, onLoad, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      onLoad={(event) => {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          event.currentTarget.animate(
            [
              { opacity: 0.45, filter: "blur(6px)" },
              { opacity: 1, filter: "blur(0)" },
            ],
            { duration: 520, easing: "ease-out" },
          );
        }
        onLoad?.(event);
      }}
    />
  );
}
