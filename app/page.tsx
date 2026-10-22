import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow, LinkArrow, PageHero } from "@/components/marketing/Primitives";
import { UpcomingProducts } from "@/components/marketing/UpcomingProducts";
import { StudiosShowcase } from "@/components/studios/StudiosShowcase";

export const metadata: Metadata = {
  title: "Flowst | Learning experiences that adapt",
  description: "Personalized, immersive learning across Flowst School, Flowst Home, Flowst Canvas, and Flowst Projects."
};

const products = [
  {
    number: "01",
    eyebrow: "Flowst School",
    title: "Learning experiences that adapt.",
    copy: "Teachers shape the curriculum, review what students receive, and decide what happens next.",
    href: "/school",
    points: ["Teacher-governed", "Objective-led", "Evidence-informed"],
  },
  {
    number: "02",
    eyebrow: "Flowst Home",
    title: "Learning that continues with you.",
    copy: "Pick up from your latest understanding, then recall, explain, and apply what matters.",
    href: "/home-learning",
    points: ["Continuous context", "Hints before answers", "Visible progress"],
  },
  {
    number: "03",
    eyebrow: "Flowst Canvas",
    title: "Turn ideas into visual expression.",
    copy: "Create with Neo through drawing, diagrams, visual storytelling, and hands-on exploration.",
    href: "/games",
    points: ["Create visually", "Explore with Neo", "Keep work private"],
  },
  {
    number: "04",
    eyebrow: "Flowst Projects",
    title: "Learn by making.",
    copy: "Take on purposeful challenges and build physical or digital products with Nyles, one considered step at a time.",
    href: "/projects",
    points: ["Challenge-led", "Physical or digital", "Coming soon"],
  },
];

const agents = [
  { name: "Misu", role: "Prepares the path, saves learning experiences, guides learning path, Provides context handoff", image: "/assets/mascots/misu/avatar.png" },
  { name: "Kyla", role: "Builds clarity through text-based interaction using socratic-style questioning", image: "/assets/mascots/kyla/kyla-avatar.png" },
  { name: "Amina", role: "Teaches through voice conversation for Active recall and vocal reinforcements", image: "/assets/mascots/amina/avatar.png" },
  { name: "Neo", role: "Helps explore visual creativity on a digital canvas", image: "/assets/mascots/neo/avatar.png" },
  { name: "Nyles", role: "Builds ideas into practical physical or digital projects", image: "/assets/mascots/nyles/avatar.png" },
  { name: "Kai", role: "Assesses learning interaction, finds gaps and suggests improvement approach", image: "/assets/mascots/kai/avatar.png" },
];

const faqs = [
  ["What is Flowst?", "Flowst is four connected learning experiences: School, Home, Canvas, and Projects."],
  ["Does Flowst replace teachers?", "No. In Flowst School, teachers define objectives, review experiences, and retain authority over instructional decisions."],
  ["How does Flowst personalize learning?", "Flowst responds to observable evidence such as recall, explanation, application, and support needed, not fixed learning-style labels."],
];

