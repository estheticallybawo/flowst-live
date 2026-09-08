import type { Metadata } from "next";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { ClosingStatement } from "@/components/marketing/Primitives";
import { SiteShell } from "@/components/marketing/SiteShell";

export const metadata: Metadata = {
  title: "How Flowst adapts | Evidence, not labels",
  description: "How Flowst uses active learning evidence, personalized feedback, accessibility, and responsible AI to shape useful next steps.",
};

const chapters = [
  {
    id: "active-learning",
    eyebrow: "Active learning",
    title: "Understanding becomes visible through action.",
    copy: "Rereading can feel fluent without showing what will remain. Flowst makes space for active recall, self-explanation, guided reasoning, and application in unfamiliar situations.",
    points: ["Retrieve before reviewing", "Explain in your own words", "Reason through a new example"],
  },
  {
    id: "personalized-feedback",
    eyebrow: "Personalized feedback",
    title: "Feedback that makes the next step clear.",
    copy: "Flowst turns observable evidence from a learner's answers, explanations, revisions, and choices into timely, specific feedback. It shows what is secure, identifies what remains unclear, and explains what to try next, without reducing the learner to a score or label.",
    points: ["Reinforce demonstrated understanding", "Name the specific gap or misconception", "Suggest what to revisit, explain differently, or try next"],
  },
  {
    id: "guided-support",
    eyebrow: "Guided support",
    title: "Help should preserve the thinking.",
    copy: "Hints can become more specific as needed, but the goal is to keep the meaningful cognitive work with the learner instead of immediately exposing the answer.",
    steps: [
      { title: "Prompt", copy: "Begin with a light invitation that keeps the learner moving." },
      { title: "Cue", copy: "Respond to the attempt with a more focused signal." },
      { title: "Scaffold", copy: "Break the difficult part into a manageable next move." },
      { title: "Explain", copy: "Reveal more only when it will genuinely support understanding." },
    ],
  },
  {
    id: "neuroinclusive-participation",
    eyebrow: "Neuroinclusive participation",
    title: "Adapt the doorway, not the learner's identity.",
    copy: "Flexible pace, text, voice, visual interaction, reduced distraction, and clear feedback offer more ways to participate. These options remain choices, not diagnostic labels.",
    points: ["Multiple ways to respond", "Clear and adjustable pacing", "Accessible, lower-pressure interaction"],
  },
  {
    id: "continuity",
    eyebrow: "Continuity",
    title: "Feedback should improve the next experience.",
    copy: "Evidence and feedback can carry forward so the next session starts with relevant context. Flowst keeps this continuity bounded by purpose, privacy, and the authority appropriate to School, Home, or Canvas.",
    points: ["Use only the context the next experience needs", "Keep academic evidence private", "Preserve human authority for consequential choices"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function AdaptationPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="adaptation"
        productName="How Flowst adapts"
        title="Evidence, not labels."
        accent="Adapt what happens next."
        intro="Flowst adapts questions, support, and feedback to what a learner shows in the moment and across time, without fixing them inside a learning-style category."
        railEyebrow="How Flowst adapts"
        railTitle="Each signal should make the next experience more useful."
        chapters={chapters}
      />

      <ClosingStatement
        title="Adaptive learning should remain understandable."
        copy="Explore the six agent roles that turn trusted context, ideas, and learning activity into a connected experience."
        source="useflowst.com/adaptation"
        secondaryHref="/agents"
        secondaryLabel="Meet the agents"
      />
    </SiteShell>
  );
}