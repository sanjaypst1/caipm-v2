import { Hero } from "@/components/hero/Hero";
import { AgendaTimeline } from "@/components/sections/AgendaTimeline";
import { CaseStudyEngine } from "@/components/sections/CaseStudyEngine";
import { IndustryAdaptation } from "@/components/sections/IndustryAdaptation";
import { LearningObjectives } from "@/components/sections/LearningObjectives";
import { ScopingCallGuide } from "@/components/sections/ScopingCallGuide";
import {
  FinalCta,
  FinalDeliverables,
  StakeholderValue,
} from "@/components/sections/StakeholderValue";
import { WorkshopActivities } from "@/components/sections/WorkshopActivities";
import { WorkshopOverview } from "@/components/sections/WorkshopOverview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkshopOverview />
      <LearningObjectives />
      <AgendaTimeline />
      <CaseStudyEngine />
      <IndustryAdaptation />
      <WorkshopActivities />
      <ScopingCallGuide />
      <StakeholderValue />
      <FinalDeliverables />
      <FinalCta />
    </>
  );
}
