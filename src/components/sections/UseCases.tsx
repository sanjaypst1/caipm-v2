"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCourse } from "@/context/CourseProvider";
import { cn } from "@/lib/cn";

export function UseCases() {
  const { course } = useCourse();
  const items = course.focusItems;
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    setActive(course.focusItems[0]?.id ?? "");
  }, [course.id, course.focusItems]);

  const current = items.find((u) => u.id === active) ?? items[0];

  if (!current) return null;

  return (
    <section id="use-cases" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal key={`${course.id}-focus-heading`}>
          <SectionHeading
            eyebrow={course.focusIntro.eyebrow}
            title={course.focusIntro.title}
            subtitle={course.focusIntro.subtitle}
          />
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((uc) => (
            <button
              key={uc.id}
              type="button"
              onClick={() => setActive(uc.id)}
              className={cn(
                "rounded-2xl border px-4 py-4 text-left transition",
                active === uc.id
                  ? "border-caipm/45 bg-caipm/12 text-ivory"
                  : "border-line bg-surface text-mist hover:text-ivory",
              )}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                Day {uc.day} · {uc.tier}
              </p>
              <p className="mt-2 font-display text-lg text-ivory">
                {uc.number}. {uc.name}
              </p>
            </button>
          ))}
        </div>

        <Reveal key={`${course.id}-${current.id}`} className="mt-8">
          <GlassCard hover={false}>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl text-ivory md:text-3xl">
                {current.number}. {current.name}
              </h3>
              <span className="rounded-full border border-line px-3 py-1 text-xs text-mist">
                {current.tier} · Day {current.day}
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist">
              {current.objective}
            </p>
            <ul className="mt-6 space-y-3">
              {current.description.map((line) => (
                <li
                  key={line}
                  className="rounded-xl border border-line bg-ink-deep/40 px-4 py-3 text-sm leading-relaxed text-ivory"
                >
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-mist">
              Practise with · {current.platforms.join(" · ")}
            </p>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
