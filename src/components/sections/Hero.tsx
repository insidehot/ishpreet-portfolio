
"use client";

import TextReveal from "@/components/animations/TextReveal";
import Marquee from "@/components/ui/Marquee";
import Burst from "@/components/ui/Burst";
import { site } from "@/data/site";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Plus,
  Asterisk,
  MoveDown,
  CircleArrowDown,
} from "lucide-react";

const designWords = [
  "IDEAS",
  "FORM",
  "TYPE",
  "COLOUR",
  "STORIES",
  "IDENTITY",
];

function CreativeSpecimen() {
  return (
    <div className="hero-specimen relative mx-auto w-full max-w-[350px]">
      {/* Layered paper frames */}
      <div className="absolute -inset-4 rotate-[-5deg] border border-ink/20" />
      <div className="absolute -inset-3 rotate-[3deg] border border-brand/50" />
      <div className="absolute -inset-1 translate-x-2 translate-y-2 bg-brand/90" />

      {/* Main creative board */}
      <div className="specimen-card relative z-10 border border-ink/15 bg-[#eeeae0] p-4 shadow-[0_22px_55px_rgba(16,16,16,0.16)] sm:p-5">

        {/* Binder clip */}
        <div className="absolute -top-7 left-8 z-30 h-12 w-12 rotate-[-12deg]">
          <div className="absolute left-3 top-0 h-7 w-6 rounded-t-full border-[3px] border-ink/70" />
          <div className="absolute bottom-0 left-0 h-7 w-12 rounded-sm border border-ink/50 bg-[#292929] shadow-md" />
          <div className="absolute bottom-1 left-2 h-1 w-8 bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink/20 pb-3 pt-3">
          <span className="text-[8px] font-bold uppercase tracking-[0.24em] text-ink/60">
            Visual laboratory
          </span>
          <span className="font-mono text-[9px] text-brand">
            IS. / 026
          </span>
        </div>

        {/* Artwork */}
        <div className="specimen-art relative mt-4 flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#d9d6ca]">

          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,16,16,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,16,.15) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          {/* Background geometry */}
          <div className="absolute h-[86%] w-[86%] rounded-full border border-ink/30" />
          <div className="absolute h-[65%] w-[65%] rounded-full border border-dashed border-brand/60" />

          <div className="absolute -left-10 top-[25%] h-32 w-32 rounded-full bg-brand" />
          <div className="absolute -right-10 bottom-[12%] h-28 w-28 rounded-full bg-ink" />

          {/* Main red graphic */}
          <div className="specimen-shape relative z-10 flex h-36 w-36 rotate-[-12deg] items-center justify-center bg-brand shadow-[12px_12px_0_#101010] sm:h-40 sm:w-40">
            <span className="font-display text-8xl leading-none text-paper">
              IS.
            </span>
          </div>

          {/* Decorative details */}
          <div className="absolute left-6 top-7 h-3 w-3 rounded-full bg-brand" />
          <div className="absolute bottom-8 right-7 h-8 w-8 rotate-45 border-2 border-ink" />
          <Plus className="absolute right-6 top-7 text-brand" size={20} />
          <Asterisk className="absolute bottom-6 left-6 text-ink" size={27} />

          <span className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 font-mono text-[8px] tracking-[0.3em] text-ink/50">
            EXPERIMENT / 001
          </span>

          <div className="absolute right-3 top-3 border border-ink/20 bg-paper/80 px-2 py-1 font-mono text-[8px] text-brand">
            DESIGN / 01
          </div>
        </div>

        {/* Editorial typography */}
        <div className="mt-4">
          <p className="font-display text-[clamp(2rem,3vw,2.8rem)] uppercase leading-[0.82] tracking-[-0.04em] text-ink">
            THINK.
            <br />
            MAKE.
            <br />
            REPEAT.
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-ink/20 pt-3">
            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-ink/50">
              Independent by design
            </span>
            <Sparkles size={18} className="text-brand" />
          </div>
        </div>

        {/* Floating creative number */}
        <div className="absolute -right-7 top-[22%] z-20 rotate-6 border-2 border-ink bg-paper px-3 py-2 shadow-[5px_5px_0_#F0443E]">
          <span className="block font-display text-3xl leading-none text-brand">
            01
          </span>
          <span className="text-[7px] font-bold uppercase tracking-[0.14em] text-ink">
            Creative mind
          </span>
        </div>
      </div>

      {/* Red handwritten strip */}
      <div className="absolute -bottom-5 -left-5 z-20 -rotate-6 bg-brand px-5 py-2 font-hand text-lg text-paper shadow-lg">
        Make it matter.
      </div>

      {/* Small decorative arrow */}
      <div className="absolute -left-9 top-[12%] z-20 rotate-[-35deg] text-ink">
        <MoveDown size={28} strokeWidth={1.3} />
      </div>
    </div>
  );
}

