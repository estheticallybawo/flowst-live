import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { ClosingStatement } from "@/components/marketing/Primitives";

export const metadata: Metadata = { title: "Flowst Home | Learning that continues with you", description: "A personal adaptive learning experience that continues from your latest understanding." };

const chapters = [
  {
    id: "home-continuity",
    eyebrow: "A continuous learning thread",
    title: "Progress should travel with the learner.",
    copy: "Each session begins from what you last demonstrated, including what felt secure, what needed support, and which kind of prompt helped you move forward.",
    points: ["A visible Evidence Feed", "Meaningful badges tied to improvement", "Pacing that responds over time"],
  },
  {
    id: "home-experience",
    eyebrow: "The experience",
    title: "Active learning, one useful move at a time.",
    copy: "Flowst Home creates a calm sequence that asks you to remember, articulate, and use what you are learning.",
    steps: [
      { title: "Continue where you left off", copy: "Resume from the latest evidence of understanding instead of restarting a generic lesson." },
      { title: "Retrieve before rereading", copy: "Recall what you know, then strengthen the parts that need attention." },
      { title: "Explain it your way", copy: "Use text or voice to put the idea into your own words." },
      { title: "Apply it somewhere new", copy: "Try the concept in an unfamiliar situation so recognition becomes usable knowledge." },
      { title: "Get a hint, not the answer", copy: "Receive increasingly helpful prompts while keeping the thinking with you." },
      { title: "See progress that means something", copy: "The Evidence Feed and badges connect achievement to demonstrated improvement." },
    ],
  },
  {
    id: "home-boundaries",
    eyebrow: "Participation and privacy",
    title: "More ways in. Clearer boundaries around data.",
    copy: "Voice, text, visuals, pacing controls, and accessible interaction patterns make participation more flexible. Private academic evidence remains private and purposeful.",
    points: ["Choose text or voice", "Adjust pace without losing the thread", "Keep academic evidence private and purposeful"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function HomeLearningPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="home"
        productName="Flowst Home"
        title="Learning that"
        accent="continues with you."
        intro="Personal learning that remembers the thread, adapts to your evidence, and makes room for different ways to participate."
        image="/assets/products/flowst-home.png"
        imageAlt="A learner explaining an idea from home while a visual concept map and learning guide support the session"
        imageLabel="Understanding that continues"
        railEyebrow="Inside Home"
        railTitle="A personal thread, built around evidence."
        chapters={chapters}
      />

      <section className="home-demo marketing-container" aria-labelledby="home-demo-title">
        <div className="home-demo__copy">
          <p>Flowst Home in practice</p>
          <h2 id="home-demo-title">See a learning session unfold.</h2>
          <span>Watch the guided-learning demo, then explore the current experience for yourself.</span>

          <a href="https://youtu.be/YH18H2XXa6Q?si=QRbFy2oQaqVheEbd" target="_blank" rel="noreferrer">Open on YouTube</a>
        </div>
        <div className="home-demo__video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/YH18H2XXa6Q?rel=0"
            title="Flowst Home guided-learning demo"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <ClosingStatement title="Make the next learning session feel connected." copy="Try the current guided-learning demo or get notified as Flowst Home expands." source="useflowst.com/home-learning-closing" secondaryHref="/demo-access" secondaryLabel="Try the current learning demo" />
    </SiteShell>
  );
}