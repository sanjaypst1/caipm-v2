import { Hero } from "@/components/hero/Hero";
import { CaseStudyApproach } from "@/components/sections/CaseStudyApproach";
import { IndustryAdaptation } from "@/components/sections/IndustryAdaptation";
import { LearnerJourney } from "@/components/sections/LearnerJourney";
import { ProposalSnapshot } from "@/components/sections/ProposalSnapshot";
import { ScopingCallGuide } from "@/components/sections/ScopingCallGuide";
import {
  FinalScopingOutput,
  StakeholderValue,
} from "@/components/sections/StakeholderValue";
import { TopicCaseMapping } from "@/components/sections/TopicCaseMapping";
import { WalkthroughNarrative } from "@/components/sections/WalkthroughNarrative";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProposalSnapshot />
      <WalkthroughNarrative />
      <CaseStudyApproach />
      <IndustryAdaptation />
      <ScopingCallGuide />
      <TopicCaseMapping />
      <LearnerJourney />
      <StakeholderValue />
      <FinalScopingOutput />
    </>
  );
}
