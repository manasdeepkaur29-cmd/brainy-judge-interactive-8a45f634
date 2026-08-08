import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { BrainSequence } from "@/components/BrainSequence";
import { CurriculumExplorer } from "@/components/CurriculumExplorer";
import { InterviewDemo } from "@/components/InterviewDemo";
import { SiteFooter } from "@/components/SiteFooter";

const title = "InterviewX — AI Interview Agent for AI Cohort graduates";
const description =
  "InterviewX runs grounded, multi-turn technical interviews from a candidate's real 31-day mission history, then issues a scorecard of strengths, gaps and next steps.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main id="top">
      <SiteNav />
      <Hero />
      <BrainSequence />
      <CurriculumExplorer />
      <InterviewDemo />
      <SiteFooter />
    </main>
  );
}
