import { cn } from "@/lib/utils";
import Burst from "./Burst";

interface Props { items: string[]; className?: string; seconds?: number; reverse?: boolean }

/** Infinite CSS marquee (server component; honours reduced-motion via globals.css). */
export default function Marquee({ items, className, seconds = 30, reverse = false }: Props) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-8 pr-8">
          <span>{t}</span><Burst className="h-[0.6em] w-[0.6em] animate-spin-slow" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("overflow-hidden whitespace-nowrap font-display uppercase", className)}>
      <div className="marquee-track flex w-max" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {row(false)}{row(true)}
      </div>
    </div>
  );
}
