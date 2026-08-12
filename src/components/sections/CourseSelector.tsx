"use client";

import { courseList } from "@/content/courses";
import { useCourse } from "@/context/CourseProvider";
import { cn } from "@/lib/cn";
import type { CourseId } from "@/content/types";

export function CourseSelector() {
  const { courseId, setCourseId, course } = useCourse();

  return (
    <section id="selector" className="scroll-mt-24 py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl border border-line bg-white/90 p-6 shadow-[0_10px_28px_rgba(26,43,60,0.06)] backdrop-blur-md md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-caipm">
            Choose your programme
          </p>
          <h2 className="mt-3 font-display text-2xl text-ivory md:text-3xl">
            Select CPM or CAIPM to view the 2-day learning plan
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist md:text-base">
            Each course has its own curriculum, agenda, labs, and outputs based
            on the matching business request document.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {courseList.map((item) => {
              const active = courseId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCourseId(item.id as CourseId)}
                  className={cn(
                    "rounded-2xl border p-5 text-left transition",
                    active
                      ? "border-caipm/50 bg-caipm/10 shadow-[0_10px_24px_rgba(15,143,132,0.12)]"
                      : "border-line bg-ink hover:border-cpm/30 hover:bg-ink-deep/70",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                      {item.code}
                    </p>
                    {active ? (
                      <span className="rounded-full bg-caipm px-2.5 py-1 text-[11px] font-semibold text-white">
                        Selected
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 font-display text-xl text-ivory">
                    {item.name}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {item.tagline}
                  </p>
                  <p className="mt-3 text-xs text-mist">
                    Source · {item.sourceDoc}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="mt-5 rounded-xl border border-line bg-ink-deep/80 px-4 py-3 text-sm text-ivory">
            Showing learning plan for{" "}
            <span className="font-semibold text-caipm-deep">{course.code}</span>
            : {course.name}
          </p>
        </div>
      </div>
    </section>
  );
}
