"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseEngineSteps, useCases } from "@/content";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudyEngine() {
  const [active, setActive] = useState(useCases[0].id);
  const flowRef = useRef<HTMLDivElement>(null);
  const current = useCases.find((u) => u.id === active)!;

  useLayoutEffect(() => {
    const el = flowRef.current;
    if (!el) return;
    const nodes = el.querySelectorAll("[data-step]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        nodes,
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="engine" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Case study learning engine"
          title="How theory becomes practical agent capability"
          subtitle="Every use case moves through the same consulting rhythm: scenario → challenge → build → critique → SME validation → artefact."
        />

        <div
          ref={flowRef}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
        >
          {caseEngineSteps.map((step, i) => (
            <div
              key={step.id}
              data-step
              className="relative rounded-2xl border border-line bg-surface p-4 backdrop-blur-xl"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-caipm">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-display text-lg text-ivory">{step.label}</p>
              <p className="mt-2 text-xs leading-relaxed text-mist">{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {useCases.map((uc) => (
            <button
              key={uc.id}
              type="button"
              onClick={() => setActive(uc.id)}
              className={cn(
                "rounded-xl border px-4 py-2.5 text-sm transition",
                active === uc.id
                  ? "border-champagne/50 bg-champagne/15 text-ivory"
                  : "border-line bg-white/5 text-mist hover:text-ivory",
              )}
            >
              <span className="mr-2 text-xs text-champagne">{uc.tier}</span>
              {uc.number}. {uc.name}
            </button>
          ))}
        </div>

        <GlassCard className="mt-6" hover={false}>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-2xl text-ivory">{current.name}</h3>
            <span className="rounded-full border border-line px-3 py-1 text-xs text-mist">
              {current.tier}
            </span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="Scenario" text={current.scenario} />
            <Field label="Challenge" text={current.challenge} />
            <Field label="Learner task" text={current.learnerTask} />
            <Field label="Group discussion" text={current.groupDiscussion} />
            <Field label="SME validation" text={current.smeValidation} />
            <Field label="Practical output" text={current.practicalOutput} />
          </div>
          <p className="mt-5 text-xs text-mist">
            Platforms · {current.platforms.join(" · ")}
          </p>
        </GlassCard>
      </div>
    </section>
  );
}

function Field({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-line bg-ink-deep/40 px-4 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-soft">
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ivory/90">{text}</p>
    </div>
  );
}
