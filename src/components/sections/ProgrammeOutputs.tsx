"use client";

import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCourse } from "@/context/CourseProvider";

export function ProgrammeOutputs() {
  const { course } = useCourse();

  return (
    <section id="outputs" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal key={`${course.id}-outputs-heading`}>
          <SectionHeading
            eyebrow={`${course.code} programme outputs`}
            title="What the team will have by the end of Day 2"
            subtitle={`Outputs for the selected ${course.shortName} learning plan.`}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {course.outputs.map((item, i) => (
            <Reveal key={`${course.id}-${item.title}`} delay={i * 0.03}>
              <GlassCard className="h-full">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-caipm">
                  Output {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-lg text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {item.detail}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { course } = useCourse();

  return (
    <section id="cta" className="scroll-mt-24 pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal key={`${course.id}-cta`}>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-cpm/15 via-white to-caipm/15 p-8 md:p-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-caipm">
              {course.cta.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl text-ivory md:text-5xl">
              {course.cta.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">
              {course.cta.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#agenda">Review the agenda</Button>
              <Button href="#selector" variant="secondary">
                Switch course
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
