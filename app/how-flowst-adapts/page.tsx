import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { Chapter, ClosingStatement, PageHero, PointList, VisualPanel } from "@/components/marketing/Primitives";

export const metadata: Metadata = { title: "How Flowst adapts | Evidence, not labels", description: "How Flowst uses active learning evidence, personalized feedback, accessibility, and responsible AI to shape useful next steps." };

export default function AdaptationPage() {
  return <SiteShell>
    <PageHero eyebrow="How Flowst adapts" title="Evidence, not labels." intro="Flowst adapts questions, support, and feedback to what a learner shows in the moment and across time, without fixing them inside a learning-style category.">
      <VisualPanel label="Observable evidence" title="What happened, and what helps next, is more useful than a label." items={["What is secure?", "What remains unclear?", "What should happen next?"]} tone="mint" />
    </PageHero>
    <Chapter eyebrow="Active learning" title="Understanding becomes visible through action." copy="Rereading can feel fluent without showing what will remain. Flowst makes space for active recall, self-explanation, guided reasoning, and application in unfamiliar situations.">
      <PointList items={["Retrieve before reviewing", "Explain in your own words", "Reason through a new example"]} />
    </Chapter>
    <Chapter eyebrow="Personalized feedback" title="Feedback that makes the next step clear." copy="Flowst turns observable evidence from a learner's answers, explanations, revisions, and choices into timely, specific feedback. It shows what is secure, identifies what remains unclear, and explains what to try next, without reducing the learner to a score or label.">
      <PointList items={["Reinforce demonstrated understanding", "Name the specific gap or misconception", "Suggest what to revisit, explain differently, or try next"]} />
    </Chapter>
    <Chapter eyebrow="Guided support" title="Help should preserve the thinking." copy="Hints can become more specific as needed, but the goal is to keep the meaningful cognitive work with the learner instead of immediately exposing the answer." reverse>
      <VisualPanel label="A hint ladder" title="Prompt → cue → scaffold → explanation" items={["Start lightly", "Respond to the attempt", "Reveal only when useful"]} tone="amber" />
    </Chapter>
    <Chapter eyebrow="Neuroinclusive participation" title="Adapt the doorway, not the learner's identity." copy="Flexible pace, text, voice, visual interaction, reduced distraction, and clear feedback offer more ways to participate. These options remain choices, not diagnostic labels.">
      <PointList items={["Multiple ways to respond", "Clear and adjustable pacing", "Accessible, lower-pressure interaction"]} />
    </Chapter>
    <Chapter eyebrow="Continuity" title="Feedback should improve the next experience." copy="Evidence and feedback can carry forward so the next session starts with relevant context. Flowst keeps this continuity bounded by purpose, privacy, and the authority appropriate to School, Home, or Games.">
      <VisualPanel label="Responsible adaptation" title="Useful context with clear boundaries." items={["Minimum necessary data", "Private academic evidence", "Human authority for consequential choices"]} tone="mint" />
    </Chapter>
    <ClosingStatement title="Adaptive learning should remain understandable." copy="Explore the five agent roles that turn trusted context and learning activity into a connected experience." source="useflowst.com/adaptation" secondaryHref="/agents" secondaryLabel="Meet the agents" />
  </SiteShell>;
}