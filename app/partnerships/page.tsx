import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SiteShell } from "@/components/marketing/SiteShell";
import { Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "Partner with Flowst | Build thoughtful learning experiences together",
  description: "Explore partnerships with Flowst for educators, communities, investors, engineers, institutions, and research organizations.",
};

const partnerPaths = [
  {
    id: "educators",
    name: "Educators",
    copy: "Shape Flowst around the realities of teaching, feedback, and different ways of learning.",
    opportunities: ["Co-design lessons and learning activities", "Test personalized feedback in real classrooms", "Define useful, teacher-governed insights"],
  },
  {
    id: "communities",
    name: "Community leaders & venue owners",
    copy: "Create welcoming places where young people can learn, play, and build confidence together.",
    opportunities: ["Host facilitated learning sessions", "Pilot collaborative Flowst Games", "Adapt experiences to local needs and interests"],
  },
  {
    id: "investors",
    name: "Investors & VCs",
    copy: "Support the careful development of learning technology designed around agency, inclusion, and responsible growth.",
    opportunities: ["Fund product and research milestones", "Strengthen education and impact strategy", "Build sustainable routes to adoption"],
  },
  {
    id: "builders",
    name: "Engineers & builders",
    copy: "Work with us on the systems that make adaptive, accessible learning dependable in practice.",
    opportunities: ["Develop learning and agent interactions", "Improve accessibility and privacy infrastructure", "Prototype tools for schools, homes, and communities"],
  },
  {
    id: "institutions",
    name: "Institutions & research organizations",
    copy: "Study, evaluate, and strengthen how Flowst supports learning across different settings and learner needs.",
    opportunities: ["Design evidence-led pilots", "Evaluate learning and participation outcomes", "Explore curriculum, accessibility, and responsible AI"],
  },
] as const;

const reasons = [
  { title: "Shape the foundations", copy: "Flowst is still at a stage where thoughtful partners can influence the product, evidence model, and safeguards, not simply adopt a finished system." },
  { title: "Test across real contexts", copy: "Learning changes between classrooms, homes, and community spaces. Partnerships help us understand what should adapt and what must remain consistent." },
  { title: "Build evidence before scale", copy: "We want product decisions, personalized feedback, and learner support to be grounded in careful evaluation, privacy, and human oversight." },
] as const;

const questions = [
  { question: "Is Flowst currently open to partnerships?", answer: "Yes. We are still early, so we are focusing on thoughtful, well-scoped partnerships where there is a clear benefit for learners, educators, or the communities they belong to." },
  { question: "What kinds of partnerships are you exploring?", answer: "We are open to co-design and pilot programs, educator collaboration, community learning initiatives, research, technical contributions, institutional support, and aligned investment conversations." },
  { question: "Can a school or community organization work with Flowst?", answer: "Yes. We welcome conversations with schools, educators, and community leaders interested in testing or shaping Flowst in a real learning setting. We will agree on scope, responsibilities, safeguarding, and success measures before anything begins." },
  { question: "Can engineers or technical specialists contribute?", answer: "Potentially. We are interested in people who care about learning, accessibility, responsible AI, privacy, and thoughtful product development. Tell us about your expertise and the contribution you have in mind." },
  { question: "Do you speak with investors and institutions?", answer: "Yes. We welcome conversations with investors, funders, researchers, and institutions that share a long-term commitment to inclusive learning. A conversation does not imply an active funding round or formal partnership; it is a chance to explore alignment." },
] as const;

export default function PartnershipsPage() {
  return (
    <SiteShell>
      <section className="partnership-hero marketing-container">
        <div className="partnership-hero__copy">
          <h1>Built with the people <strong>learning depends on.</strong></h1>
          <p>Flowst partners with educators, community leaders, institutions, engineers, and aligned investors to develop learning experiences that are useful, inclusive, and grounded in real settings.</p>
          <div className="marketing-actions">
            <Button variant="accent" href="/support/contact?reason=partnership">Start a partnership conversation</Button>
            <Button variant="ghost" href="#partnership-paths">Explore ways to partner</Button>
          </div>
        </div>
        <nav className="partnership-hero__index" aria-label="Partnership paths">
          {partnerPaths.map((path, index) => (
            <a href={`#${path.id}`} key={path.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{path.name}</strong>
            </a>
          ))}
        </nav>
      </section>

      <section className="partnership-paths marketing-container" id="partnership-paths" aria-labelledby="partnership-paths-title">
        <aside className="partnership-paths__rail">
          <Eyebrow>Ways to partner</Eyebrow>
          <h2 id="partnership-paths-title">Partners can help shape Flowst in different ways.</h2>
          <ol>
            {partnerPaths.map((path, index) => (
              <li key={path.id}><a href={`#${path.id}`} aria-label={`Jump to ${path.name}`}>{String(index + 1).padStart(2, "0")}</a></li>
            ))}
          </ol>
        </aside>
        <div className="partnership-paths__list">
          {partnerPaths.map((path, index) => (
            <article className="partnership-path" id={path.id} key={path.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{path.name}</h3>
              <p>{path.copy}</p>
              <ul>{path.opportunities.map((opportunity) => <li key={opportunity}>{opportunity}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="partnership-reasons marketing-container" aria-labelledby="partnership-reasons-title">
        <Eyebrow>Why partner now</Eyebrow>
        <h2 id="partnership-reasons-title">Early partners can influence the product, evidence model, and safeguards.</h2>
        <div className="partnership-reasons__grid">
          {reasons.map((reason, index) => (
            <article key={reason.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{reason.title}</h3><p>{reason.copy}</p></article>
          ))}
        </div>
      </section>

      <section className="partnership-faq marketing-container" aria-labelledby="partnership-faq-title">
        <div className="partnership-faq__lead">
          <Eyebrow>Common questions</Eyebrow>
          <h2 id="partnership-faq-title">A useful partnership starts with clear expectations.</h2>
          <p>Flowst is early. We define the scope, responsibilities, and expected benefit of each collaboration before it begins.</p>
        </div>
        <div className="partnership-faq__questions">
          {questions.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
        </div>
      </section>

      <section className="partnership-closing marketing-container">
        <p>If you teach, build, fund, research, or lead a community, tell us what you want to work on with Flowst.</p>
        <h2>Talk with us about a partnership.</h2>
        <Button variant="accent" href="/support/contact?reason=partnership">Start a partnership conversation</Button>
      </section>
    </SiteShell>
  );
}