import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { ClosingStatement } from "@/components/marketing/Primitives";

export const metadata: Metadata = { title: "Flowst Canvas | Artistic expression with Neo", description: "Explore ideas through drawing, diagrams, visual storytelling, and artistic expression with Neo." };

const chapters = [
  {
    id: "canvas-expression",
    eyebrow: "A space for expression",
    title: "Show what an idea looks and feels like.",
    copy: "Flowst Canvas gives learners room to draw, arrange, annotate, imagine, and express their understanding with Neo as a visual creative guide.",
    points: ["Draw and annotate ideas", "Turn concepts into visual stories", "Express understanding beyond words"],
  },
  {
    id: "canvas-experience",
    eyebrow: "Creating with Neo",
    title: "Start with curiosity. Make understanding visible.",
    copy: "Neo helps transform an objective or open-ended idea into a visual experience without taking creative ownership away from the learner.",
    steps: [
      { title: "Bring an idea", copy: "Begin with a lesson, question, feeling, story, or concept worth exploring." },
      { title: "Choose a form", copy: "Work through drawing, diagrams, visual comparison, spatial composition, or storytelling." },
      { title: "Create with Neo", copy: "Use prompts, references, and interactive guidance to develop the idea in your own direction." },
      { title: "Explain your choices", copy: "Reflect on what the visual communicates and how it connects to the original idea." },
      { title: "Keep building", copy: "Revise, extend, or carry the creation into another learning experience." },
    ],
  },
  {
    id: "canvas-boundaries",
    eyebrow: "Creative agency and privacy",
    title: "The learner remains the creator.",
    copy: "Neo supports exploration without claiming authorship or turning creative work into a public performance. Canvas creations remain private by default and are shared only through intentional, consent-aware experiences.",
    points: ["Learner-led creative choices", "Private by default", "Purposeful and consent-aware sharing"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function CanvasPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="games"
        productName="Flowst Canvas"
        title="Turn ideas into"
        accent="artistic expression."
        intro="A visual learning space where learners draw, imagine, explain, and create with Neo."
        image="/assets/products/flowst-games.png"
        imageAlt="Learners exploring an idea through visual expression with Neo"
        imageLabel="Ideas become visible"
        railEyebrow="Inside Canvas"
        railTitle="Creative freedom. Learning purpose."
        chapters={chapters}
      />

      <ClosingStatement title="Create with Flowst Canvas." copy="Educators, families, artists, and community partners can help us shape meaningful spaces for visual learning and expression." source="useflowst.com/canvas-closing" secondaryHref="/support/contact?reason=partnership" secondaryLabel="Discuss a Canvas partnership" />
    </SiteShell>
  );
}