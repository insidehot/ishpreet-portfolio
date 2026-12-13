import Image from "next/image";
import { cn } from "@/lib/utils";

interface Props { src: string; alt: string; caption?: string; rotate?: number; className?: string; delay?: number }

export default function Polaroid({ src, alt, caption, rotate = -4, className, delay = 0 }: Props) {
  return (
    <figure className={cn("animate-float w-56 bg-white p-3 pb-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,.45)] sm:w-64", className)}
      style={{ rotate: `${rotate}deg`, animationDelay: `${delay}s` }}>
      <div className="relative aspect-square overflow-hidden bg-grey">
        <Image src={src} alt={alt} fill sizes="260px" unoptimized={src.endsWith(".svg")} className="object-cover" />
      </div>
      {caption && <figcaption className="mt-3 text-center font-hand text-2xl leading-none text-ink">{caption}</figcaption>}
    </figure>
  );
}
