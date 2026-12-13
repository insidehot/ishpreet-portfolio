"use client";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

/** Interactive cursor: desktop (fine pointer) only, grows over links/buttons. */
export default function CursorEffect() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches || !dot.current) return;
    const el = dot.current;
    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
      const move = (e: MouseEvent) => { x(e.clientX); y(e.clientY); gsap.to(el, { opacity: 1, duration: 0.2 }); };
      const over = (e: MouseEvent) => {
        const hit = (e.target as HTMLElement).closest("a,button,[data-cursor]");
        gsap.to(el, { scale: hit ? 3.2 : 1, duration: 0.3 });
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseover", over);
      return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
    });
    return () => ctx.revert();
  }, []);
  return <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-4 w-4 rounded-full bg-brand mix-blend-multiply [@media(pointer:fine)]:block" />;
}
