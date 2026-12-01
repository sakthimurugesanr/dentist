"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SectionReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            observed.add(entry.target);
            continue;
          }
          if (observed.has(entry.target))
            entry.target.classList.add("section-arrived");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    document
      .querySelectorAll(
        "main section:not([data-enter]), main [data-reveal]:not(:has(section))",
      )
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
