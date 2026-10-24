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
import {
  getFeatureById,
  RELEASE_LABELS,
  type FeatureDefinition,
} from "@/lib/features";

export const metadata: Metadata = {
  title: "Flowst | Learning experiences that adapt",
  description:
    "Built with teenagers in mind, Flowst connects a learning community and AI guides to make understanding visible and keep curiosity growing beyond the classroom.",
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

const faqs = [
  [
    "What is Flowst?",
    "Flowst is a learning community with specialized AI features, built with teenagers in mind and room for parents, educators, and other learners. Community and shared learning feedback come first, with individual agent workspaces introduced progressively within the same product.",
  ],
  [
    "Does Flowst replace teachers?",
    "No. In Flowst School, teachers define objectives, review experiences, and retain authority over instructional decisions.",
  ],
  [
    "How does Flowst personalize learning?",
    "Flowst responds to observable evidence such as recall, explanation, application, and support needed, not fixed learning-style labels.",
  ],
];

function FeatureRows({ features }: { features: readonly FeatureDefinition[] }) {
  return (
    <div className="product-index__list">
      {features.map((feature, index) => (
        <article
          id={
            feature.id === "understanding-feedback"
              ? "how-learning-works"
              : feature.id
          }
          className={`product-index__item${feature.releasePhase === "initial" ? " feature-index__item--initial" : ""}`}
          key={feature.id}
        >
          <span className="product-index__number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <span
              className={`feature-release${feature.releasePhase === "initial" ? " feature-release--initial" : ""}`}
            >
              {RELEASE_LABELS[feature.releasePhase]}
            </span>
            <h4>{feature.name}</h4>
            <p>{feature.summary}</p>
            {feature.agentIds.length > 0 ? (
              <div
                className="product-index__meta"
                aria-label="Participating guides"
              >
                {feature.agentIds.map((id) => (
                  <span key={id}>
                    {
                      agents.find((agent) => agent.name.toLowerCase() === id)
                        ?.name
                    }
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <LinkArrow href={feature.href}>
            {feature.id === "understanding-feedback"
              ? "See how learning works"
              : feature.id === "community"
                ? "Read the FAQ"
                : "Explore feature"}
          </LinkArrow>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  const workspaces = getFeatureById("agent-workspaces");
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
        intro="Flowst brings learners, teachers, and parents together. Its AI guides help students express what they understand, give teachers new ways to assess their thinking, and keep curiosity moving beyond the classroom."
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
        className="product-index feature-index marketing-container"
        aria-labelledby="product-index-title"
      >
        <div className="section-lead">
          <Eyebrow>Connected features</Eyebrow>
          <h2 id="product-index-title">One Flowst. More ways to learn.</h2>
          <p>
            A question in class can become a conversation, a drawing, or
            something you build. Flowst brings these experiences into one
            learning community, with features that work together as your
            interests grow.
          </p>
        </div>
        <div className="feature-index__group">
          <h3>Learning together</h3>
          <p className="feature-note">
            Guides work together to support understanding. People bring their
            questions, ideas, and encouragement.
          </p>
          <FeatureRows
            features={[
              getFeatureById("understanding-feedback"),
              getFeatureById("community"),
              getFeatureById("airs"),
            ]}
          />
        </div>
        <div id="agent-workspaces" className="feature-index__group">
          <div className="feature-index__group-lead">
            <h3>Agent workspaces</h3>
            <span className="feature-release">
              {RELEASE_LABELS[workspaces.releasePhase]}
            </span>
          </div>
          <p className="feature-note">{workspaces.summary}</p>
          <FeatureRows
            features={[getFeatureById("canvas"), getFeatureById("projects")]}
          />
        </div>
        <p className="feature-note">
          At school, teachers choose objectives, approve materials, and decide
          what comes next. At home, learners can continue exploring with
          support. <Link href="/school">Explore School</Link> or{" "}
          <Link href="/home-learning">learning at home</Link>.
        </p>
      </section>
      <section
        id="about-flowst"
        className="narrative-block marketing-container"
      >
        <div className="section-lead">
          <Eyebrow>About Flowst</Eyebrow>
          <h2>Why we’re building Flowst.</h2>
          <p>
            A lesson can reach a whole class. Seeing how each student
            understands it takes time, attention, and room for them to explain.
            We’re building Flowst to make more of that thinking visible, so
            teachers can respond and learners can recognise what they know and
            what needs another try.
          </p>
          <p>
            Teenage years bring new interests and questions. Learning should
            have room for both. Flowst connects community, AI guidance, creative
            work, and stories so young people can keep exploring, with parents
            and educators learning alongside them. It is the debut technology of{" "}
            <a
              href="https://silt-institute.com"
              target="_blank"
              rel="noreferrer"
            >
              SILT
            </a>
            , a research-led interdisciplinary team dedicated to improving how
            people learn.
          </p>
          <LinkArrow href="/about#silt-institute">
            Explore Flowst and SILT
          </LinkArrow>
        </div>
      </section>
      <section
        id="intelligence"
        className="narrative-block marketing-container"
      >
        <div className="section-lead">
          <Eyebrow>Six connected agents</Eyebrow>
          <h2>Different guides. One connected learning journey.</h2>
          <p>
            One question might need a clearer explanation. Another might lead to
            a conversation, a drawing, or a project. Misu, Kyla, Amina, Neo,
            Nyles, and Kai each bring a different kind of guidance, giving
            learners more ways to follow an idea.
          </p>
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
          <h2>Your thinking shapes the next step.</h2>
          <p>
            Recall an idea, explain it in your own words, then try it somewhere
            new. Flowst’s guides respond to your attempts with questions,
            explanations, and increasingly specific hints, giving you room to
            notice uncertainty, try again, and build your own understanding.
          </p>
          <LinkArrow href="/how-flowst-adapts">See how Flowst adapts</LinkArrow>
        </div>
        <div className="evidence-lines">
          <p>
            <span>01</span>Recall over rereading
          </p>
          <p>
            <span>02</span>Reasoning over guessing
          </p>
          <p>
            <span>03</span>Useful feedback over a single score
          </p>
        </div>
      </section>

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
        copy="A new interest. A question after class. Something you want to make. We’re building a community where young people, parents, and educators can follow those threads and keep learning together."
        source="useflowst.com/home-closing"
      />
    </SiteShell>
  );
}
