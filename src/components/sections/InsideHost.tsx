
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  MoveUpRight,
  Sparkles,
  CircleDot,
} from "lucide-react";

import TornPaper from "@/components/ui/TornPaper";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { site } from "@/data/site";

const capabilities = [
  "Brand Identity",
  "Creative Direction",
  "Digital Marketing",
  "Website Design",
  "Visual Storytelling",
  "Content Creation",
];

export default function InsideHost() {
  return (
    <section
      id="insidehost"
      className="grid-paper relative overflow-hidden bg-[#F2F1EB] px-5 pb-24 pt-24 text-[#101010] sm:px-8 lg:pb-32 lg:pt-32"
    >
      <TornPaper fill="#F2F1EB" seed={8} flip />

      {/* Decorative background elements */}
      <div
        className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full border border-black/[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-60 h-[350px] w-[350px] rounded-full border border-dashed border-[#F0443E]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1500px]">

        {/* Section intro */}
        <ScrollReveal>
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-5">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F0443E]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-black/55">
                Beyond personal creativity
              </span>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/40">
              02 / The agency chapter
            </span>
          </div>
        </ScrollReveal>

        {/* Main headline */}
        <ScrollReveal>
          <div className="relative mb-14">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F0443E]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-black/55">
                Co-founder · InsideHost
              </span>
            </div>

            <h2 className="max-w-[1100px] font-display text-[clamp(3.2rem,9.5vw,9rem)] uppercase leading-[0.82] tracking-[-0.055em]">
              BUILDING
              <br />
              <span className="relative inline-block text-[#F0443E]">
                IDEAS.
                <span className="absolute -bottom-2 left-0 h-[5px] w-full -rotate-2 bg-[#F0443E]/80 sm:-bottom-3" />
              </span>
              <span className="ml-3 inline-block">TOGETHER.</span>
            </h2>

            <Sparkles
              className="absolute right-[5%] top-5 hidden text-[#F0443E] sm:block"
              size={42}
              strokeWidth={1.4}
            />
          </div>
        </ScrollReveal>

        {/* Main content */}
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left: Co-founder story */}
          <ScrollReveal>
            <div className="relative">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20">
                  <CircleDot size={17} className="text-[#F0443E]" />
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
                    My entrepreneurial journey
                  </p>
                  <p className="text-sm font-bold">From creative ideas to a company.</p>
                </div>
              </div>

              <Image
                src="/images/insidehost/logo.svg"
                alt="InsideHost logo"
                width={600}
                height={240}
                unoptimized
                className="mb-8 h-auto w-52 object-contain object-left sm:w-64"
              />

              <p className="max-w-xl text-[clamp(1.3rem,2.3vw,2rem)] font-medium leading-[1.4] tracking-[-0.035em]">
                I didn't just want to create designs. I wanted to build
                something that helps brands{" "}
                <span className="text-[#F0443E]">
                  stand out, connect and grow.
                </span>
              </p>

              <p className="mt-6 max-w-lg text-sm leading-7 text-black/55 sm:text-base">
                As Co-founder of InsideHost, I help shape the creative vision
                of the company — bringing together design, storytelling,
                technology and marketing to create meaningful digital
                experiences for brands.
              </p>

              {/* Capabilities */}
              <div className="mt-9">
                <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.22em] text-black/45">
                  What we bring to the table
                </p>

                <div className="flex flex-wrap gap-2">
                  {capabilities.map((item) => (
                    <span
                      key={item}
                      className="border border-black/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.08em] transition duration-300 hover:border-[#F0443E] hover:bg-[#F0443E] hover:text-white sm:text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <a
                href={site.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-4 bg-[#101010] px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition duration-300 hover:bg-[#F0443E]"
              >
                Explore InsideHost
                <MoveUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>
          </ScrollReveal>

          {/* Right: Website showcase */}
          <ScrollReveal>
            <div className="relative mx-auto w-full max-w-[760px]">

              {/* Decorative label */}
              <div className="absolute -left-3 top-8 z-20 -rotate-6 bg-[#F0443E] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-lg sm:-left-7">
                Built with purpose.
              </div>

              {/* Back frame */}
              <div className="absolute -inset-3 rotate-3 border border-[#F0443E]/60 sm:-inset-5" />

              {/* Website preview */}
              <a
                href={site.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the InsideHost website"
                className="group relative block rotate-[-2deg] border-[8px] border-white bg-white shadow-[14px_14px_0_#F0443E] transition duration-500 hover:rotate-0 hover:shadow-[18px_18px_0_#F0443E] sm:border-[12px]"
              >
                <div className="flex h-9 items-center justify-between border-b border-black/10 px-3 sm:h-11 sm:px-5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#F0443E]" />
                    <span className="h-2 w-2 rounded-full bg-black/20" />
                    <span className="h-2 w-2 rounded-full bg-black/20" />
                  </div>

                  <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-black/40 sm:text-[9px]">
                    www.insidehost.in
                  </span>

                  <ArrowUpRight
                    size={15}
                    className="text-black/50 transition group-hover:text-[#F0443E]"
                  />
                </div>

                <Image
                  src="/images/insidehost/preview.svg"
                  alt="InsideHost website preview"
                  width={1200}
                  height={750}
                  unoptimized
                  className="h-auto w-full"
                />

                <div className="absolute inset-0 bg-[#F0443E]/0 transition duration-500 group-hover:bg-[#F0443E]/[0.04]" />
              </a>

              {/* Floating creative card */}
              <div className="absolute -bottom-12 -right-2 z-20 max-w-[210px] rotate-3 border-2 border-black bg-[#F2F1EB] p-4 shadow-[6px_6px_0_#101010] sm:-right-8 sm:max-w-[230px] sm:p-5">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-black/40">
                  Our philosophy
                </span>
                <p className="mt-2 font-display text-2xl uppercase leading-[0.95] sm:text-3xl">
                  Think.
                  <br />
                  Create.
                  <br />
                  Make impact.
                </p>
                <div className="mt-3 flex justify-end">
                  <Sparkles size={19} className="text-[#F0443E]" />
                </div>
              </div>

              {/* Side index */}
              <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[9px] uppercase tracking-[0.3em] text-black/35 lg:block">
                Creative minds · Digital experiences
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom information strip */}
        <ScrollReveal>
          <div className="mt-28 grid border-y border-black/15 py-7 sm:grid-cols-3">
            <div className="border-b border-black/10 pb-5 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                The company
              </span>
              <p className="mt-2 font-display text-3xl uppercase sm:text-4xl">
                InsideHost<span className="text-[#F0443E]">.</span>
              </p>
            </div>

            <div className="border-b border-black/10 py-5 sm:border-b-0 sm:border-r sm:px-8 sm:py-0">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                My role
              </span>
              <p className="mt-2 text-lg font-semibold">Co-founder</p>
              <p className="mt-1 text-xs text-black/45">
                Creative vision & brand experience
              </p>
            </div>

            <div className="pt-5 sm:pl-8 sm:pt-0">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                Take a closer look
              </span>
              <a
                href={site.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex items-center justify-between text-lg font-semibold transition hover:text-[#F0443E]"
              >
                insidehost.in
                <ArrowDownRight
                  size={22}
                  className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
                />
              </a>
            </div>
          </div>
        </ScrollReveal>


      </div>
    </section>
  );
}
