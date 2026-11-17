import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import {
  ClosingStatement,
  Eyebrow,
  LinkArrow,
  PageHero,
} from "@/components/marketing/Primitives";
import { StudiosShowcase } from "@/components/studios/StudiosShowcase";
import { BetaButton } from "@/components/marketing/Actions";
import { Button } from "@/components/ui/Button";
import { ArticleList } from "@/components/marketing/ArticleList";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Flowst | Learning experiences that adapt",
  description:
    "Flowst gives young people a dedicated space to explore their curiosity, build understanding, around the communities necessary for their development",
};

const agents = [
  {
    name: "Misu",
    role: "Prepares your learning path",
    image: "/assets/mascots/misu/avatar.png",
  },
  {
    name: "Kyla",
    role: "Helps clarify difficult ideas",
    image: "/assets/mascots/kyla/kyla-avatar.png",
  },
  {
    name: "Amina",
    role: "Guides conversation and explanation",
    image: "/assets/mascots/amina/avatar.png",
  },
  {
    name: "Neo",
    role: "Supports visual exploration",
    image: "/assets/mascots/neo/avatar.png",
  },
  {
    name: "Nyles",
    role: "Guides physical and digital projects",
    image: "/assets/mascots/nyles/avatar.png",
  },
  {
    name: "Kai",
    role: "Reviews learning activity and suggests what to revisit",
    image: "/assets/mascots/kai/avatar.png",
  },
];

const audiences = [
  {
    label: "For young people",
    title: "Follow a question further.",
    copy: "Follow questions wherever they lead, and find people who want to explore with you.",
  },
  {
    label: "For educators",
    title: "See how students think.",
    copy: "See the reasoning behind an answer—while keeping full authority over learning.",
  },
  {
    label: "For parents",
    title: "Stay in the loop.",
    copy: "Stay close to what sparks their interest beyond the school day.",
  },
];

const differences = [
  "Recall and explanation: Describe ideas in your own words to uncover what is missing.",
  "Application and reasoning: Put concepts to the test in new situations and defend your choices.",
  "Growing independence: Learn to recognize needed support and direct your next steps.",
];

const aboutPreviews = [
  {
    tag: "The Flowst Experience",
    title: "Versatile Generalists",
    copy: "Preparing young minds to connect ideas across disciplines, not just memorize answers.",
    href: "/about#the-flowst-experience",
  },
  {
    tag: "Conviction",
    title: "Seven Core Beliefs",
    copy: "Why adaptation should never label a learner, and why teachers always hold authority.",
    href: "/about#about-beliefs-title",
  },
  {
    tag: "Origin",
    title: "Built by a Teacher",
    copy: "Created from classroom reality to turn curious questions into lasting understanding.",
    href: "/about#founder",
  },
];


const faqs = [
  [
    "What is Flowst?",
    "A dedicated learning platform and community for young people to explore their curiosity, build understanding, and learn with others.",
  ],
  [
    "How does Flowst support teachers?",
    "Teachers define objectives, review experiences, and retain authority over instructional decisions while using our agents to help enhance classroom activities",
  ],
  [
    "Who is Flowst for?",
    "Young people following their interests, educators seeking insight into student thinking, and parents supporting learning beyond school. Parents and educators belong here as learners, too.",
  ],
];

