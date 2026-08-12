"use client";

import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/content";
import { cn } from "@/lib/cn";

export function IndustryAdaptation() {
  const [active, setActive] = useState(industries[0].id);
  const industry = industries.find((i) => i.id === active)!;

  return (
    <section id="industries" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Industry customisation"
            title="Same agent patterns. Different enterprise reality."
            subtitle="Swap industry packs without redesigning the workshop—insurance, healthcare, banking, financial services, retail, and public sector."
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {industries.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-2xl border px-4 py-4 text-left transition",
                active === item.id
                  ? "border-caipm/45 bg-caipm/12 text-ivory"
                  : "border-line bg-surface text-mist hover:border-line hover:text-ivory",
              )}
            >
              <p className="font-display text-lg">{item.name}</p>
            </button>
          ))}
        </div>

        <Reveal key={industry.id} className="mt-8">
          <GlassCard hover={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-caipm">
              {industry.name}
            </p>
            <h3 className="mt-3 max-w-3xl font-display text-2xl text-ivory md:text-3xl">
              {industry.challenge}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist">
              {industry.businessContext}
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Block title="Sample case study" body={industry.sampleCaseStudy} />
              <Block title="Activity example" body={industry.activityExample} />
              <Block title="SME input required" body={industry.smeInput} />
              <Block title="Learner output" body={industry.learnerOutput} />
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                Discussion questions
              </p>
              <ul className="mt-3 grid gap-2 md:grid-cols-2">
                {industry.discussionQuestions.map((q) => (
                  <li
                    key={q}
                    className="rounded-xl border border-line bg-ink-deep/40 px-4 py-3 text-sm text-ivory/90"
                  >
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-line bg-ink-deep/35 px-4 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mist">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ivory/90">{body}</p>
    </div>
  );
}
