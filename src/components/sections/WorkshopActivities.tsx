import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities } from "@/content";

export function WorkshopActivities() {
  return (
    <section id="activities" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Hands-on labs"
            title="Use cases converted into practical build sessions"
            subtitle="Each lab is designed so the trainer can demonstrate the use case practically with Copilot Studio and Rovo Studio Agents."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {activities.map((activity, i) => (
            <Reveal key={activity.id} delay={i * 0.04}>
              <GlassCard className="h-full">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl text-ivory">
                    {activity.name}
                  </h3>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-mist">
                    Day {activity.day}
                  </span>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-mist">
                    {activity.duration}
                  </span>
                  <span className="rounded-full border border-caipm/25 bg-caipm/10 px-2.5 py-1 text-[11px] text-caipm">
                    {activity.format}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {activity.objective}
                </p>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  Instructions
                </p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-ivory/90">
                  {activity.instructions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cpm-soft">
                  Debrief questions
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-mist">
                  {activity.debriefQuestions.map((q) => (
                    <li key={q}>· {q}</li>
                  ))}
                </ul>

                <p className="mt-5 rounded-xl border border-line bg-ink-deep/40 px-3.5 py-3 text-sm text-ivory">
                  <span className="text-caipm">Output · </span>
                  {activity.output}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
