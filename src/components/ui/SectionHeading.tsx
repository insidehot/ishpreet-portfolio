import TextReveal from "@/components/animations/TextReveal";
import { cn } from "@/lib/utils";

interface Props { title: string; note?: string; tone?: "red" | "ink" | "paper"; className?: string; as?: "h2" | "h1" }

const tones = { red: "text-brand", ink: "text-ink", paper: "text-paper" };

export default function SectionHeading({ title, note, tone = "red", className, as = "h2" }: Props) {
  return (
    <div className={cn("relative", className)}>
      <TextReveal as={as} text={title} className={cn("font-display uppercase leading-[0.86] text-[clamp(3.2rem,12.5vw,13rem)] tracking-tight", tones[tone])} />
      {note && <p className="font-hand mt-3 max-w-md -rotate-2 text-3xl text-grey">{note}</p>}
    </div>
  );
}
