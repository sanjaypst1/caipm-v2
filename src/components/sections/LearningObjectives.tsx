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
            title="What the two days are designed to achieve"
            subtitle="Rewritten from the client request into measurable workshop objectives—each tied to a lab and a tangible learner outcome."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {learningObjectives.map((obj, i) => (
            <Reveal key={obj.id} delay={i * 0.04}>
              <GlassCard className="flex h-full flex-col">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-caipm/30 bg-caipm/10 text-sm font-semibold text-caipm">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-xl leading-snug text-ivory">
                  {obj.objective}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  <span className="text-champagne">Why it matters · </span>
                  {obj.whyItMatters}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  <span className="text-cpm-soft">Related activity · </span>
                  {obj.relatedActivity}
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
