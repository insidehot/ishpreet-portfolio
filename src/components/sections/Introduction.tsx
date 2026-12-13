import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { site } from "@/data/site";

const focusAreas = ["Visual identity", "Campaign design", "Digital storytelling"];

export default function Introduction() {
  return (
    <section id="intro" className="grid-paper relative overflow-hidden px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-ink/45">
            <span className="h-px w-8 bg-brand" /> A little introduction
          </div>
          <SectionHeading
            as="h2"
            title={"HELLO,\nI'M ISHPREET."}
            tone="ink"
            className="[&_h2]:max-w-full [&_h2]:whitespace-pre-line [&_h2]:text-[clamp(3.2rem,7.2vw,7.4rem)] [&_h2]:leading-[0.98] [&_h2]:tracking-[-0.035em]"
          />
          <ScrollReveal className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-ink/75">
            <p>I&apos;m a graphic designer with {site.years} years of experience, turning ideas into visual experiences: logos, posters, social campaigns and thumbnails that earn a second look.</p>
            <p>I also co-founded <a className="link-under font-bold text-brand" href={site.companyUrl} target="_blank" rel="noopener noreferrer">InsideHost</a>, where design meets building.</p>
          </ScrollReveal>
          <ScrollReveal stagger className="mt-8 flex max-w-2xl flex-wrap gap-2">
            {site.skills.map((s, i) => (
              <span key={s} className="border border-ink/25 bg-paper px-3 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-ink hover:text-paper" style={{ rotate: `${[-1.5, 1, -0.5, 1.5][i % 4]}deg` }}>{s}</span>
            ))}
          </ScrollReveal>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
          <div className="absolute -inset-4 rotate-[3deg] border border-ink/20 sm:-inset-6" />
          <div className="absolute -inset-3 -rotate-[2deg] border border-brand/55" />
          <div className="relative z-10 rotate-[-1.5deg] border-[10px] border-paper bg-ink p-3 shadow-[14px_14px_0_#F0443E] transition-transform duration-700 hover:rotate-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#10131f]">
              <Image
                src="/images/mockups/Cinematic Amber-Blue Creative Workspace.png"
                alt="Ishpreet's creative workspace with a dual-monitor setup"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-white/70">Behind the visuals</span>
                  <span className="mt-1 block font-display text-2xl uppercase sm:text-3xl">The creative space.</span>
                </div>
                <span className="font-mono text-[10px] text-white/75">IS / 01</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3 text-paper">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/60">My workspace</span>
              <span className="font-hand text-xl text-brand">Ideas in progress.</span>
            </div>
          </div>
          <div className="absolute -left-2 top-5 z-20 flex h-20 w-20 -rotate-[12deg] flex-col items-center justify-center rounded-full bg-brand text-paper shadow-lg sm:-left-5 sm:h-24 sm:w-24">
            <span className="font-display text-4xl leading-none sm:text-5xl">{site.years}</span>
            <span className="text-[8px] font-bold uppercase tracking-[0.15em]">Years creating</span>
          </div>
          <div className="absolute -bottom-5 right-1 z-20 rotate-3 border-2 border-ink bg-paper px-4 py-3 shadow-[5px_5px_0_#101010] sm:right-0">
            <span className="block font-hand text-xl text-brand sm:text-2xl">Made with intent.</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1400px] grid-cols-1 border-y border-ink/15 sm:grid-cols-3">
        {focusAreas.map((item, index) => (
          <div key={item} className="flex items-center gap-4 border-b border-ink/15 py-5 last:border-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
            <span className="font-mono text-xs text-brand">0{index + 1}</span>
            <span className="font-display text-xl uppercase sm:text-2xl">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