function WordTicker() {
  return (
    <div className="mt-8 hidden overflow-hidden border-y border-ink/15 py-3 sm:block">
      <div className="hero-word-ticker flex w-max items-center gap-6">
        {[...designWords, ...designWords].map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="flex items-center gap-6 font-display text-sm uppercase tracking-[0.18em] text-ink/55"
          >
            {word}
            <span className="text-brand">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section
        id="top"
        className="hero-editorial grid-paper relative min-h-[100svh] overflow-hidden pb-10 pt-24"
      >
        {/* Background details */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="hero-orbit absolute left-[47%] top-[44%] h-[min(78vw,900px)] w-[min(78vw,900px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/10" />

          <div className="absolute left-[47%] top-[44%] h-[min(58vw,650px)] w-[min(58vw,650px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/20" />

          <div className="hero-glow absolute left-[47%] top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[100px] sm:h-[28rem] sm:w-[28rem]" />

          <div className="absolute right-[5%] top-[22%] h-3 w-3 rounded-full bg-brand" />
          <div className="absolute bottom-[22%] left-[46%] h-2.5 w-2.5 rounded-full bg-brand" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100svh-8rem)] max-w-[1600px] flex-col justify-between px-5 sm:px-8 lg:px-10">

          {/* Main three-column composition */}
          <div className="relative grid flex-1 items-center gap-12 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(220px,0.72fr)_minmax(270px,0.88fr)] lg:gap-8 lg:py-14 xl:gap-12">

            {/* LEFT: Typography */}
            <div className="relative z-10 min-w-0">
              <div className="mb-8 flex flex-wrap items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-ink/55 sm:text-[10px] sm:tracking-[0.24em]">
                <span className="h-2 w-2 rounded-full bg-brand" />
                Independent creative portfolio
              </div>

              <div className="relative min-w-0 border-l-[3px] border-brand/70 pl-4 sm:pl-6">
                <TextReveal
                  as="h1"
                  text="GRAPHIC"
                  immediate
                  delay={2.2}
                  className="hero-title block w-full max-w-full whitespace-nowrap font-display text-[clamp(3.7rem,7.1vw,7.8rem)] leading-[0.84] tracking-[-0.065em] text-ink"
                />

                <TextReveal
                  as="div"
                  text="DESIGNER"
                  immediate
                  delay={2.5}
                  className="hero-title block w-full max-w-full whitespace-nowrap font-display text-[clamp(3.45rem,6.65vw,7.3rem)] leading-[0.84] tracking-[-0.065em] text-ink"
                />

                {/* Hand-drawn underline */}
                <div className="hero-underline mt-3 h-[5px] w-[82%] -rotate-2 rounded-full bg-brand" />
              </div>

              <p className="mt-8 max-w-[470px] text-sm leading-7 text-ink/65 sm:text-base sm:leading-8">
                I turn ideas into visual experiences through bold design,
                thoughtful storytelling and creative experimentation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#logos"
                  className="group inline-flex items-center gap-3 bg-ink px-5 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-paper shadow-[5px_5px_0_#F0443E] transition duration-300 hover:-translate-y-1 hover:bg-brand hover:shadow-[5px_5px_0_#101010]"
                >
                  Explore selected work
                  <ArrowDown
                    size={15}
                    className="transition-transform group-hover:translate-y-1"
                  />
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border-b border-ink/40 pb-2 text-[10px] font-bold uppercase tracking-[0.13em] text-ink transition hover:border-brand hover:text-brand"
                >
                  Let&apos;s talk
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <span className="h-px w-10 bg-brand" />
                <span className="font-hand text-xl text-brand">
                  Ideas made visible.
                </span>
              </div>
            </div>

            {/* CENTRE: Graphic specimen */}
            <div className="relative z-10 flex items-center justify-center py-8 lg:py-0">
              <CreativeSpecimen />
            </div>

            {/* RIGHT: Portrait */}
            <div className="hero-portrait-wrap relative mx-auto mt-4 w-full max-w-[390px] lg:mt-0">
              <div className="absolute -inset-4 rotate-[-3deg] border border-ink/25" />
              <div className="absolute -inset-3 rotate-[3deg] border border-brand/65" />
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-brand" />

              <div className="hero-portrait relative aspect-[4/5] overflow-hidden border-[9px] border-paper bg-[#dedbd2] shadow-[0_18px_45px_rgba(16,16,16,0.18)]">
                {/* Replace this temporary image with your own photo */}
                <img
                  src="/images/my photo.png"
                  alt="Portrait of Ishpreet Singh"
                  className="h-full w-full object-cover object-center grayscale-[10%] transition duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-ink/14 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-paper">
                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.25em] text-paper/70">
                      The designer
                    </span>
                    <span className="font-display text-2xl uppercase sm:text-3xl">
                      {site.name}
                    </span>
                  </div>
                  <Sparkles className="mb-1 text-brand" size={23} />
                </div>
              </div>

              {/* Experience card */}
              <div className="absolute -right-4 top-8 z-20 rotate-6 border-2 border-ink bg-paper px-4 py-3 shadow-[5px_5px_0_#F0443E] sm:-right-7">
                <span className="block font-display text-4xl leading-none text-brand">
                  {String(site.years).padStart(2, "0")}+
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink">
                  Years creating
                </span>
              </div>

              {/* Handwritten label */}
              <div className="absolute -bottom-6 -left-3 z-20 -rotate-6 bg-brand px-4 py-2 font-hand text-xl text-paper shadow-lg sm:-left-7">
                Ideas made visible.
              </div>
            </div>

            {/* Decorative burst */}
            <Burst className="pointer-events-none absolute right-[2%] top-[2%] z-20 h-12 w-12 animate-spin-slow text-brand sm:h-20 sm:w-20 lg:right-[30%]" />

            {/* Scroll prompt */}
            <a
              href="#logos"
              className="absolute bottom-1 right-0 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.25em] text-ink/45 transition hover:text-brand lg:flex"
            >
              Scroll to explore
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 transition hover:border-brand hover:bg-brand hover:text-paper">
                <CircleArrowDown size={19} strokeWidth={1.2} />
              </span>
            </a>
          </div>

          {/* Bottom identity strip */}
          <div className="relative z-20 mt-12 grid items-end gap-6 border-t border-ink/20 pt-5 text-ink sm:grid-cols-3">

            <div>
              <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.22em] text-ink/45">
                The designer
              </span>
              <p className="font-display text-3xl uppercase leading-none sm:text-4xl">
                {site.name}
              </p>
            </div>

            <div className="sm:text-center">
              <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.22em] text-ink/45">
                What I do
              </span>
              <p className="text-sm font-medium">
                {site.role}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.22em] text-ink/45">
                Building with
              </span>
              <p className="font-medium">
                Co-founder @{" "}
                <a
                  className="link-under text-brand"
                  href={site.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  InsideHost ↗
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Component-local animations */}
        <style jsx>{`
          .hero-specimen {
            animation: specimenEnter 1.2s cubic-bezier(.2,.8,.2,1) both;
            animation-delay: .5s;
          }

          .specimen-card {
            animation: specimenFloat 7s ease-in-out infinite;
          }

          .specimen-shape {
            animation: shapeTurn 12s ease-in-out infinite alternate;
          }

          .hero-underline {
            transform-origin: left;
            animation: underlineDraw 1.3s ease-out both;
            animation-delay: 1.8s;
          }

          @keyframes specimenEnter {
            from {
              opacity: 0;
              transform: translateY(35px) rotate(-4deg);
            }
            to {
              opacity: 1;
              transform: translateY(0) rotate(0);
            }
          }

          @keyframes specimenFloat {
            0%, 100% {
              transform: translateY(0) rotate(0);
            }
            50% {
              transform: translateY(-9px) rotate(1deg);
            }
          }

          @keyframes shapeTurn {
            from {
              transform: rotate(-12deg) scale(.94);
            }
            to {
              transform: rotate(-5deg) scale(1.04);
            }
          }

          @keyframes underlineDraw {
            from {
              transform: scaleX(0);
            }
            to {
              transform: scaleX(1);
            }
          }

          .hero-word-ticker {
            animation: tickerMove 25s linear infinite;
          }

          @keyframes tickerMove {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-specimen,
            .specimen-card,
            .specimen-shape,
            .hero-word-ticker,
            .hero-underline {
              animation: none !important;
            }
          }

          @media (max-width: 1023px) {
            .hero-specimen {
              max-width: 300px;
            }
          }

          @media (max-width: 640px) {
            .hero-specimen {
              max-width: 280px;
            }
          }
        `}</style>
      </section>

      <WordTicker />

      <Marquee
        items={[
          "Turning ideas into visual experiences",
          "Branding",
          "Posters",
          "Social media",
          "Thumbnails",
          "Creative direction",
        ]}
        className="bg-brand py-3 text-4xl text-paper sm:text-6xl"
        seconds={35}
      />
    </>
  );
}
