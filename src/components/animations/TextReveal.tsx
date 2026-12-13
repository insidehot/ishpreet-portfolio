"use client";
import type { ElementType } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Props {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** animate on load instead of on scroll (used by the hero) */
  immediate?: boolean;
}

/** Letter-by-letter masked reveal. Letters are rendered by React (SSR-safe); GSAP only animates them. */
export default function TextReveal({ text, as: Tag = "h2", className, delay = 0, immediate = false }: Props) {
  const ref = useScrollAnimation<HTMLElement>(({ gsap, scope }) => {
    gsap.from(scope.querySelectorAll("[data-char]"), {
      yPercent: 115, rotate: 6, duration: 1, ease: "power4.out", stagger: 0.035, delay,
      scrollTrigger: immediate ? undefined : { trigger: scope, start: "top 88%", once: true },
    });
  });
  const lines = text.split("\n");
  return (
    <Tag ref={ref} aria-label={text.replace(/\n/g, " ")} className={className}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden className="block">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {word.split("").map((ch, ci) => (
                <span key={ci} className="inline-block overflow-hidden align-bottom py-[0.04em] -my-[0.04em]">
                  <span data-char className="inline-block will-change-transform">{ch}</span>
                </span>
              ))}
              {wi < line.split(" ").length - 1 && <span className="inline-block w-[0.25em]" />}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
