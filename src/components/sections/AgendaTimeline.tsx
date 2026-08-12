"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { workshopDays } from "@/content";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

export function AgendaTimeline() {
  const [activeDay, setActiveDay] = useState<1 | 2>(1);
  const listRef = useRef<HTMLDivElement>(null);
  const day = workshopDays.find((d) => d.day === activeDay)!;

  useLayoutEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const items = root.querySelectorAll("[data-session]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { autoAlpha: 0, x: -24 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [activeDay]);

  return (
    <section id="agenda" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="2-day agenda"
          title="An interactive timeline for foundation and advanced application"
          subtitle="Day 1 builds the core BRD and Knowledge agents. Day 2 advances into impact assessment, executive decks, industry simulation, and action planning."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          {workshopDays.map((d) => (
            <button
              key={d.day}
              type="button"
              onClick={() => setActiveDay(d.day)}
              className={cn(
                "rounded-xl border px-5 py-3 text-left transition",
                activeDay === d.day
                  ? "border-caipm/50 bg-caipm/15 text-ivory"
                  : "border-line bg-white/5 text-mist hover:border-line hover:text-ivory",
              )}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                Day {d.day}
              </p>
              <p className="mt-1 max-w-xs text-sm">{d.theme}</p>
            </button>
          ))}
        </div>

        <GlassCard className="mt-8" hover={false}>
          <p className="text-sm text-mist">{day.focus}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {day.learningGoals.map((g) => (
              <li
                key={g}
                className="rounded-full border border-line bg-ink-deep/50 px-3 py-1 text-xs text-champagne-soft"
              >
                {g}
              </li>
            ))}
          </ul>
        </GlassCard>

        <div ref={listRef} className="relative mt-10 space-y-4 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-caipm/50 before:via-cpm/30 before:to-champagne/40 md:before:left-[15px]">
          {day.sessions.map((session) => (
            <article
              key={`${day.day}-${session.time}`}
              data-session
              className="relative grid gap-4 pl-10 md:grid-cols-[140px_1fr] md:pl-12"
            >
              <div className="absolute left-0 top-5 h-6 w-6 rounded-full border border-caipm/40 bg-ink-elevated shadow-[0_0_20px_rgba(45,212,191,0.25)] md:left-1 md:h-7 md:w-7" />
              <p className="pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-caipm md:pt-5">
                {session.time}
              </p>
              <GlassCard className="p-5">
                <h3 className="font-display text-xl text-ivory">{session.title}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Meta label="Purpose" text={session.purpose} />
                  <Meta label="Activity" text={session.activity} />
                  <Meta label="Output" text={session.output} />
                  <Meta label="Facilitator note" text={session.facilitatorNote} />
                </div>
              </GlassCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meta({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-line bg-ink-deep/35 px-3.5 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mist">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">{text}</p>
    </div>
  );
}