export default function HomePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="School · Home · Canvas · Projects"
        title={<>Learning experiences <span className="home-hero__accent">that adapt.</span></>}
        intro="Personalized, immersive learning for the classroom, the home, visual expression, and purposeful physical or digital projects."
        source="useflowst.com/home"
        demo
        className="home-page-hero"
      >
        <div className="hero-learning-scene" aria-label="Six Flowst agents shaping one connected learning experience">
          <div className="hero-learning-scene__signal">
            <p><span aria-hidden="true" />Learning in motion</p>
            <strong>More ways<br />to make concepts click.</strong>
            <div aria-label="Connected Flowst experiences">
              <span>School</span>
              <span>Home</span>
              <span>Canvas</span>
              <span>Projects</span>
            </div>
          </div>
          <div className="hero-learning-scene__agents" aria-hidden="true">
            {agents.map((agent) => (
              <img
                className={`hero-scene-agent hero-scene-agent--${agent.name.toLowerCase()}`}
                src={agent.image}
                alt=""
                key={agent.name}
              />
            ))}
          </div>
      
        </div>
      </PageHero>

      <section id="use-cases" className="product-index marketing-container" aria-labelledby="product-index-title">
        <div className="section-lead">
          <Eyebrow>Four connected experiences</Eyebrow>
          <h2 id="product-index-title">Start where learning happens.</h2>
          <p>School, Home, Canvas, and Projects each support a distinct part of learning. Together, they keep purpose, progress, participation, and making connected.</p>
        </div>
        <div className="product-index__list">
          {products.map((product) => (
            <article className="product-index__item" key={product.href}>
              <span className="product-index__number">{product.number}</span>
              <div>
                <Eyebrow>{product.eyebrow}</Eyebrow>
                <h3>{product.title}</h3>
                <p>{product.copy}</p>
                <div className="product-index__meta">{product.points.map((point) => <span key={point}>{point}</span>)}</div>
              </div>
              <LinkArrow href={product.href}>Explore</LinkArrow>
            </article>
          ))}
        </div>
        <UpcomingProducts />
      </section>
      <section id="about-flowst" className="narrative-block marketing-container">
        <div className="section-lead">
          <Eyebrow>About Flowst</Eyebrow>
          <h2>Why we’re unique. Why Flowst. Why now.</h2>
          <p>Flowst connects School, Home, Canvas, and Projects through adaptive learning experiences grounded in evidence, strengthened by specialized agents, and shaped by human authority. It is the debut technology of <a href="https://silt-institute.com" target="_blank" rel="noreferrer">SILT</a>, a research-led interdisciplinary team dedicated to improving how people learn.</p>
          <LinkArrow href="/about#silt-institute">Explore Flowst and SILT</LinkArrow>
        </div>
      </section>
      <section id="intelligence" className="narrative-block marketing-container">
        <div className="section-lead">
          <Eyebrow>Six connected agents</Eyebrow>
          <h2>One responsibility each.</h2>
          <p>Misu, Kyla, Amina, Neo, Nyles, and Kai prepare, clarify, teach, visualize, build, and interpret without blurring their boundaries.</p>
          <LinkArrow href="/agents">Meet the agents</LinkArrow>
        </div>
        <div className="agent-sequence">
          {agents.map((agent) => (
            <Link href={`/agents/${agent.name.toLowerCase()}`} key={agent.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={agent.image} alt="" />
              <span>{agent.role}</span>
              <strong>{agent.name}</strong>
            </Link>
          ))}
        </div>
      </section>

      <StudiosShowcase />

      <section className="narrative-block marketing-container">
        <div className="section-lead">
          <Eyebrow>Evidence-based adaptation</Eyebrow>
          <h2>Responsive, without putting learners in boxes.</h2>
          <p>Flowst responds to what a learner recalls, explains, applies, and needs help with, not a permanent label about how they learn.</p>
          <LinkArrow href="/how-flowst-adapts">See how Flowst adapts</LinkArrow>
        </div>
        <div className="evidence-lines">
          <p><span>01</span>Recall over rereading</p>
          <p><span>02</span>Reasoning over guessing</p>
          <p><span>03</span>Useful feedback over a single score</p>
        </div>
      </section>

      <section id="support" className="narrative-block narrative-block--faq marketing-container">
        <div className="section-lead">
          <Eyebrow>Common questions</Eyebrow>
          <h2>A little clarity before you explore.</h2>
        </div>
        <div className="faq-preview">
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          <LinkArrow href="/support/faq">Read the full FAQ</LinkArrow>
        </div>
      </section>

      <ClosingStatement
        title="Flowst"
        copy="Join a growing community of learners using a specialized team of agents for personalized, immersive, and adaptive learning guidance, to understand more, retain more, and become more confident."
        source="useflowst.com/home-closing"
        secondaryHref="/demo-access"
        secondaryLabel="Try the current learning demo"
        secondaryFirst
      />
    </SiteShell>
  );
}
