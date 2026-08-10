"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { topicMaps } from "@/content/topicMaps";
import { cn } from "@/lib/cn";

export function TopicCaseMapping() {
  const [filter, setFilter] = useState<"ALL" | "CPM" | "CAIPM">("ALL");
  const rows = useMemo(
    () =>
      filter === "ALL"
        ? topicMaps
        : topicMaps.filter((row) => row.program === filter),
    [filter],
  );

  return (
    <section id="topic-map" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="06 · Topic-to-Case Mapping"
            title="From AIPMM topics to teachable business scenarios"
            subtitle="Drawn from the CPM and CAIPM module maps—then translated into case, activity, and SME input."
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["ALL", "CPM", "CAIPM"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm transition",
                filter === f
                  ? "border-champagne/40 bg-champagne/10 text-ivory"
                  : "border-white/10 text-mist hover:text-ivory",
              )}
            >
              {f === "ALL" ? "All topics" : f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4">
          {rows.map((row, i) => (
            <Reveal key={row.id} delay={Math.min(i * 0.03, 0.2)}>
              <GlassCard className="grid gap-4 lg:grid-cols-[160px_1.1fr_1fr_1fr_1fr]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                    {row.program}
                  </p>
                  <h3 className="mt-2 font-display text-lg leading-snug text-ivory">
                    {row.topic}
                  </h3>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-teal-mist">
                    Business scenario
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {row.businessScenario}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-teal-mist">
                    Industry example
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {row.industryExample}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-teal-mist">
                    Learner activity
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {row.learnerActivity}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-teal-mist">
                    SME input required
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {row.smeInput}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
