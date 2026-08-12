"use client";

import { useEffect, useState } from "react";
import { navSections, siteMeta } from "@/content/site";
import { useCourse } from "@/context/CourseProvider";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { course } = useCourse();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition duration-300",
        scrolled
          ? "border-b border-line bg-ink/90 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="group min-w-0">
          <p className="truncate font-display text-lg text-ivory group-hover:text-champagne">
            AIPMM Learning
          </p>
          <p className="truncate text-[11px] tracking-wide text-mist">
            {siteMeta.tagline} · Viewing {course.code}
          </p>
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-lg px-2.5 py-1.5 text-xs text-mist transition hover:bg-black/[0.04] hover:text-ivory"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-xs text-ivory xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-ink-elevated/95 px-6 py-4 xl:hidden">
          <div className="grid gap-2">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-lg px-3 py-2 text-sm text-mist hover:bg-black/[0.04] hover:text-ivory"
                onClick={() => setOpen(false)}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
