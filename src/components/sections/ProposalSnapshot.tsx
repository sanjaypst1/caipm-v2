import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { proposalSnapshot } from "@/content/site";

export function ProposalSnapshot() {
  const p = proposalSnapshot;

  return (
    <section id="snapshot" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="01 · Proposal Snapshot"
            title={p.title}
            subtitle={p.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {p.programs.map((program, i) => (
            <Reveal key={program.code} delay={0.08 * i}>
              <GlassCard className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                      {program.code}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-ivory">
                      {program.name}
                    </h3>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-right text-xs text-mist">
                    <p>{program.modules} modules</p>
                    <p>{program.workshops} workshops</p>
                    <p>{program.caseStudies} case studies</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-mist">
                  {program.focus}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {p.themes.map((theme, i) => (
            <Reveal key={theme.title} delay={0.05 * i}>
              <GlassCard className="h-full">
                <h4 className="font-display text-lg text-ivory">{theme.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {theme.text}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <GlassCard className="h-full lg:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mist">
                Target audience
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">{p.audience}</p>
            </GlassCard>
          </Reveal>
          <Reveal delay={0.08}>
            <GlassCard className="h-full lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mist">
                Business problem
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                {p.businessProblem}
              </p>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <GlassCard>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  Expected learner outcomes
                </p>
                <ul className="mt-4 space-y-3">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-sm text-mist">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  Delivery style
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {p.delivery.style}
                </p>
                <ul className="mt-4 space-y-2">
                  {p.delivery.formatOptions.map((f) => (
                    <li
                      key={f}
                      className="rounded-lg border border-white/10 bg-ink/40 px-3 py-2 text-sm text-mist"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-mist/80">
                  {p.delivery.note}
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
