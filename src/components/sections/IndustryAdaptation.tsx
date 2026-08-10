"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/content/industries";
import { cn } from "@/lib/cn";

export function IndustryAdaptation() {
  const [active, setActive] = useState(industries[0].id);
  const industry = industries.find((i) => i.id === active) ?? industries[0];

  return (
    <section id="industries" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="04 · Industry Adaptation Layer"
            title="Same core curriculum. Different business worlds."
            subtitle="Use these cards live to show how CPM and CAIPM content flexes by sector—and what SME input unlocks realism."
          />
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {industries.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm transition",
                active === item.id
                  ? "border-champagne/40 bg-champagne/10 text-ivory"
                  : "border-white/10 text-mist hover:border-white/25 hover:text-ivory",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={industry.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-8"
          >
            <GlassCard hover={false}>
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="font-display text-3xl text-ivory">
                    {industry.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
                    <span className="text-champagne">Typical learner challenge: </span>
                    {industry.learnerChallenge}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mist md:text-base">
                    <span className="text-teal-mist">Business context: </span>
                    {industry.businessContext}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-ink/45 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                    Sample case study idea
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory md:text-base">
                    {industry.sampleCaseIdea}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                    CPM angle
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {industry.cpmAngle}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-mist">
                    CAIPM angle
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">
                    {industry.caipmAngle}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                  SME input needed
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {industry.smeInputNeeded.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/10 px-3 py-2 text-sm text-mist"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
