import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  deliverables,
  finalCta,
  stakeholderValue,
  workshopOutputs,
} from "@/content";

export function StakeholderValue() {
  return (
    <section id="value" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Stakeholder value"
            title="Why each audience cares"
            subtitle="A single workshop story that works for Sales conversations, SME validation, sponsor confidence, and learner outcomes."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stakeholderValue.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.03}>
              <GlassCard className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-caipm">
                  {item.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{item.value}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalDeliverables() {
  return (
    <section id="deliverables" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Final deliverables"
            title="What the client receives"
            subtitle="Design assets and workshop artefacts—ready for facilitation, participant use, and post-workshop adoption."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {deliverables.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.03}>
              <GlassCard className="h-full">
                <h3 className="font-display text-lg text-ivory">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {item.detail}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <GlassCard hover={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              End-of-workshop learner outputs
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {workshopOutputs.map((o) => (
                <li
                  key={o}
                  className="rounded-xl border border-line bg-ink-deep/40 px-3.5 py-2.5 text-sm text-ivory/90"
                >
                  {o}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="cta" className="scroll-mt-24 pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-cpm/20 via-ink-elevated to-caipm/15 p-8 md:p-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-caipm">
              {finalCta.eyebrow}
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl text-ivory md:text-5xl">
              {finalCta.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">
              {finalCta.subtitle}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {finalCta.steps.map((step, i) => (
                <li
                  key={step}
                  className="rounded-2xl border border-line bg-ink/40 px-4 py-4 text-sm text-ivory"
                >
                  <span className="text-champagne">{String(i + 1).padStart(2, "0")} · </span>
                  {step}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={finalCta.primary.href}>{finalCta.primary.label}</Button>
              <Button href={finalCta.secondary.href} variant="secondary">
                {finalCta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
