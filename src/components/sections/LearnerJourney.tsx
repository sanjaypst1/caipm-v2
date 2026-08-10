"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { learnerJourney } from "@/content/journey";

gsap.registerPlugin(ScrollTrigger);

export function LearnerJourney() {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll<HTMLElement>("[data-journey-card]");
    const line = track.querySelector<HTMLElement>("[data-journey-line]");

    const ctx = gsap.context(() => {
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: track,
              start: "top 75%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      }

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            delay: (i % 4) * 0.05,
          },
        );
      });
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title={learnerJourney.title}
            subtitle={learnerJourney.subtitle}
          />
        </Reveal>

        <div ref={trackRef} className="relative mt-14">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px origin-left bg-black/10 md:block">
            <div
              data-journey-line
              className="h-full origin-left bg-gradient-to-r from-cpm via-overlap to-caipm"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {learnerJourney.stages.map((stage, i) => (
              <article
                key={stage.id}
                data-journey-card
                className="rounded-2xl border border-line bg-gradient-to-br from-white via-sky-wash/40 to-mint-wash/50 p-5 shadow-sm backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cpm to-caipm text-xs font-semibold text-white shadow-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl text-ivory">{stage.name}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {stage.summary}
                </p>
                <p className="mt-4 rounded-lg border border-line bg-white/75 px-3 py-2 text-xs text-teal-mist">
                  Artefact: {stage.artefact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
