"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudyApproach, topicDemos } from "@/content/industries";
import { cn } from "@/lib/cn";

export function CaseStudyApproach() {
  const [demoIdx, setDemoIdx] = useState(0);
  const [industry, setIndustry] = useState(topicDemos[0].variants[0].industry);
  const demo = topicDemos[demoIdx];
  const variant = useMemo(
    () =>
      demo.variants.find((v) => v.industry === industry) ?? demo.variants[0],
    [demo, industry],
  );

  return (
    <section id="case-studies" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="03 · Case-Study Method"
            title={caseStudyApproach.title}
            subtitle={caseStudyApproach.subtitle}
          />
        </Reveal>

        <Reveal className="mt-8">
          <p className="max-w-3xl text-base leading-relaxed text-mist md:text-lg">
            {caseStudyApproach.principle}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {caseStudyApproach.methodSteps.map((step, i) => (
            <Reveal key={step.title} delay={0.05 * i}>
              <GlassCard className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  Step {i + 1}
                </p>
                <h3 className="mt-3 font-display text-xl text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {step.text}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <GlassCard hover={false}>
            <div className="flex flex-wrap gap-2">
              {topicDemos.map((d, i) => (
                <button
                  key={d.topic}
                  type="button"
                  onClick={() => {
                    setDemoIdx(i);
                    setIndustry(d.variants[0].industry);
                  }}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm transition",
                    demoIdx === i
                      ? "border-champagne/40 bg-champagne/10 text-ivory"
                      : "border-white/10 text-mist hover:text-ivory",
                  )}
                >
                  <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-teal-mist">
                    {d.program}
                  </span>
                  {d.topic}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {demo.variants.map((v) => (
                <button
                  key={v.industry}
                  type="button"
                  onClick={() => setIndustry(v.industry)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs transition",
                    industry === v.industry
                      ? "bg-teal-mist/20 text-ivory"
                      : "bg-white/5 text-mist hover:text-ivory",
                  )}
                >
                  {v.industry}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-ink/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                  Industry scenario
                </p>
                <p className="mt-3 text-base leading-relaxed text-ivory">
                  {variant.scenario}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink/40 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                  Learner activity
                </p>
                <p className="mt-3 text-base leading-relaxed text-mist">
                  {variant.learnerTask}
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
