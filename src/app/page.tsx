import { Hero } from "@/components/hero/Hero";
import { CaseStudyApproach } from "@/components/sections/CaseStudyApproach";
import { IndustryAdaptation } from "@/components/sections/IndustryAdaptation";
import { LearnerJourney } from "@/components/sections/LearnerJourney";
import { LearningApproach } from "@/components/sections/LearningApproach";
import { ProgrammeInfographic } from "@/components/sections/ProgrammeInfographic";
import { ProposalSnapshot } from "@/components/sections/ProposalSnapshot";
import {
  ProgrammeOutcomes,
  StakeholderValue,
} from "@/components/sections/StakeholderValue";
import { TopicCaseMapping } from "@/components/sections/TopicCaseMapping";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProposalSnapshot />
      <ProgrammeInfographic />
      <LearningApproach />
      <TopicCaseMapping />
      <CaseStudyApproach />
      <IndustryAdaptation />
      <LearnerJourney />
      <StakeholderValue />
      <ProgrammeOutcomes />
    </>
  );
}
