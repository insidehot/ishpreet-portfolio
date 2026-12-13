"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/types/project";

interface Props {
  items: Project[];
  index: number | null;
  onClose: () => void;
  onIndex: (index: number) => void;
}

export default function ImageLightbox({
  items,
  index,
  onClose,
  onIndex,
}: Props) {
  const closeBtn = useRef<HTMLButtonElement>(null);

  const isOpen = index !== null && index >= 0 && index < items.length;
  const project = isOpen ? items[index!] : null;

  /* ---------------------------------------------
     Keyboard controls + body scroll lock
  --------------------------------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement =
      document.activeElement as HTMLElement | null;

    // Prevent the page behind the lightbox from scrolling.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button.
    requestAnimationFrame(() => {
      closeBtn.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        if (items.length > 1) {
          onIndex((index! + 1) % items.length);
        }

        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        if (items.length > 1) {
          onIndex((index! - 1 + items.length) % items.length);
        }

        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      requestAnimationFrame(() => {
        previousActiveElement?.focus?.();
      });
    };
  }, [isOpen, index, items.length, onClose, onIndex]);

  /* ---------------------------------------------
     Don't render anything when closed
  --------------------------------------------- */
  if (!isOpen || !project) {
    return null;
  }

  /* ---------------------------------------------
     Close ONLY when clicking the backdrop
  --------------------------------------------- */
  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="portfolio-lightbox"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} preview`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="
          fixed inset-0 z-[9999]
          flex flex-col items-center justify-center
          overflow-hidden
          bg-[#101010]/[0.97]
          px-4 py-6
          text-paper
          backdrop-blur-md
        "
        onMouseDown={handleBackdropClick}
      >
        {/* ---------------------------------------------
            Top utility bar
        --------------------------------------------- */}
        <div className="pointer-events-none absolute left-5 right-5 top-5 z-[20] flex items-center justify-between sm:left-8 sm:right-8 sm:top-7">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-brand" />

            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-paper/50 sm:text-[10px]">
              Selected work
            </span>
          </div>

          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper/40">
            {String(index! + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        {/* ---------------------------------------------
            CLOSE BUTTON
        --------------------------------------------- */}
        <button
          ref={closeBtn}
          type="button"
          aria-label="Close preview"
          title="Close preview"
          onMouseDown={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }}
          className="
            group
            absolute right-4 top-14 z-[50]
            flex h-12 w-12
            items-center justify-center
            rounded-full
            border border-paper/20
            bg-brand
            text-paper
            shadow-[5px_5px_0_rgba(242,241,235,0.12)]
            transition-all duration-300
            hover:rotate-90
            hover:bg-paper
            hover:text-ink
            focus:outline-none
            focus:ring-2
            focus:ring-brand
            focus:ring-offset-2
            focus:ring-offset-ink
            sm:right-8
            sm:top-8
            sm:h-14
            sm:w-14
          "
        >
          <X
            size={24}
            strokeWidth={1.8}
            className="transition-transform duration-300"
          />
        </button>

        {/* ---------------------------------------------
            PREVIOUS
        --------------------------------------------- */}
        {items.length > 1 && (
          <button
            type="button"
            aria-label="Previous project"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onIndex((index! - 1 + items.length) % items.length);
            }}
            className="
              group
              absolute left-2 top-1/2 z-[40]
              flex h-14 w-14
              -translate-y-1/2
              items-center justify-center
              rounded-full
              border border-paper/20
              bg-paper/5
              backdrop-blur-sm
              transition-all duration-300
              hover:bg-brand
              sm:left-6
              sm:h-16
              sm:w-16
            "
          >
            <ChevronLeft
              size={28}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>
        )}

        {/* ---------------------------------------------
            NEXT
        --------------------------------------------- */}
        {items.length > 1 && (
          <button
            type="button"
            aria-label="Next project"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onIndex((index! + 1) % items.length);
            }}
            className="
              group
              absolute right-2 top-1/2 z-[40]
              flex h-14 w-14
              -translate-y-1/2
              items-center justify-center
              rounded-full
              border border-paper/20
              bg-paper/5
              backdrop-blur-sm
              transition-all duration-300
              hover:bg-brand
              sm:right-6
              sm:h-16
              sm:w-16
            "
          >
            <ChevronRight
              size={28}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        )}

        {/* ---------------------------------------------
            IMAGE AREA
        --------------------------------------------- */}
        <motion.div
          key={project.id}
          initial={{
            opacity: 0,
            scale: 0.94,
            y: 15,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
          }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            z-[10]
            flex
            h-[66vh]
            w-[min(82vw,1200px)]
            items-center
            justify-center
            sm:h-[72vh]
            sm:w-[min(82vw,1400px)]
          "
          onMouseDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative h-full w-full">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="90vw"
              priority
              unoptimized={project.image.endsWith(".svg")}
              className="
                object-contain
                drop-shadow-[0_25px_70px_rgba(0,0,0,0.55)]
              "
            />
          </div>
        </motion.div>

        {/* ---------------------------------------------
            PROJECT INFORMATION
        --------------------------------------------- */}
        <motion.div
          key={`${project.id}-info`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="
            relative
            z-[20]
            mt-5
            max-w-2xl
            px-14
            text-center
          "
          onMouseDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.3em] text-brand">
            {String(index! + 1).padStart(2, "0")} — Portfolio Project
          </p>

          <h2 className="font-display text-2xl uppercase leading-none tracking-tight sm:text-4xl">
            {project.title}
          </h2>

          {project.description && (
            <p className="mt-2 text-xs leading-relaxed text-grey sm:text-sm">
              {project.description}
            </p>
          )}
        </motion.div>

        {/* ---------------------------------------------
            BOTTOM HINT
        --------------------------------------------- */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 z-[20] hidden -translate-x-1/2 items-center gap-3 font-mono text-[8px] uppercase tracking-[0.25em] text-paper/30 sm:flex">
          <span>ESC</span>
          <span>Close</span>
          <span className="mx-2 h-px w-8 bg-paper/20" />
          <span>← →</span>
          <span>Navigate</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}