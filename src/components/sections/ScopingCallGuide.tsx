"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { scopingGuide } from "@/content/scoping";
import { cn } from "@/lib/cn";

export function ScopingCallGuide() {
  const [active, setActive] = useState(scopingGuide[0].id);
  const group = scopingGuide.find((g) => g.id === active) ?? scopingGuide[0];

  return (
    <section id="scoping" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="05 · Scoping Call Guide"
            title="Questions that turn a chat into a build plan"
            subtitle="Jump to any cluster during the call. Keep Sales and SMEs answering in parallel so discovery stays sharp."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {scopingGuide.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left transition",
                active === item.id
                  ? "border-champagne/40 bg-champagne/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20",
              )}
            >
              <p className="text-sm font-medium text-ivory">{item.title}</p>
              <p className="mt-1 text-xs text-mist">{item.intent}</p>
            </button>
          ))}
        </div>

        <Reveal className="mt-8" delay={0.05}>
          <GlassCard hover={false}>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl text-ivory">{group.title}</h3>
                <p className="mt-2 text-sm text-mist">{group.intent}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.16em] text-teal-mist">
                Live call checklist
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-ink/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                  Questions for Sales
                </p>
                <ul className="mt-4 space-y-3">
                  {group.sales.map((q) => (
                    <li key={q} className="flex gap-3 text-sm leading-relaxed text-mist">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                  Questions for SMEs
                </p>
                <ul className="mt-4 space-y-3">
                  {group.smes.map((q) => (
                    <li key={q} className="flex gap-3 text-sm leading-relaxed text-mist">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-mist" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
