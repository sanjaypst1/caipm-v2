"use client";

import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCourse } from "@/context/CourseProvider";

export function ToolsCurriculum() {
  const { course } = useCourse();
  const curriculum = course.curriculum;

  return (
    <section id="curriculum" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal key={`${course.id}-curriculum-heading`}>
          <SectionHeading
            eyebrow={curriculum.eyebrow}
            title={curriculum.title}
            subtitle={curriculum.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {curriculum.modules.map((module, i) => (
            <Reveal key={`${course.id}-${module.title}`} delay={i * 0.04}>
              <GlassCard className="h-full">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-caipm/30 bg-caipm/10 text-sm font-semibold text-caipm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-xl text-ivory">{module.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {module.detail}
                </p>
                <p className="mt-4 rounded-xl border border-line bg-ink-deep/70 px-3.5 py-2.5 text-xs text-cpm-deep">
                  Used in · {module.usedIn}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
