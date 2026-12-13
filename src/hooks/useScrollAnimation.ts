"use client";
import { useEffect, useRef, type RefObject } from "react";
import { gsap, registerGsap } from "@/lib/animations";

type Setup = (api: { gsap: typeof gsap; scope: HTMLElement }) => void;

/**
 * Runs a GSAP setup inside gsap.matchMedia scoped to the ref'd element.
 * - skipped entirely when prefers-reduced-motion is set (content stays visible)
 * - everything (tweens + ScrollTriggers) is reverted on cleanup => no duplicates
 */
export function useScrollAnimation<T extends HTMLElement>(setup: Setup, deps: unknown[] = []): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setup({ gsap, scope: el });
    }, el);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}
