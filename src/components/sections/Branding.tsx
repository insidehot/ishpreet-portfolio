import { byCategory } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import TornPaper from "@/components/ui/TornPaper";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default function Branding() {
  return (
    <section
      id="logos"
      className="grid-dark relative overflow-hidden px-5 pb-28 pt-24 text-paper"
    >
      <TornPaper fill="#101010" seed={2} />

      <div className="pointer-events-none absolute -right-32 top-28 h-[420px] w-[420px] rounded-full border border-paper/10" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[320px] w-[320px] rounded-full border border-brand/20" />

      <div className="relative mx-auto max-w-[1500px]">

        <div className="flex flex-col justify-between gap-8 border-b border-paper/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-brand">
              <span className="h-2 w-2 rounded-full bg-brand" />
              Selected identity projects / 2026
            </p>

            <SectionHeading
              title={"LOGOS\n& VISUAL IDENTITIES."}
              note="Distinctive marks. Different worlds. One purpose — to be remembered."
            />
          </div>

          <ScrollReveal className="max-w-xs pb-2">
            <p className="text-sm leading-7 text-paper/55">
              Every identity starts with an idea. These selected concepts
              explore how geometry, typography and colour can give a brand
              its own personality.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
            The identity collection
          </span>

          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand">
            06 / Selected logos
          </span>
        </div>

        <Gallery
          projects={byCategory("logo")}
          layoutClass="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3"
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          scatter
          dark
        />

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-paper/15 pt-7 sm:flex-row sm:items-center">
          <p className="font-display text-2xl uppercase tracking-tight">
            A brand is more than a logo.
          </p>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-brand transition hover:text-paper"
          >
            Have a brand in mind?
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/50 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-paper">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
