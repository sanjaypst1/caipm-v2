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
    <section id="topics" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Topics"
            title="Best of AIPMM and Product Owner practice"
            subtitle="Core certification topics—plus Scrum.org Product Owner themes for value, backlog, evidence, and AI-assisted discovery."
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
                  : "border-line text-mist hover:text-ivory",
              )}
            >
              {f === "ALL" ? "All topics" : f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {rows.map((row, i) => (
            <Reveal key={row.id} delay={Math.min(i * 0.03, 0.18)}>
              <GlassCard className="h-full">
                  <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      row.program === "CPM" ? "text-cpm-deep" : "text-caipm-deep"
                    }`}
                  >
                    {row.program}
                  </span>
                  {row.source ? (
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] ${
                        row.source === "PSPO" || row.source === "Both"
                          ? "border-overlap/30 bg-overlap/15 text-overlap-deep"
                          : row.program === "CPM"
                            ? "border-cpm/25 bg-cpm/10 text-cpm-deep"
                            : "border-caipm/25 bg-caipm/10 text-caipm-deep"
                      }`}
                    >
                      {row.source === "Both"
                        ? "AIPMM + PSPO"
                        : row.source === "PSPO"
                          ? "PSPO-aligned"
                          : "AIPMM"}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 font-display text-xl leading-snug text-ivory">
                  {row.topic}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {row.businessScenario}
                </p>
                <p className="mt-4 text-sm text-ivory">
                  <span className="text-teal-mist">Example: </span>
                  {row.industryExample}
                </p>
                <p className="mt-3 text-sm text-mist">
                  <span className="text-champagne">Do: </span>
                  {row.learnerActivity}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