export default function HomePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Learning in Motion"
        title={
          <>
            Learning experiences{" "}
            <span className="home-hero__accent">that adapt.</span>
          </>
        }
        intro="Flowst gives young people a dedicated space to explore their curiosity, build understanding, around the communities necessary for their development"
        source="useflowst.com/home"
        className="home-page-hero"
      >
        <div
          className="hero-learning-scene"
          aria-label="Six Flowst agents shaping one connected learning experience"
        >
          <div className="hero-learning-scene__signal">
            <p>
              <span aria-hidden="true" />
              Learning in motion
            </p>
            <strong>
              More ways
              <br />
              to make concepts click.
            </strong>
            <div aria-label="More ways to learn">
              <span>Explain</span>
              <span>Connect</span>
              <span>Explore</span>
              <span>Create</span>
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

      <section
        id="use-cases"
        className="product-index marketing-container"
        aria-labelledby="audience-title"
      >
        <div className="section-lead">
          <Eyebrow>Who Flowst is for</Eyebrow>
          <h2 id="audience-title">For the curious.</h2>
          <p>
            Built for questions that don’t fit on a test—and the people who ask them.
          </p>
        </div>
        <div className="product-index__list">
          {audiences.map((audience, index) => (
            <article className="product-index__item" key={audience.label}>
              <span className="product-index__number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <Eyebrow>{audience.label}</Eyebrow>
                <h3>{audience.title}</h3>
                <p>{audience.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        id="about-flowst"
        className="narrative-block marketing-container"
      >
        <div className="section-lead">
          <Eyebrow>About Flowst</Eyebrow>
          <h2>Why we’re building Flowst.</h2>
          <p>
            Flowst gives young people safe ways to strengthen their judgment, explore their curiosity, and build understanding with others.
          </p>
        </div>

        <div className="about-preview-grid">
          {aboutPreviews.map((preview) => (
            <Link
              href={preview.href}
              className="about-preview-card"
              key={preview.title}
            >
              <span className="about-preview-card__tag">{preview.tag}</span>
              <h3>{preview.title}</h3>
              <p>{preview.copy}</p>
              <span className="about-preview-card__cta">
                Explore <span>→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="about-invite-actions">
          <LinkArrow href="/about">
            Explore the full story and beliefs
          </LinkArrow>
        </div>
      </section>
      <section
        id="intelligence"
        className="narrative-block marketing-container"
      >
        <span id="how-learning-works" aria-hidden="true" />
        <span id="agent-workspaces" aria-hidden="true" />
        <div className="section-lead">
          <Eyebrow>Why Flowst is different</Eyebrow>
          <h2>Learning that makes growth visible.</h2>
          <p>
            Progress shouldn’t be a mystery or a score in a box. We want progress to be visible in what a learner can do.
          </p>
          <LinkArrow href="/how-flowst-adapts">Read our approach to learning</LinkArrow>
        </div>
        <div className="evidence-lines">
          {differences.map((difference, index) => (
            <p key={difference}><span>{String(index + 1).padStart(2, "0")}</span>{difference}</p>
          ))}
        </div>
      </section>

      <StudiosShowcase />

      <section id="community" className="narrative-block marketing-container">
        <div className="section-lead">
  
          <h2>Curiosity needs company.</h2>
          <p>
           For young people to safely explore the depths of their intellectual curiosity they need the support of the people necessary for their development and discoveries. Flowst is that community where educators, and parents help shapes the next generation of builders, thinkers, and creators.
          </p>
          <div className="marketing-actions">
            <BetaButton source="useflowst.com/home-community-beta" />
            <Button href="/partnerships">Partner with Flowst</Button>
          </div>
        </div>
      </section>

      {ARTICLES.length > 0 && (
        <section id="articles" className="home-journal marketing-container" aria-labelledby="home-journal-title">
          <div className="home-journal__intro">
            <h2 id="home-journal-title">Articles &amp; <span className="journal-title-accent">perspectives</span></h2>
            <p>Articles on AI, learning, and the questions behind Flowst.</p>
            <LinkArrow href="/articles">View all articles</LinkArrow>
          </div>
          <ArticleList articles={ARTICLES.slice(0, 3)} />
        </section>
      )}

      <section
        id="support"
        className="narrative-block narrative-block--faq marketing-container"
      >
        <div className="section-lead">
          <Eyebrow>Common questions</Eyebrow>
          <h2>A little clarity before you explore.</h2>
        </div>
        <div className="faq-preview">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <LinkArrow href="/support/faq">Read the full FAQ</LinkArrow>
        </div>
      </section>

      <ClosingStatement
        title="Flowst"
        copy="A new interest. A question after class. Something you want to build. Step in and explore."
        source="useflowst.com/home-closing"
        secondaryHref="/partnerships"
        secondaryLabel="Partner with Flowst"
      />
    </SiteShell>
  );
}
