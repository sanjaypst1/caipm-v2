"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approachBeats } from "@/content/approach";
import { cn } from "@/lib/cn";

export function LearningApproach() {
  const [active, setActive] = useState(approachBeats[0].id);
  const block = approachBeats.find((t) => t.id === active) ?? approachBeats[0];

  return (
    <section id="approach" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Simple idea. Serious practice."
            subtitle="Four principles guide the learning experience."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[240px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {approachBeats.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={cn(
                  "min-w-[200px] rounded-xl border px-4 py-3 text-left transition lg:min-w-0",
                  active === item.id
                    ? "border-champagne/40 bg-champagne/10 text-ivory"
                    : "border-line bg-white/70 text-mist hover:text-ivory",
                )}
              >
                <span className="text-[11px] uppercase tracking-[0.16em] text-teal-mist">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block text-sm font-medium">{item.title}</span>
              </button>
            ))}
          </div>

          <GlassCard hover={false}>
            <p className="font-display text-2xl leading-snug text-ivory md:text-3xl">
              {block.point}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-mist md:text-base">
              {block.why}
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
