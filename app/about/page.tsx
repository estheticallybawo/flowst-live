import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "About Flowst & The Flowst Experience",
  description:
    "Our mission is to raise the ceiling on what’s possible with AI + Human collaboration for the next generation: inspiring curiosity, wide exposure, and cross-disciplinary co-creation.",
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
          To raise the ceiling on what’s possible with AI + Human collaboration for
          the next generation. We are building experiences that inspire curiosity
          in the first place—expanding young people&apos;s exposure across diverse
          industries, helping them connect ideas across disciplines, and empowering them
          to imagine, build, and co-create what’s next.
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
            We’re entering a world where knowledge of one area of specialization may no longer be enough.
            Not because specialization has lost its value, but because the ability to connect knowledge across
            disciplines is becoming increasingly important. AI is making it possible to explore and build things
            that previously required years of specialized training or entire teams.
          </p>
          <p>
            You can only explore possibilities you’re aware of, or curious enough to discover. And that awareness
            comes from exposure: exposure to different industries, ideas, discoveries, technologies, and the people
            already doing interesting things in those spaces. That is why The Flowst Experience exists—to provide the
            exposure, curiosity, and experiences young people need before making career decisions, so they can discover
            what exists, what’s possible, and where they might contribute something new.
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

        <div className="about-institute__principles">
          {principles.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
        <div className="about-institute__status">
          <Eyebrow>Our conviction</Eyebrow>
          <h3>
            The future of AI-native building isn’t just about knowing how to use AI.
            It’s about having enough curiosity, exposure, and imagination to know what to do with it.
          </h3>
          <p>
            Our mission at The Flowst Experience is to explore how AI can be implemented and orchestrated
            safely, responsibly, and age-appropriately as a supportive layer for junior and senior secondary
            education and lifelong learning. We aim to inspire genuine curiosity, widen young people&apos;s exposure
            to what exists, and give them the confidence and judgment to co-create meaningfully with AI.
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
            About a decade ago, when I got my first internship as a radio host, I met people who were surprised by how much I knew about different subjects. One thing that was constantly emphasized was that to become a great radio host, you needed to know a little bit about everything. So I made it a habit to learn beyond broadcasting because I believed the more I knew, the better I could become at what I did.
          </p>
          <p>
            Looking back, especially after life took me in a completely different direction into software engineering, I find it interesting how relevant that principle has become. Only this time, I’m thinking about the next generation of AI-native builders.
          </p>
          <p>
            Having transitioned into software engineering much later, I understand the dedication required to acquire the knowledge necessary to build meaningful products. And while AI is changing how much of that knowledge we need to personally master, I don’t think we should wait until young people are making career decisions before exposing them to the possibilities available to them.
          </p>
          <p>
            For me, knowing a little about many things has influenced how I explore with AI, the connections I make, and how far I’m willing to push the boundaries of what’s possible. The next generation need to have that advantage much earlier.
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
        <h2>Experiences that inspire curiosity in the first place.</h2>
        <p>
          How do we expose a child interested in fashion to the possibilities of technology in fashion?
          Or one fascinated by space to the innovations already happening in space exploration?
          What about agriculture, healthcare, entertainment, or fields they haven’t discovered yet?
          How do we help them understand what exists, what’s possible, and where they might contribute something new?
          The Flowst Experience creates formative encounters that help young people discover what they care about
          and what they are capable of before they co-create with AI.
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