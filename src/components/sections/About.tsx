import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TornPaper from "@/components/ui/TornPaper";
import { site } from "@/data/site";

// Editable story copy. Replace with your real milestones.
const journey = [
  ["Learn the craft", "Layout, type and colour fundamentals, one brief at a time."],
  ["Find a voice", "Bold type, tight grids and a sense of play."],
  ["Build beyond the canvas", "Co-founding InsideHost to ship ideas end to end."],
];

const principles = [
  ["01", "Clarity first", "Make the message impossible to miss."],
  ["02", "Details matter", "Refine the small things until the whole feels right."],
  ["03", "Stay curious", "Experiment, learn and keep pushing the visual language."],
];

export default function About() {
  return (
    <section id="about" className="grid-dark relative px-5 pb-24 pt-20 text-paper">
      <TornPaper fill="#101010" seed={7} />
      <div className="mx-auto grid max-w-[1500px] items-start gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <SectionHeading title={"CREATIVITY IS\nHOW I\nCOMMUNICATE."} className="[&_h2]:text-[clamp(2.65rem,7.4vw,8rem)] [&_h2]:leading-[0.9] [&_h2]:tracking-[-0.025em]" />
          <ScrollReveal className="mt-10 max-w-xl text-lg leading-relaxed text-grey">
            <p>Six years in, my approach is still the same: understand the idea, find the simplest strong image for it, then push the details until it feels inevitable.</p>
          </ScrollReveal>
          <ol className="mt-10 max-w-2xl space-y-0 border-l-2 border-brand">
            {journey.map(([t, d]) => (
              <li key={t}>
                <ScrollReveal className="relative pb-8 pl-6">
                  <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-ink bg-brand" aria-hidden />
                  <h3 className="font-display text-3xl uppercase">{t}</h3><p className="text-grey">{d}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative flex min-w-0 flex-col justify-center pt-2 lg:col-span-5">
          <div className="relative overflow-hidden border border-white/15 bg-white/[0.035] p-7 sm:p-9">
            <span className="absolute -right-8 -top-10 font-display text-[13rem] leading-none text-brand/[0.08]">{site.years}</span>
            <span className="relative block font-mono text-[10px] uppercase tracking-[0.25em] text-grey">Experience / 2020—2026</span>
            <div className="relative mt-5 flex items-end gap-3">
              <span className="font-display text-[8rem] leading-[0.8] text-brand">{String(site.years).padStart(2, "0")}</span>
              <span className="pb-1 font-display text-3xl uppercase leading-none">Years<br />of making</span>
            </div>
            <div className="relative mt-8 h-px bg-white/15" />
            <p className="relative mt-5 max-w-xs text-sm leading-6 text-grey">Curiosity, craft and a little bit of experimentation behind every visual decision.</p>
          </div>
          <div className="mt-5 space-y-3">
            {principles.map(([n, title, detail]) => (
              <div key={n} className="group flex gap-4 border-b border-white/10 py-3 transition-colors hover:border-brand/60">
                <span className="font-mono text-xs text-brand">{n}</span>
                <div><h3 className="font-bold transition-colors group-hover:text-brand">{title}</h3><p className="mt-1 text-xs leading-5 text-grey">{detail}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
