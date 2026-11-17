import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "About Flowst & The Flowst Experience",
  description:
    "Our mission is to raise the ceiling on what’s possible with AI + Human collaboration for the next generation",
};

const beliefs = [
  {
    title: "More information is not the same as more understanding.",
    copy: "Recognizing an answer is not the same as understanding it. Flowst helps learners reason through ideas and put them into practice.",
  },
  {
    title: "Adaptation should respond to a learner, not define them.",
    copy: "A difficult moment should shape the next question, not become a permanent label about who a student is.",
  },
  {
    title: "Teachers should gain reach without giving away authority.",
    copy: "Teachers choose objectives and govern the classroom; AI supports preparation, adaptation, and deeper insight.",
  },
  {
    title: "A score does not show the whole learning process.",
    copy: "Reasoning, explanation, and misconceptions reveal a richer story of growth than any single score.",
  },
  {
    title: "AI should support human judgment.",
    copy: "Flowst agents have clear boundaries. Consequential decisions always remain with learners, teachers, and guardians.",
  },
  {
    title: "Learning data should stay private and limited to its purpose.",
    copy: "Academic progress should never be public entertainment. Private learning records remain securely protected.",
  },
  {
    title: "Learning should continue when the setting changes.",
    copy: "Curiosity shouldn't stop at the classroom door. We connect learning across school, home, and community.",
  },
] as const;

const functions = [
  {
    number: "01",
    title: "Broad Exposure",
    copy: "Opening windows into diverse industries—from fashion and space exploration to agriculture, healthcare, and entertainment—so learners see what is already possible.",
  },
  {
    number: "02",
    title: "Cross-Disciplinary Thinking",
    copy: "Helping learners connect ideas across boundaries, cultivating the versatile curiosity of modern generalists who can imagine novel solutions.",
  },
  {
    number: "03",
    title: "Flowst Platform",
    copy: "Our AI-native multi-agent learning platform across School, Home, Canvas, and Projects, where learners move from passive consumption to deep understanding.",
  },
  {
    number: "04",
    title: "Experiential Co-Creation",
    copy: "Real-world project-based learning and creative challenges that give young people the confidence to build, question, and co-create with AI.",
  },
] as const;

