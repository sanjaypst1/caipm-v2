"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { talkTrack } from "@/content/talkTrack";
import { cn } from "@/lib/cn";

export function WalkthroughNarrative() {
  const [active, setActive] = useState(talkTrack[0].id);
  const block = talkTrack.find((t) => t.id === active) ?? talkTrack[0];

  return (
    <section id="talk-track" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="02 · Walkthrough Narrative"
            title="Talk track for Sales & SMEs"
            subtitle="Use this as your live call script. Each beat tells you what to say, why it matters, and what to ask."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[280px_1fr]">
          <Reveal>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {talkTrack.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(item.id)}
                  className={cn(
                    "min-w-[220px] rounded-xl border px-4 py-3 text-left transition lg:min-w-0",
                    active === item.id
                      ? "border-champagne/40 bg-champagne/10 text-ivory"
                      : "border-white/10 bg-white/[0.02] text-mist hover:border-white/20 hover:text-ivory",
                  )}
                >
                  <span className="text-[11px] uppercase tracking-[0.16em] text-teal-mist">
                    Beat {idx + 1}
                  </span>
                  <span className="mt-1 block text-sm font-medium">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard hover={false} className="min-h-[420px]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                What you should say
              </p>
              <p className="mt-4 font-display text-xl leading-snug text-ivory md:text-2xl">
                “{block.say}”
              </p>

              <div className="mt-8 rounded-xl border border-white/10 bg-ink/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                  Why it matters
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {block.whyItMatters}
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                    Ask Sales
                  </p>
                  <ul className="mt-3 space-y-2">
                    {block.askSales.map((q) => (
                      <li key={q} className="text-sm text-mist">
                        · {q}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                    Ask SMEs
                  </p>
                  <ul className="mt-3 space-y-2">
                    {block.askSmes.map((q) => (
                      <li key={q} className="text-sm text-mist">
                        · {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                  Possible client examples
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {block.clientExamples.map((ex) => (
                    <span
                      key={ex}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-mist"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
