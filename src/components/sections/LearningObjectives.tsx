import { Reveal } from "@/components/animations/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { learningObjectives } from "@/content";

export function LearningObjectives() {
  return (
    <section id="objectives" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Learning objectives"
            title="What learners will be able to demonstrate"
            subtitle="Each objective maps 1:1 to a use case from the business request and is practised in a hands-on lab."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {learningObjectives.map((obj, i) => (
            <Reveal key={obj.id} delay={i * 0.04}>
              <GlassCard className="flex h-full flex-col">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-caipm/30 bg-caipm/10 text-sm font-semibold text-caipm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  {obj.sourceUseCase}
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug text-ivory">
                  {obj.objective}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  <span className="text-cpm-soft">Practice · </span>
                  {obj.practice}
                </p>
                <p className="mt-auto pt-4 text-sm leading-relaxed text-ivory/85">
                  <span className="text-caipm">Expected outcome · </span>
                  {obj.expectedOutcome}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
