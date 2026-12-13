"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ToolIcon from "@/components/ui/ToolIcon";
import TornPaper from "@/components/ui/TornPaper";
import { tools } from "@/data/tools";
import type { Tool } from "@/types/tool";

function ToolCard({ tool, index, groupLabel }: { tool: Tool; index: number; groupLabel: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${tool.name} website`}
      initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.055, 0.35), ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -9, rotate: index % 2 ? 2 : -2, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex min-h-[178px] flex-col justify-between overflow-hidden rounded-[3px] border border-paper/12 bg-[#171717] p-4 outline-none transition-colors duration-300 hover:border-brand/70 hover:bg-[#202020] focus-visible:ring-2 focus-visible:ring-brand sm:min-h-[194px] sm:p-5"
    >
      <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full border border-paper/10 transition-transform duration-700 group-hover:scale-[1.8] group-hover:border-brand/30" />
      <span className="relative flex items-start justify-between">
        <span className="font-mono text-[9px] tracking-[0.22em] text-paper/35">
          {String(index + 1).padStart(2, "0")} / {groupLabel}
        </span>
        <ArrowUpRight size={16} className="text-paper/35 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand" />
      </span>

      <span className="relative mx-auto flex h-[76px] w-[76px] items-center justify-center rounded-2xl border border-paper/10 bg-[#f2f1eb] p-3 shadow-[0_10px_30px_rgba(0,0,0,.25)] transition-all duration-500 group-hover:rotate-[-5deg] group-hover:scale-110 group-hover:shadow-[0_12px_35px_rgba(240,68,62,.18)] sm:h-[88px] sm:w-[88px]">
        <ToolIcon tool={tool} />
      </span>

      <span className="relative flex items-end justify-between gap-2">
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold tracking-tight text-paper">{tool.name}</span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.2em] text-paper/35">{groupLabel}</span>
        </span>
        <span className="mb-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_12px_rgba(240,68,62,.8)] transition-transform group-hover:scale-[1.8]" />
      </span>
    </motion.a>
  );
}

function ToolGroup({ title, subtitle, items, label }: { title: string; subtitle: string; items: Tool[]; label: string }) {
  return (
    <div className="min-w-0">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-paper/15 pb-4">
        <div>
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.28em] text-brand">{subtitle}</p>
          <h3 className="font-display text-3xl uppercase leading-none text-paper sm:text-4xl">{title}</h3>
        </div>
        <span className="font-mono text-xs tabular-nums text-paper/35">{String(items.length).padStart(2, "0")} TOOLS</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {items.map((tool, index) => <ToolCard key={tool.id} tool={tool} index={index} groupLabel={label} />)}
      </div>
    </div>
  );
}

export default function Toolkit() {
  const software = tools.filter((tool) => tool.group === "software");
  const ai = tools.filter((tool) => tool.group === "ai");

  return (
    <section id="toolkit" className="grid-dark relative isolate overflow-hidden px-5 pb-28 pt-24 text-paper sm:px-8">
      <TornPaper fill="#101010" seed={9} />
      <div className="pointer-events-none absolute -left-40 top-36 h-[420px] w-[420px] rounded-full border border-brand/15" />
      <div className="pointer-events-none absolute -left-24 top-52 h-[260px] w-[260px] rounded-full border border-paper/10" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-7 border-b border-paper/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-brand">
              <Sparkles size={13} /> The creative setup / 2026
            </p>
            <SectionHeading title={"THE TOOLS\nBEHIND THE IDEAS."} note="A considered mix of design software and AI tools — chosen to make better work." tone="paper" />
          </div>
          <p className="max-w-xs pb-1 text-sm leading-7 text-paper/50">
            Tools are only part of the process. The real value is knowing when and how to use them.
          </p>
        </div>

        <div className="mt-12 space-y-14">
          <ToolGroup title="Design software" subtitle="01 / Craft & production" items={software} label="SOFTWARE" />
          <ToolGroup title="AI creative tools" subtitle="02 / Exploration & acceleration" items={ai} label="AI TOOLS" />
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-paper/15 pt-6 sm:flex-row sm:items-center">
          <p className="font-display text-2xl uppercase tracking-tight text-paper sm:text-3xl">Good tools. Better ideas.</p>
          <a href="#contact" className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-brand transition-colors hover:text-paper">
            Have a project in mind?
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand/50 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-brand">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
