"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    document.body.style.overflow = "hidden";
    const finish = () => { document.body.style.overflow = ""; setDone(true); };
    if (prefersReducedMotion()) { finish(); return; }
    const counter = { v: 0 };
    const num = el.querySelector("[data-count]") as HTMLElement;
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: finish })
        .to(counter, { v: 100, duration: 1.4, ease: "power2.inOut", onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(2, "0"); } })
        .to("[data-bar]", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
        .to("[data-word]", { yPercent: -110, duration: 0.5, ease: "power3.in" })
        .to(el, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "-=0.1");
    }, el);
    return () => { ctx.revert(); document.body.style.overflow = ""; };
  }, []);
  if (done) return null;
  return (
    <div ref={root} role="status" aria-label="Loading" className="grid-dark fixed inset-0 z-[100] flex flex-col justify-between p-6 text-paper">
      <div className="overflow-hidden"><p data-word className="font-display text-[clamp(3rem,12vw,10rem)] leading-none">ISHPREET<span className="text-brand"> SINGH</span></p></div>
      <div>
        <div className="mb-3 flex items-end justify-between font-hand text-3xl"><span>turning ideas into visual experiences…</span><span data-count className="font-display text-6xl text-brand">00</span></div>
        <div className="h-2 w-full bg-paper/20"><div data-bar className="h-full origin-left scale-x-0 bg-brand" /></div>
      </div>
    </div>
  );
}
