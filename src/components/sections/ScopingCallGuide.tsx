import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { scopingGuide, talkTrack } from "@/content";

export function ScopingCallGuide() {
  return (
    <section id="scoping" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Scoping call guide"
            title="Use this microsite live with Sales, SMEs, and sponsors"
            subtitle="Explain the workshop confidently, ask the right questions, and leave the call with clear design decisions."
          />
        </Reveal>

        <Reveal className="mt-10">
          <GlassCard hover={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-champagne">
              {talkTrack.title}
            </p>
            <div className="mt-4 space-y-3">
              {talkTrack.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-mist md:text-base">
                  {p}
                </p>
              ))}
            </div>
          </GlassCard>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <QuestionCard
              title="What to explain to Sales"
              items={scopingGuide.salesExplain}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <QuestionCard title="What to ask Sales" items={scopingGuide.salesAsk} />
          </Reveal>
          <Reveal delay={0.08}>
            <QuestionCard title="What to ask SMEs" items={scopingGuide.smeAsk} />
          </Reveal>
          <Reveal delay={0.1}>
            <QuestionCard
              title="What to validate with client stakeholders"
              items={scopingGuide.clientValidate}
            />
          </Reveal>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Reveal>
            <QuestionCard
              title="Decisions needed before final design"
              items={scopingGuide.decisionsNeeded}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <QuestionCard
              title="Inputs required"
              items={scopingGuide.inputsBeforeDesign}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function QuestionCard({ title, items }: { title: string; items: string[] }) {
  return (
    <GlassCard className="h-full">
      <h3 className="font-display text-xl text-ivory">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-line bg-ink-deep/35 px-3.5 py-2.5 text-sm leading-relaxed text-mist"
          >
            {item}
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
