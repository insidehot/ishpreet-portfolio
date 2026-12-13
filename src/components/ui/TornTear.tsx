"use client";
import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

/** Torn edge "rips" in: it scales up from the section edge as it scrolls into view. */
export function ScrollRevealTear({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useScrollAnimation<HTMLDivElement>(({ gsap, scope }) => {
    gsap.from(scope, { scaleY: 0.2, transformOrigin: "bottom", ease: "none",
      scrollTrigger: { trigger: scope, start: "top 100%", end: "top 70%", scrub: true } });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
