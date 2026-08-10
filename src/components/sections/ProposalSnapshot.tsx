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
            eyebrow="Overview"
            title={p.title}
            subtitle={p.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {p.programs.map((program, i) => (
            <Reveal key={program.code} delay={0.08 * i}>
              <GlassCard className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  {program.code}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ivory">
                  {program.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {program.focus}
                </p>
                <p className="mt-5 text-xs text-mist">
                  {program.modules} modules · {program.workshops} workshops ·{" "}
                  {program.caseStudies} case studies
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {p.themes.map((theme, i) => (
            <Reveal key={theme.title} delay={0.04 * i}>
              <GlassCard className="h-full">
                <h4 className="font-display text-lg text-ivory">{theme.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {theme.text}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <GlassCard hover={false}>
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mist">
                  Who it is for
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                  {p.audience}
                </p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  The problem we solve
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
                  {p.businessProblem}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  Outcomes
                </p>
                <ul className="mt-3 space-y-2">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-sm text-mist">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal className="mt-8">
          <GlassCard
            hover={false}
            className="bg-gradient-to-br from-champagne/10 via-white/70 to-teal-mist/10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-mist">
              {p.pspoBridge.title}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist md:text-base">
              {p.pspoBridge.text}
            </p>
            <a
              href={p.pspoBridge.linkHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-semibold text-champagne hover:text-champagne-soft"
            >
              {p.pspoBridge.linkLabel} →
            </a>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
