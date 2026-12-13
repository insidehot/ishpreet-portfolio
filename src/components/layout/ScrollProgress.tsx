"use client";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function ScrollProgress() {
  const ref = useScrollAnimation<HTMLDivElement>(({ gsap, scope }) => {
    gsap.set(scope, { scaleX: 0, transformOrigin: "left center" });
    gsap.to(scope, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  });
  return <div ref={ref} aria-hidden className="fixed left-0 top-0 z-[80] h-1 w-full bg-brand" />;
}
