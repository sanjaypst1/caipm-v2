"use client";

import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { programmeMap } from "@/content/programmeMap";

function PillarList({
  pillars,
  tone,
}: {
  pillars: { label: string; detail: string }[];
  tone: "cpm" | "caipm";
}) {
  const bar =
    tone === "cpm"
      ? "from-cpm to-cpm-soft"
      : "from-caipm to-caipm-soft";
  const chip =
    tone === "cpm"
      ? "bg-cpm/15 text-cpm-deep border-cpm/25"
      : "bg-caipm/15 text-caipm-deep border-caipm/25";

  return (
    <ul className="mt-6 space-y-3">
      {pillars.map((pillar, i) => (
        <li
          key={pillar.label}
          className="flex gap-3 rounded-xl border border-line bg-white/80 p-3"
        >
          <span
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${chip}`}
          >
            {i + 1}
          </span>
          <div>
            <p className="text-sm font-semibold text-ivory">{pillar.label}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-mist">
              {pillar.detail}
            </p>
            <div className={`mt-2 h-1 w-16 rounded-full bg-gradient-to-r ${bar}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function OverlapVenn() {
  return (
    <div className="relative mx-auto flex h-[280px] w-full max-w-[460px] items-center justify-center sm:h-[320px]">
      <div className="absolute left-[8%] top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border-2 border-cpm/50 bg-cpm/20 shadow-[0_0_40px_rgba(37,99,170,0.18)] sm:h-52 sm:w-52" />
      <div className="absolute right-[8%] top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border-2 border-caipm/50 bg-caipm/20 shadow-[0_0_40px_rgba(13,148,136,0.18)] sm:h-52 sm:w-52" />
      <div className="absolute left-1/2 top-1/2 z-10 w-36 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-overlap/40 bg-gradient-to-br from-overlap/30 via-white/90 to-coral/20 px-3 py-4 text-center shadow-lg sm:w-40">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-overlap-deep">
          Overlap
        </p>
        <p className="mt-1 font-display text-lg leading-tight text-ivory">
          Value · Evidence · Stakeholders
        </p>
      </div>
      <p className="absolute bottom-2 left-[14%] text-xs font-bold uppercase tracking-[0.14em] text-cpm-deep">
        CPM
      </p>
      <p className="absolute bottom-2 right-[12%] text-xs font-bold uppercase tracking-[0.14em] text-caipm-deep">
        CAIPM
      </p>
    </div>
  );
}

export function ProgrammeInfographic() {
  const { cpm, caipm, overlap } = programmeMap;

  return (
    <section id="map" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Programme map"
            title={programmeMap.title}
            subtitle={programmeMap.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full overflow-hidden rounded-3xl border border-cpm/25 bg-gradient-to-br from-cpm/15 via-white to-sky-wash p-6 shadow-[0_16px_40px_rgba(37,99,170,0.12)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-cpm-deep">
                    {cpm.code}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">
                    {cpm.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-cpm-deep">
                    {cpm.tagline}
                  </p>
                </div>
                <div className="rounded-2xl bg-cpm px-3 py-2 text-center text-white shadow-md">
                  <p className="text-[10px] uppercase tracking-wide opacity-90">
                    Focus
                  </p>
                  <p className="text-sm font-bold">Product</p>
                </div>
              </div>
              <PillarList pillars={cpm.pillars} tone="cpm" />
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="h-full overflow-hidden rounded-3xl border border-caipm/25 bg-gradient-to-br from-caipm/15 via-white to-mint-wash p-6 shadow-[0_16px_40px_rgba(13,148,136,0.12)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-caipm-deep">
                    {caipm.code}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">
                    {caipm.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-caipm-deep">
                    {caipm.tagline}
                  </p>
                </div>
                <div className="rounded-2xl bg-caipm px-3 py-2 text-center text-white shadow-md">
                  <p className="text-[10px] uppercase tracking-wide opacity-90">
                    Focus
                  </p>
                  <p className="text-sm font-bold">AI delivery</p>
                </div>
              </div>
              <PillarList pillars={caipm.pillars} tone="caipm" />
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <article className="overflow-hidden rounded-3xl border border-overlap/30 bg-gradient-to-br from-overlap/20 via-white to-coral/10 p-6 shadow-[0_16px_40px_rgba(217,119,6,0.1)] md:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-overlap-deep">
                  {overlap.title}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ivory md:text-3xl">
                  {overlap.tagline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  Dual-track learners share a common decision spine—so product
                  intent and AI execution stay aligned.
                </p>
                <OverlapVenn />
              </div>

              <ul className="space-y-3">
                {overlap.items.map((item, i) => (
                  <li
                    key={item.label}
                    className="flex gap-3 rounded-2xl border border-overlap/25 bg-white/85 p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-overlap to-coral text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ivory">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-mist sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <Reveal className="mt-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-cpm/20 bg-cpm/10 px-4 py-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-cpm-deep">
                CPM alone
              </p>
              <p className="mt-2 text-sm text-mist">
                Best when product strategy and launch excellence are the gap.
              </p>
            </div>
            <div className="rounded-2xl border border-overlap/25 bg-overlap/15 px-4 py-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-overlap-deep">
                Together
              </p>
              <p className="mt-2 text-sm text-mist">
                Best when AI initiatives need strong product ownership.
              </p>
            </div>
            <div className="rounded-2xl border border-caipm/20 bg-caipm/10 px-4 py-4 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-caipm-deep">
                CAIPM alone
              </p>
              <p className="mt-2 text-sm text-mist">
                Best when AI delivery, risk, and value realisation are the gap.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