const principles = [
  {
    title: "Human enhancement",
    copy: "AI extends human capability; people retain oversight and authority over consequential decisions.",
  },
  {
    title: "Curiosity before career decisions",
    copy: "Before young people can meaningfully co-create with AI, they need opportunities to discover what they care about and what they are capable of.",
  },
  {
    title: "Built from the Global South",
    copy: "Built in Nigeria with Africa in mind while developing approaches relevant across the Global South and the world.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="about-hero marketing-container">
        <Eyebrow>The Flowst Experience</Eyebrow>
        <h1>
          Our <strong>Mission</strong>
        </h1>
        <p>
          Is to raise the ceiling on what’s possible with AI + Human collaboration for
          the next generation.
        </p>
        <nav
          className="about-hero__pagination"
          aria-label="Jump to Flowst beliefs"
        >
          {beliefs.map((belief, index) => (
            <a href={`#belief-${index + 1}`} key={belief.title}>
              {String(index + 1).padStart(2, "0")}
            </a>
          ))}
        </nav>
      </section>

      <section
        className="about-institute marketing-container"
        id="the-flowst-experience"
        aria-labelledby="the-flowst-experience-title"
      >
        <div className="about-institute__lead">
          <Eyebrow>About The Flowst Experience</Eyebrow>
          <h2 id="the-flowst-experience-title">
            “Jacks of all trades, can be a master of one.”
          </h2>
          <p>
            <strong>The Flowst Experience</strong> is the umbrella company behind Flowst,
            dedicated to preparing the next generation of AI-native builders.
          </p>
          <p>
            In an AI-augmented world, deep specialization alone is no longer enough.
            The greatest advantage belongs to versatile generalists who can connect knowledge across
            disciplines, discover possibilities early, and imagine novel solutions.
          </p>
        </div>
        <div
          className="about-institute__model"
          aria-label="Four connected functions of The Flowst Experience"
        >
          {functions.map((item) => (
            <article key={item.title}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div
          className="about-institute__principles"
          aria-label="Three core principles of The Flowst Experience"
        >
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="about-institute__status">
          <Eyebrow>Our mission</Eyebrow>
          <h3>
            The future of AI-native building isn’t just about knowing how to use AI.
          </h3>
          <p>
            Our mission is to explore how AI can be implemented and orchestrated
            safely, responsibly, and age-appropriately as a supportive layer across
            junior and senior secondary education and lifelong learning. We aim to strengthen human judgment as people prepare for an AI-embedded world.
          </p>
        </div>
      </section>

      <section
        className="about-beliefs marketing-container"
        aria-labelledby="about-beliefs-title"
      >
        <aside className="about-beliefs__rail">
          <Eyebrow>What we believe</Eyebrow>
          <h2 id="about-beliefs-title">Seven choices shape the product.</h2>
          <ol>
            {beliefs.map((belief, index) => (
              <li key={belief.title}>
                <a href={`#belief-${index + 1}`}>
                  {String(index + 1).padStart(2, "0")}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="about-beliefs__statements">
          {beliefs.map((belief, index) => (
            <article
              className="about-statement"
              id={`belief-${index + 1}`}
              key={belief.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{belief.title}</h3>
              <p>{belief.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-founder marketing-container" id="founder">
        <div className="about-founder__portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/esther.jpg"
            alt="Esther Bawo Tsotso, founder of The Flowst Experience and creator of Flowst"
          />
        </div>
        <div className="about-founder__copy">
          <Eyebrow>The founder story</Eyebrow>
          <h2>From radio host to software engineer: the power of knowing a little about everything.</h2>
          <p>
            A decade ago as an intern radio host, I learned an enduring rule: great communicators should know a little bit about everything. That habit of broad curiosity shaped my worldview long before I entered tech.
          </p>
          <p>
            Later, transitioning into software engineering, that breadth became my greatest asset. In an era of AI, knowing how to connect disciplines is what unlocks creative problem solving.
          </p>
          <p>
            We shouldn&apos;t wait until young people make career decisions to show them what is possible. Flowst gives the next generation broad exposure and confidence early, so they can explore freely and build with AI.
          </p>
          <div className="about-founder__notes">
            <p>
              <strong>Built from Nigeria</strong>
              <span>
                Esther Bawo Tsotso is a Nigerian software engineer, former educator, and
                media professional, finishing a Software Engineering degree at
                Miva Open University.
              </span>
            </p>
            <p>
              <strong>Portfolio</strong>
              <span>
                Explore Esther&apos;s software engineering and design work at{" "}
                <a
                  href="https://esthertsotso.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  esthertsotso.com ↗
                </a>
              </span>
            </p>
            <p>
              <strong>Built by a generalist builder</strong>
              <span>
                Knowing a little about many things shapes how Esther explores with AI,
                bridging disciplines from communications and pedagogy to software systems.
              </span>
            </p>
            <p>
              <strong>Built by a former teacher</strong>
              <span>
                Past classroom experience shapes Flowst&apos;s goals: help young
                people explain their thinking, give teachers useful evidence of
                understanding, and make continued learning part of a supportive
                community.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="about-ambition marketing-container">
        <Eyebrow>The Flowst Experience</Eyebrow>
        <h2>Our Ambition</h2>
        <p>
          Young people need formative encounters with what exists and what is possible. The Flowst Experience creates experiences that inspire curiosity in the first place, helping learners discover what they care about before they co-create with AI.
        </p>
        <div
          className="about-ambition__path"
          aria-label="The Flowst Experience learning path"
        >
          <span>
            <i>01</i>
            <strong>Discover possibilities</strong>
          </span>
          <span>
            <i>02</i>
            <strong>Connect across disciplines</strong>
          </span>
          <span>
            <i>03</i>
            <strong>Co-create with AI</strong>
          </span>
        </div>
      </section>

      <ClosingStatement
        title="Follow Flowst as the vision becomes real."
        copy="Get occasional updates about the expanded learning experiences, product progress, and first opportunities to participate."
        source="useflowst.com/about"
      />
    </SiteShell>
  );
}