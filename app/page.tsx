import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import {
  ClosingStatement,
  Eyebrow,
  LinkArrow,
  PageHero,
} from "@/components/marketing/Primitives";
import { StudiosShowcase } from "@/components/studios/StudiosShowcase";
import { BetaButton } from "@/components/marketing/Actions";

export const metadata: Metadata = {
  title: "Flowst | Learning experiences that adapt",
  description:
    "Flowst gives young people a dedicated space to explore their curiosity, build understanding, and find supportive communities, with educators and parents alongside them.",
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
    copy: "Discover an interest, ask questions, and make sense of what you understand. Find other learners who want to explore with you, wherever your curiosity leads.",
  },
  {
    label: "For educators",
    title: "See the thinking behind an answer.",
    copy: "Give learners room to explain, reflect, and try again. What they express helps you see where understanding is growing, where questions remain, and where support can help.",
  },
  {
    label: "For parents",
    title: "Stay part of the learning journey.",
    copy: "Support the interests that grow beyond school. Share questions, offer encouragement, and discover new ideas alongside young people. There is room for your own curiosity, too.",
  },
];

const differences = [
  "Recall and explanation: describe an idea in your own words and notice what is missing.",
  "Application and reasoning: try an idea in a new situation and explain the choices you make.",
  "Growing independence: reflect on attempts, recognise the support you need, and choose what to revisit.",
];

const faqs = [
  [
    "What is Flowst?",
    "Flowst is a dedicated learning platform and community for young people to explore their curiosity, build understanding, and learn with others. AI guidance, educators, and parents support that journey, in and beyond the classroom.",
  ],
  [
    "Does Flowst replace teachers?",
    "No. In Flowst School, teachers define objectives, review experiences, and retain authority over instructional decisions.",
  ],
  [
    "Who is Flowst for?",
    "Young people who want room to follow their interests and find others to learn with. Educators who want to understand how learners are thinking. Parents who want to support learning beyond school. Parents and educators are also learners, with their own questions and interests to explore.",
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
        intro="Flowst is a dedicated learning platform and community for young people. It gives curiosity somewhere to grow, with room to explore ideas, understand their own thinking, and learn alongside supportive peers, educators, and parents."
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
          <h2 id="audience-title">For curious minds.</h2>
          <p>
            With peers, educators, and parents learning alongside them. A
            dedicated space to explore an interest, work through a question,
            and find people who care about what you are discovering.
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
            Our inspiration starts with the teenage years: growing interests,
            a search for belonging, and the desire to make more choices for
            yourself. Young people deserve a dedicated learning space that
            grows with them, with room to explore, build supportive
            communities, and recognise their developing ability to learn.
          </p>
          <p>
            AI opens more possibilities to explore. Our goal is to give young
            people safe, guided ways to try them, question the responses they
            receive, and strengthen their own judgment. In classroom learning,
            educators set objectives, approve materials, and decide what comes
            next.
          </p>
          <p>
            Flowst is created by The Flowst Experience, with a clear mission:
            to raise the ceiling on what’s possible with AI + Human collaboration
            for the next generation—sparking their curiosity, expanding their exposure
            across disciplines, and giving them the imagination to co-create with AI.
          </p>
          <LinkArrow href="/about#the-flowst-experience">
            Explore The Flowst Experience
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
            We want progress to be visible in what a learner can do. Their
            explanations, attempts, and use of guidance can help them reflect
            on their understanding and help educators decide where support is
            needed. Over time, the aim is to build stronger recall, reasoning,
            application, and independence, without giving learners fixed labels.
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
          <Eyebrow>Learning together</Eyebrow>
          <h2>Curiosity needs company.</h2>
          <p>
            A lesson can start at school, a question can begin on the journey
            home, and a story can open an unexpected interest. We want a world
            where learning continues anywhere, feels fun to return to, and
            brings people together around what they are exploring.
          </p>
          <p>
            We’re building a space where young people can find others who care
            about their questions, encourage one another, and build communities
            around their discoveries. Parents and educators belong here as learners, too.
            Community begins with what people choose to share; private
            academic feedback stays private.
          </p>
          <p>Educators, AI policymakers, parents, school owners, learners, and others are welcome to help shape Flowst. Register your interest in testing and sharing feedback from your perspective.</p>
          <div className="marketing-actions">
            <BetaButton source="useflowst.com/home-community-beta" />
          </div>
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
