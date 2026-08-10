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
            eyebrow="08 · Stakeholder Value"
            title={stakeholderValue.title}
            subtitle={stakeholderValue.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stakeholderValue.groups.map((group, i) => (
            <Reveal key={group.audience} delay={0.04 * i}>
              <GlassCard className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  {group.audience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {group.value}
                </p>
                <p className="mt-5 rounded-lg border border-white/10 bg-ink/40 px-3 py-2 text-xs leading-relaxed text-teal-mist">
                  Proof point: {group.proof}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalScopingOutput() {
  return (
    <section id="output" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="09 · Final Scoping Output"
            title={finalOutputs.title}
            subtitle={finalOutputs.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {finalOutputs.items.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <GlassCard className="h-full">
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-teal-mist/40 text-xs text-teal-mist">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <GlassCard
            hover={false}
            className="bg-gradient-to-br from-champagne/10 via-white/[0.03] to-teal-mist/10"
          >
            <p className="font-display text-2xl text-ivory md:text-3xl">
              Close the call by confirming owners, timelines, and the first SME
              interview.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mist md:text-base">
              A strong scoping conversation ends with a shared picture of the
              learning outcomes, the industry case world, and the path from
              curriculum to customised delivery—not a vague agreement to
              “follow up.”
            </p>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
