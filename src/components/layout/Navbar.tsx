
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);

      const sections = navigation
        .map((item) => document.querySelector(item.href))
        .filter(Boolean) as HTMLElement[];

      let current = "#top";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 150) {
          current = `#${section.id}`;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* DESKTOP + MOBILE NAVBAR */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "border-b border-ink/10 bg-paper/90 shadow-[0_5px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[88px] lg:px-12"
        >
          {/* LOGO */}
          <a
            href="#top"
            onClick={closeMenu}
            aria-label="Go to homepage"
            className="group relative flex items-center"
          >
            <span
              className={`font-display text-[34px] leading-none tracking-[-0.09em] transition-colors duration-300 ${
                scrolled ? "text-ink" : "text-ink"
              }`}
            >
              IS<span className="text-brand transition-colors">.</span>
            </span>

            <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
          </a>

          {/* DESKTOP LINKS */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navigation.map((item, index) => {
              const isActive = active === item.href;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`group relative flex items-center px-3 py-3 text-[12px] font-bold tracking-[0.015em] transition-colors duration-300 xl:px-4 xl:text-[13px] ${
                      isActive
                        ? "text-brand"
                        : "text-ink hover:text-brand"
                    }`}
                  >
                    {item.label}

                    <span
                      className={`absolute bottom-1 left-3 h-[2px] bg-brand transition-all duration-300 xl:left-4 ${
                        isActive
                          ? "w-[calc(100%-24px)] xl:w-[calc(100%-32px)]"
                          : "w-0 group-hover:w-[calc(100%-24px)] xl:group-hover:w-[calc(100%-32px)]"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* RIGHT ACTION */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 border border-ink/20 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-paper sm:inline-flex"
            >
              Let's talk
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-paper lg:hidden"
            >
              <Menu size={22} strokeWidth={1.8} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* FULLSCREEN MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[120] flex min-h-[100svh] flex-col overflow-y-auto bg-[#101010] px-6 pb-8 pt-5 text-paper sm:px-10 lg:px-16"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
          >
            {/* MENU TOP BAR */}
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <a
                href="#top"
                onClick={closeMenu}
                className="font-display text-3xl tracking-[-0.08em]"
              >
                IS<span className="text-brand">.</span>
              </a>

              <div className="flex items-center gap-4">
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-white/40 sm:block">
                  Portfolio / Navigation
                </span>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-paper transition-transform duration-300 hover:rotate-90"
                >
                  <X size={23} />
                </button>
              </div>
            </div>

            {/* MENU CONTENT */}
            <div className="my-auto py-12">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
                  Explore the portfolio
                </p>
              </div>

              <ul>
                {navigation.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -35 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + index * 0.07,
                      duration: 0.45,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-center justify-between border-b border-white/10 py-3 transition-colors duration-300 hover:text-brand sm:py-4"
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-brand/80">
                          0{index + 1}
                        </span>

                        <span className="font-display text-[clamp(2.5rem,9vw,5.5rem)] uppercase leading-[0.95] tracking-[-0.04em]">
                          {item.label}
                        </span>
                      </span>

                      <ArrowUpRight
                        size={27}
                        strokeWidth={1.4}
                        className="mr-2 shrink-0 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* MENU FOOTER */}
            <div className="grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2 sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2 text-brand">
                  <Sparkles size={15} />
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em]">
                    Independent creative
                  </span>
                </div>

                <p className="font-display text-3xl uppercase leading-none">
                  {site.name}
                </p>

                <p className="mt-2 text-xs text-white/45">{site.role}</p>
              </div>

              <div className="sm:text-right">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 border border-brand/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-paper transition-all duration-300 hover:bg-brand"
                >
                  Start a project
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                  Ideas made visible.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
