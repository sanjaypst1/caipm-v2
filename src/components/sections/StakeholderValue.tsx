import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { finalOutputs, stakeholderValue } from "@/content/journey";

export function StakeholderValue() {
  return (
    <section id="value" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Value"
            title={stakeholderValue.title}
            subtitle={stakeholderValue.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {stakeholderValue.groups.map((group, i) => {
            const tones = [
              "border-cpm/20 bg-cpm/10",
              "border-caipm/20 bg-caipm/10",
              "border-overlap/25 bg-overlap/10",
              "border-coral/20 bg-coral/10",
            ];
            return (
            <Reveal key={group.audience} delay={0.04 * i}>
              <GlassCard className={`h-full ${tones[i % tones.length]}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  {group.audience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {group.value}
                </p>
                <p className="mt-5 rounded-lg border border-line bg-white/75 px-3 py-2 text-xs leading-relaxed text-teal-mist">
                  {group.proof}
                </p>
              </GlassCard>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProgrammeOutcomes() {
  return (
    <section id="outcomes" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Outcomes"
            title={finalOutputs.title}
            subtitle={finalOutputs.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {finalOutputs.items.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <GlassCard className="h-full">
                <span className="text-xs font-semibold text-teal-mist">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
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
