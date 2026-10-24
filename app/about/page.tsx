import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "About Flowst and SILT",
  description:
    "Why SILT is building Flowst with teenagers in mind: clearer understanding, useful evidence for teachers, and a community for continued learning and exploration.",
};

const beliefs = [
  {
    title: "More information is not the same as more understanding.",
    copy: "People can read, watch, and recognize an answer without being able to explain or use the idea. Flowst is built to help knowledge become something a learner can recall, reason with, and apply.",
  },
  {
    title: "Adaptation should respond to a learner, not define them.",
    copy: "Flowst responds to what someone recalls, explains, applies, and needs help with. A difficult moment can shape the next experience, but it should never become a permanent label about who that learner is.",
  },
  {
    title: "Teachers should gain reach without giving away authority.",
    copy: "In Flowst School, teachers choose the curriculum and objectives, review what students receive, and decide what happens next. AI can help prepare and adapt; the teacher continues to govern.",
  },
  {
    title: "A score does not show the whole learning process.",
    copy: "Recall, explanation, reasoning, application, misconceptions, and the support a learner used can tell a richer story of progress. That evidence should help people make a better next decision, not sort learners into boxes.",
  },
  {
    title: "AI should support human judgment.",
    copy: "Flowst gives each agent a specific responsibility and clear boundaries. Consequential decisions remain with the learner, teacher, school, guardian, or community that should hold them.",
  },
  {
    title: "Learning data should stay private and limited to its purpose.",
    copy: "Academic evidence should not become public entertainment. Flowst keeps private learning records and Canvas creations bounded by purpose, consent, and what each experience genuinely needs.",
  },
  {
    title: "Learning should continue when the setting changes.",
    copy: "Learning can continue beyond a lesson through questions, conversation, creative work, and playful exploration. Flowst is being built to connect that learning with a community where learners, parents, and educators can explore ideas alongside one another, with more agent-guided features introduced over time.",
  },
] as const;

const functions = [
  {
    number: "01",
    title: "SILT Research",
    copy: "Produces evidence and insight by studying learning science, human-AI interaction, project-based learning, assessment, personalization, and learning infrastructure.",
  },
  {
    number: "02",
    title: "SILT Labs",
    copy: "Turns research questions into experiments and prototypes that can inform Flowst and Pebbles over time.",
  },
  {
    number: "03",
    title: "Flowst",
    copy: "Builds AI-supported learning systems, teacher tools, learning agents, assessment, and personalization across School, Home, Canvas, and Projects,beginning with personalized feedback at scale.",
  },
  {
    number: "04",
    title: "Pebbles",
    copy: "Creates real-world learning networks and experiences through planned and emerging initiatives such as Pebbles Network, Studios, Club, Experiences, Farms, and WeArePebbles.",
  },
] as const;

const principles = [
  {
    title: "Human enhancement",
    copy: "AI extends human capability; people retain oversight and authority over consequential decisions.",
  },
  {
    title: "Infrastructure partnerships",
    copy: "SILT works through existing education, community, and sector infrastructure.",
  },
  {
    title: "Built from the Global South",
    copy: "Built in Nigeria with Africa in mind while developing approaches relevant across the Global South.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="about-hero marketing-container">
        <h1>
          What makes Flowst <strong>different</strong>
        </h1>
        <p>
          SILT is building Flowst with teenagers in mind. Finishing a lesson or
          getting an answer right doesn’t always show how each learner is
          thinking. We want to help young people explain their understanding and
          teachers interpret that evidence, with a community where learners,
          parents, and educators can ask questions, explore ideas, and keep
          learning alongside one another.
        </p>
        <nav
          className="about-hero__pagination"
          aria-label="Jump to Flowst beliefs"
        >
          {beliefs.map((belief, index) => (
            <a
              href={`#belief-${index + 1}`}
              key={belief.title}
              aria-label={`Belief ${index + 1}: ${belief.title}`}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </section>

      <section
        className="about-institute marketing-container"
        id="silt-institute"
        aria-labelledby="silt-institute-title"
      >
        <div className="about-institute__lead">
          <Eyebrow> About SILT</Eyebrow>
          <h2 id="silt-institute-title">
            Research in Education for an AI-embedded world.
          </h2>
          <p>
            <a
              href="https://silt-institute.com"
              target="_blank"
              rel="noreferrer"
            >
              SILT
            </a>{" "}
            (Systems for Integrated Learning Technologies) is an
            interdisciplinary research-led team dedicated to improving how
            people learn in preparation for an AI-embedded world.
          </p>
          <p>
            Through SILT Research and SILT Labs, the explores learning science,
            human-AI interaction, and learning infrastructure to support and
            strengthen existing education systems.
          </p>
          <p>
            SILT is developing practical applications of this work through
            Flowst, its multi-agent learning platform, and Pebbles, its network
            of immersive and experiential learning initiatives.
          </p>
        </div>
        <div
          className="about-institute__model"
          aria-label="Four connected SILT functions"
        >
          {functions.map((item) => (
            <article key={item.title}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="about-institute__principles">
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
            Build intelligent systems that are a safe and supportive part of
            learning.
          </h3>
          <p>
            Our mission is to explore how AI can be implemented and orchestrated
            safely, responsibly, and age-appropriately as a supportive layer for
            junior and senior secondary education and lifelong learning. We aim
            to strengthen existing educational structures, educators,
            institutions, and human judgment as people prepare for an
            AI-embedded world.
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
            alt="Esther Bawo Tsotso, founder of SILT    and creator of Flowst and Pebbles"
          />
        </div>
        <div className="about-founder__copy">
          <Eyebrow>The founder story</Eyebrow>
          <h2>It began with the gap between recognition and explanation.</h2>
          <p>
            SILT grew from Esther Bawo Tsotso's experiences across teaching,
            media, software engineering, and learning technology. As a computer
            tutor and classroom teacher, she saw how differently people build
            understanding; years in broadcasting showed her what it takes to
            translate complex information clearly; and returning to technology
            as a learner, engineer, and product builder gave her a new vantage
            point on how digital tools shape the way people think, learn, and
            work. As AI became increasingly capable, those experiences converged
            around a larger question: how should our learning systems evolve so
            that human capability grows alongside the technologies we create?
          </p>
          <div className="about-founder__notes">
            <p>
              <strong>Built from Nigeria</strong>
              <span>
                Esther is a Nigerian software engineer, former educator, and
                media professional, finishing a Software Engineering degree at
                Miva Open University.
              </span>
            </p>
            <p>
              <strong>Built by a learner</strong>
              <span>
                Flowst grew from firsthand experience with self-directed
                learning, active explanation, and the need for a more supportive
                path.
              </span>
            </p>
            <p>
              <strong>Built by a former teacher</strong>
              <span>
                Past classroom experience shapes Flowst's goals: help young
                people explain their thinking, give teachers useful evidence of
                understanding, and make continued learning part of a supportive
                community.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="about-ambition marketing-container">
        <Eyebrow>The experiential arm</Eyebrow>
        <h2>Make learning joyful now and memorable for life.</h2>
        <p>
          Pebbles is SILT's experiential learning arm. Its planned and emerging
          initiatives are intended to create formative learning memories and
          help the next generation associate learning with curiosity,
          connection, and joyful discovery.
        </p>
        <div
          className="about-ambition__path"
          aria-label="Pebbles experiential learning path"
        >
          <span>
            <i>01</i>
            <strong>Learn deeply</strong>
          </span>
          <span>
            <i>02</i>
            <strong>Build with confidence</strong>
          </span>
          <span>
            <i>03</i>
            <strong>Grow alongside others</strong>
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
