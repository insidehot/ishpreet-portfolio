
import { ArrowUpRight, Shapes, Leaf, Coffee, Building2, Cpu, PenTool } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import TornPaper from "@/components/ui/TornPaper";
import ScrollReveal from "@/components/animations/ScrollReveal";

const identities = [
  {
    number: "01",
    name: "Nexora",
    category: "Digital Studio",
    description: "A distinctive monogram for a modern creative studio.",
    Icon: PenTool,
    color: "#D7D7D2",
  },
  {
    number: "02",
    name: "Kappa",
    category: "Creative Labs",
    description: "A bold visual identity built around geometric forms.",
    Icon: Shapes,
    color: "#D95449",
  },
  {
    number: "03",
    name: "Retro Bean & Brew",
    category: "Coffee Shop",
    description: "A memorable identity with a warm, retro-inspired character.",
    Icon: Coffee,
    color: "#B68A5A",
  },
  {
    number: "04",
    name: "Archstone",
    category: "Construction",
    description: "A confident identity for the construction industry.",
    Icon: Building2,
    color: "#A9A9A5",
  },
  {
    number: "05",
    name: "Ecoterra",
    category: "Environment Solutions",
    description: "A nature-inspired identity with a distinct visual language.",
    Icon: Leaf,
    color: "#91A77C",
  },
  {
    number: "06",
    name: "Technova",
    category: "Technology Solutions",
    description: "A contemporary identity for a technology-focused brand.",
    Icon: Cpu,
    color: "#7775E8",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description: "Discover the brand, its audience, values and personality.",
  },
  {
    number: "02",
    title: "Explore",
    description: "Experiment with symbols, geometry, typography and concepts.",
  },
  {
    number: "03",
    title: "Define",
    description: "Refine the strongest direction into a recognisable identity.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Build a consistent visual mark ready for brand applications.",
  },
];

export default function BrandingCaseStudy() {
  return (
    <section
      id="case-study"
      className="grid-dark relative overflow-hidden border-t border-paper/10 px-5 pb-28 pt-24 text-paper"
    >
      <div className="pointer-events-none absolute -left-48 top-20 h-[500px] w-[500px] rounded-full border border-brand/10" />

      <TornPaper fill="#101010" seed={7} flip />

      <div className="relative mx-auto max-w-[1500px]">

        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-brand">
              Behind the identity / Creative process
            </p>

            <SectionHeading
              title={"FROM IDEA\nTO IDENTITY."}
              tone="paper"
              note="The thinking behind every mark."
              className="[&_h2]:text-[clamp(3rem,8vw,7.5rem)] [&_h2]:leading-[0.88]"
            />
          </div>

          <ScrollReveal className="max-w-sm">
            <p className="text-sm leading-7 text-paper/55">
              A logo should do more than look good. It should communicate
              the right personality, create recognition and give a brand
              a visual foundation to grow.
            </p>

            <a
              href="#logos"
              className="mt-5 inline-flex items-center gap-2 border-b border-brand pb-2 text-xs font-bold uppercase tracking-widest text-brand transition hover:text-paper"
            >
              Explore all six identities
              <ArrowUpRight size={15} />
            </a>
          </ScrollReveal>
        </div>

        {/* Identity collection */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between border-b border-paper/15 pb-4">
            <h3 className="font-display text-2xl uppercase sm:text-3xl">
              Six brands. Six personalities.
            </h3>
            <span className="font-mono text-[10px] tracking-widest text-paper/40">
              01 — 06
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {identities.map(({ number, name, category, description, Icon, color }) => (
              <ScrollReveal key={number}>
                <a
                  href="#logos"
                  className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden border border-paper/15 bg-[#171717] p-6 transition duration-500 hover:-translate-y-1 hover:border-brand/60 hover:bg-[#202020] sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-widest text-brand">
                      / {number}
                    </span>

                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/15 transition duration-500 group-hover:rotate-12 group-hover:scale-110"
                      style={{ color }}
                    >
                      <Icon size={23} strokeWidth={1.5} />
                    </span>
                  </div>

                  <div>
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.25em] text-paper/40">
                      {category}
                    </p>

                    <div className="flex items-end justify-between gap-3">
                      <h4 className="font-display text-3xl uppercase tracking-tight sm:text-4xl">
                        {name}
                      </h4>

                      <ArrowUpRight
                        size={20}
                        className="mb-1 shrink-0 text-brand transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>

                    <p className="mt-3 max-w-xs text-sm leading-6 text-paper/50">
                      {description}
                    </p>
                  </div>

                  <div
                    className="pointer-events-none absolute -bottom-12 -right-10 h-32 w-32 rounded-full opacity-[0.06] blur-2xl transition duration-500 group-hover:opacity-30"
                    style={{ backgroundColor: color }}
                  />
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-brand">
                The approach
              </p>
              <h3 className="font-display text-4xl uppercase sm:text-5xl">
                How I build an identity.
              </h3>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-widest text-paper/40">
              Concept to creation
            </span>
          </div>

          <div className="grid border-l border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div
                key={step.number}
                className="group border-b border-r border-paper/15 p-6 transition duration-300 hover:bg-paper/[0.04] sm:p-7"
              >
                <span className="font-mono text-xs text-brand">
                  {step.number} /
                </span>

                <h4 className="mt-10 font-display text-3xl uppercase transition-colors group-hover:text-brand">
                  {step.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-paper/50">
                  {step.description}
                </p>

                <div className="mt-8 h-[2px] w-8 bg-brand transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-paper/15 pt-8 sm:flex-row sm:items-center">
          <h3 className="max-w-2xl font-display text-4xl uppercase leading-[0.95] sm:text-6xl">
            Make it simple.
            <span className="block text-brand">Make it recognisable.</span>
          </h3>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-4 border border-paper/25 px-6 py-4 text-xs font-bold uppercase tracking-widest transition hover:border-brand hover:bg-brand"
          >
            Start a project
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
