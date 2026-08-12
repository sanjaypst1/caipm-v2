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

        <Reveal className="mt-10">
          <GlassCard hover={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-caipm">
              Training intent
            </p>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-mist md:text-base">
              {overviewContent.intent}
            </p>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-ivory/90">
              {overviewContent.foundationNote}
            </p>
          </GlassCard>
        </Reveal>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {overviewContent.daySplit.map((block) => (
            <Reveal key={block.day}>
              <GlassCard className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
                  {block.day} · {block.title}
                </p>
                <ul className="mt-4 space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-line bg-ink-deep/80 px-4 py-3 text-sm text-ivory"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <GlassCard hover={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cpm-deep">
              Tools & platforms in the curriculum
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {overviewContent.platforms.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs text-mist"
                >
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-mist">{useCasePriority.note}</p>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
