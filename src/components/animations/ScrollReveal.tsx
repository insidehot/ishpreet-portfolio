"use client";
import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Props { children: ReactNode; className?: string; y?: number; delay?: number; stagger?: boolean }

/** Fades/slides content in when it enters the viewport. `stagger` animates direct children one by one. */
export default function ScrollReveal({ children, className, y = 50, delay = 0, stagger = false }: Props) {
  const ref = useScrollAnimation<HTMLDivElement>(({ gsap, scope }) => {
    gsap.from(stagger ? Array.from(scope.children) : scope, {
      y, opacity: 0, duration: 1, delay, ease: "power3.out", stagger: stagger ? 0.12 : 0,
      scrollTrigger: { trigger: scope, start: "top 88%", once: true },
    });
  });
  return <div ref={ref} className={className}>{children}</div>;
}
