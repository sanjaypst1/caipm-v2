import { Hero } from "@/components/hero/Hero";
import { AgendaTimeline } from "@/components/sections/AgendaTimeline";
import { CourseSelector } from "@/components/sections/CourseSelector";
import { FinalCta, ProgrammeOutputs } from "@/components/sections/ProgrammeOutputs";
import { LearningObjectives } from "@/components/sections/LearningObjectives";
import { ToolsCurriculum } from "@/components/sections/ToolsCurriculum";
import { UseCases } from "@/components/sections/UseCases";
import { WorkshopActivities } from "@/components/sections/WorkshopActivities";
import { WorkshopOverview } from "@/components/sections/WorkshopOverview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CourseSelector />
      <WorkshopOverview />
      <ToolsCurriculum />
      <UseCases />
      <LearningObjectives />
      <AgendaTimeline />
      <WorkshopActivities />
      <ProgrammeOutputs />
      <FinalCta />
    </>
  );
}
