"use client";

import { useState } from "react";
import type { Project } from "@/types/project";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import ProjectImage from "./ProjectImage";
import ImageLightbox from "./ImageLightbox";

interface Props {
  projects: Project[];

  /** Tailwind classes for the gallery container */
  layoutClass: string;

  sizes: string;

  /** Adds editorial scattered positioning */
  scatter?: boolean;

  dark?: boolean;

  className?: string;
}

const tilts = [-1.6, 1.2, 0, -0.8, 1.5, 0.6];

export default function Gallery({
  projects,
  layoutClass,
  sizes,
  scatter,
  dark,
  className,
}: Props) {
  const [open, setOpen] = useState<number | null>(null);

  const ref = useScrollAnimation<HTMLDivElement>(
    ({ gsap, scope }) => {
      scope
        .querySelectorAll<HTMLElement>("[data-item]")
        .forEach((item, i) => {
          gsap.from(item, {
            clipPath: "inset(100% 0% 0% 0%)",
            y: 40,
            duration: 1.1,
            ease: "power4.out",
            delay: (i % 3) * 0.08,

            scrollTrigger: {
              trigger: item,
              start: "top 92%",
              once: true,
            },
          });
        });
    },
    [projects.map((p) => p.id).join("|")]
  );

  /* ---------------------------------------------
     Open project
  --------------------------------------------- */
  const handleOpen = (index: number) => {
    setOpen(index);
  };

  /* ---------------------------------------------
     Close project
  --------------------------------------------- */
  const handleClose = () => {
    setOpen(null);
  };

  /* ---------------------------------------------
     Navigate project
  --------------------------------------------- */
  const handleIndex = (index: number) => {
    if (projects.length === 0) return;

    const safeIndex =
      ((index % projects.length) + projects.length) % projects.length;

    setOpen(safeIndex);
  };

  return (
    <>
      <div
        ref={ref}
        className={cn(layoutClass, className)}
      >
        {projects.map((project, i) => (
          <figure
            key={project.id}
            data-item
            className={cn(
              "group relative mb-4 break-inside-avoid md:mb-6",
              scatter &&
                "lg:[&:nth-child(3n+2)]:mt-14"
            )}
            style={
              scatter
                ? {
                    rotate: `${tilts[i % tilts.length]}deg`,
                  }
                : undefined
            }
          >
            {/* ---------------------------------------------
                PROJECT CARD
            --------------------------------------------- */}
            <button
              type="button"
              onClick={() => handleOpen(i)}
              aria-label={`Open ${project.title} fullscreen`}
              data-cursor
              className={cn(
                "relative block w-full overflow-hidden text-left",
                "transition-all duration-500",
                "focus:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-brand",
                "focus-visible:ring-offset-4",
                dark
                  ? "bg-paper p-2"
                  : "bg-white p-2 shadow-[0_12px_30px_-14px_rgba(0,0,0,.5)]",
                "hover:-translate-y-1"
              )}
            >
              <ProjectImage
                project={project}
                sizes={sizes}
                priority={i < 2}
              />

              {/* Hover overlay */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-2
                  flex items-center justify-center
                  bg-ink/0
                  transition-all duration-500
                  group-hover:bg-ink/20
                "
              >
                <span
                  className="
                    flex h-14 w-14
                    scale-75
                    items-center justify-center
                    rounded-full
                    bg-brand
                    text-paper
                    opacity-0
                    transition-all duration-500
                    group-hover:scale-100
                    group-hover:opacity-100
                  "
                >
                  <span className="text-xl">↗</span>
                </span>
              </span>
            </button>

            {/* ---------------------------------------------
                PROJECT CAPTION
            --------------------------------------------- */}
            <figcaption
              className="
                pointer-events-none
                absolute inset-x-2 bottom-2
                translate-y-2
                bg-ink
                px-3 py-2
                text-paper
                opacity-0
                transition-all duration-300
                group-hover:translate-y-0
                group-hover:opacity-100
                group-focus-within:translate-y-0
                group-focus-within:opacity-100
              "
            >
              <span className="font-display text-xl uppercase">
                {project.title}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* ---------------------------------------------
          FULLSCREEN LIGHTBOX
      --------------------------------------------- */}
      <ImageLightbox
        items={projects}
        index={open}
        onClose={handleClose}
        onIndex={handleIndex}
      />
    </>
  );
}