"use client";
import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Props { children: ReactNode; className?: string; amount?: number }

/** Scrubbed vertical parallax for portraits and decorative images. */
export default function ParallaxImage({ children, className, amount = 60 }: Props) {
  const ref = useScrollAnimation<HTMLDivElement>(({ gsap, scope }) => {
    gsap.fromTo(scope, { y: -amount / 2 }, {
      y: amount, ease: "none",
      scrollTrigger: { trigger: scope.parentElement ?? scope, start: "top bottom", end: "bottom top", scrub: 0.6 },
    });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
