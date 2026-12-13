"use client";
import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import TornPaper from "@/components/ui/TornPaper";
import { byCategory, thumbnailFilters } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function ThumbnailGallery() {
  const [filter, setFilter] = useState<(typeof thumbnailFilters)[number]>("all");
  const all = useMemo(() => byCategory("thumbnail"), []);
  const shown = filter === "all" ? all : all.filter((p) => p.subcategory === filter);
  return (
    <section id="thumbnails" className="grid-paper relative px-5 pb-24 pt-20">
      <TornPaper fill="#F2F1EB" seed={5} />
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading title={"DESIGNS THAT\nSTOP THE SCROLL."} note="16:9, built for the click" />
        <div role="group" aria-label="Filter thumbnails by category" className="mt-10 flex flex-wrap gap-2">
          {thumbnailFilters.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={cn("border-2 border-ink px-4 py-2 text-sm font-bold capitalize transition", filter === f ? "bg-brand text-paper border-brand" : "bg-paper hover:bg-ink hover:text-paper")}>{f}</button>
          ))}
        </div>
        <Gallery projects={shown} layoutClass="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6" sizes="(max-width:640px) 100vw, 33vw" />
      </div>
    </section>
  );
}
