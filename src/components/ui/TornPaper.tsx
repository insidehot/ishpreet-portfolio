import { ScrollRevealTear } from "./TornTear";

interface Props { fill: string; flip?: boolean; seed?: number; className?: string }

/** Deterministic jagged paper edge. Place at the top of a section; `fill` = that section's colour. */
export default function TornPaper({ fill, flip = false, seed = 1, className = "" }: Props) {
  const N = 70;
  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const n = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1;
    const wave = Math.sin(i / 6 + seed) * 6;
    return `${((i / N) * 1000).toFixed(1)},${(14 + n * 26 + wave).toFixed(1)}`;
  });
  const d = `M0,80 L${pts.join(" L")} L1000,80 Z`;
  return (
    <ScrollRevealTear className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-8 -translate-y-[calc(100%-1px)] sm:h-14 ${className}`}>
      <svg aria-hidden viewBox="0 0 1000 80" preserveAspectRatio="none" className={`block h-full w-full drop-shadow-[0_-4px_6px_rgba(0,0,0,.25)] ${flip ? "-scale-x-100" : ""}`}>
        <path d={d} fill={fill} />
      </svg>
    </ScrollRevealTear>
  );
}
