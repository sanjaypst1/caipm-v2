import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { finalCta, programmeOutputs } from "@/content";

export function ProgrammeOutputs() {
  return (
    <section id="outputs" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Programme outputs"
            title="What the team will have by the end of Day 2"
            subtitle="Prompt packs and toolchain artefacts plus the four practical use-case outputs from the business request."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {programmeOutputs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.03}>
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
  return (
    <section id="cta" className="scroll-mt-24 pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-cpm/15 via-white to-caipm/15 p-8 md:p-12">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-caipm">
              {finalCta.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl text-ivory md:text-5xl">
              {finalCta.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">
              {finalCta.subtitle}
            </p>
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
