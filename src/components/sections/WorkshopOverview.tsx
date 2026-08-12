import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { overviewContent, useCasePriority } from "@/content";

export function WorkshopOverview() {
  return (
    <section id="overview" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow={overviewContent.eyebrow}
            title={overviewContent.title}
            subtitle={overviewContent.subtitle}
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <GlassCard>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-caipm">
                Who it is for
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                {overviewContent.whoFor}
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.1}>
            <GlassCard>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                What it solves
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                {overviewContent.solves}
              </p>
            </GlassCard>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <Reveal delay={0.08} className="lg:col-span-2">
            <GlassCard>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cpm-soft">
                What learners will practice
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {overviewContent.practice.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-line bg-ink-deep/40 px-4 py-3 text-sm leading-relaxed text-ivory/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.12}>
            <GlassCard className="h-full">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-overlap">
                Why two days
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {overviewContent.whyTwoDays}
              </p>
              <div className="mt-5 space-y-2">
                <p className="text-xs text-mist">Foundation</p>
                <p className="text-sm text-ivory">
                  {useCasePriority.foundation.join(" · ")}
                </p>
                <p className="pt-2 text-xs text-mist">Advanced</p>
                <p className="text-sm text-ivory">
                  {useCasePriority.advanced.join(" · ")}
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {overviewContent.outcomes.map((outcome) => (
              <GlassCard key={outcome} className="p-5">
                <p className="text-sm leading-relaxed text-ivory/90">{outcome}</p>
              </GlassCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
