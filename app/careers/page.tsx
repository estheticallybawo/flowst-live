import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "Careers | The Flowst Experience",
  description:
    "Join the founding team at Flowst. We are looking for independent critical thinkers, AI-native generalists, and self-starters ready to shape how humans learn.",
};

const STACK_TAGS = [
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "AWS",
  "Nuxt",
  "Vue",
];

const BETA_STEPS = [
  {
    step: "01",
    title: "Step inside the beta",
    copy: "Interact with Misu, Kyla, Amina, Neo, Nyles, and Kai. Experience firsthand how our multi-agent architecture supports active learning rather than passive answers.",
  },
  {
    step: "02",
    title: "Share your conviction",
    copy: "Tell us what you notice, critique what we've built, and share the personal learning experience or insight that informs your worldview and convictions.",
  },
  {
    step: "03",
    title: "Co-create on equity",
    copy: "When there is mutual alignment on agency, craft, and mission, you join our core founding roundtable with meaningful equity ownership.",
  },
];

const STANDARDS = [
  {
    tag: "Principle 01 · Ownership",
    title: "Independent Critical Thinkers & Self-Starters",
    copy: "You don't wait for permission or task tickets. You identify ambiguous problems, formulate hypotheses, take total ownership of outcomes, and move work forward with urgency.",
    highlight: false,
  },
  {
    tag: "Principle 02 · Communication",
    title: "Radical Clarity & Precision",
    copy: "In a remote-first team, writing is thinking. You articulate complex thoughts simply, prioritize clarity over volume, and collaborate seamlessly across asynchronous channels.",
    highlight: false,
  },
  {
    tag: "Principle 03 · Core Conviction",
    title: "Personal Learning Experience & Conviction",
    copy: "Each applicant should bring a personal experience, observation, or insight that tallies with the worldview we are building for. You understand where traditional schooling falls short and why learning should adapt to humans.",
    highlight: true,
  },
  {
    tag: "Principle 04 · Foundation & Craft",
    title: "Graduate Degree & Verified AI Savviness",
    copy: "A graduate in a related discipline (or demonstrable equivalent craft) paired with verifiable proof of AI savviness—such as recognized AI certifications, hands-on LLM prompt/agent engineering repos, or deployed AI products.",
    highlight: true,
  },
];

interface RoleItem {
  title: string;
  equity: string;
  tags: string[];
  desc: string;
  visionNote?: string;
  focus: string[];
  qualities: string[];
}

interface Department {
  name: string;
  roles: RoleItem[];
}

const DEPARTMENTS: Department[] = [
  {
    name: "Executive",
    roles: [
      {
        title: "Chief Technology Officer (CTO)",
        equity: "0.5% – 2.0% Equity",
        tags: ["Leadership", "Architecture", "Multi-Agent Systems"],
        desc: "Architect the technical foundation for real-time multi-agent orchestration, platform scalability, and resilient learning infrastructure across web, mobile, and schools.",
        focus: [
          "Multi-agent coordination, memory, and state management",
          "Student privacy, safeguarding, and infrastructure reliability on AWS",
          "Fostering a high-velocity, craft-obsessed engineering culture",
        ],
        qualities: [
          "Proven track record building and scaling production architectures (Node.js, TypeScript, Python)",
          "Extreme ownership, architectural foresight, and asynchronous communication clarity",
          "Personal conviction regarding the transformation of education through AI",
        ],
      },
    ],
  },
  {
    name: "Engineering",
    roles: [
      {
        title: "AI Engineer",
        equity: "0.2% – 0.5% Equity",
        tags: ["Agents", "Reasoning Loops", "Evaluations"],
        desc: "Develop and evaluate the cognitive workflows powering our agents—shaping prompt architectures, reasoning chains, and real-time multimodal feedback.",
        visionNote:
          "Future Vision: As our system scales, we envision dedicated AI engineers steering and specializing each of our six intelligent guides—Misu (Planning), Kyla (Clarification), Amina (Pedagogy), Neo (Visualization), Nyles (Projects), and Kai (Assessment).",
        focus: [
          "Agentic reasoning loops for pedagogical dialogue and inquiry",
          "Rigorous automated evaluation pipelines for accuracy and safety",
          "Latency optimization for interactive voice and visual agents",
        ],
        qualities: [
          "Hands-on expertise with Python, LLM orchestration frameworks, and prompt evaluation systems",
          "Deep curiosity for how cognitive models interact with developing minds",
          "Verified AI certification or verifiable open-source AI project portfolio",
        ],
      },
      {
        title: "Product Engineer",
        equity: "0.2% – 0.5% Equity",
        tags: ["Full-Stack", "TypeScript", "Nuxt.js"],
        desc: "Own features end-to-end. You turn pedagogical insights and teacher feedback into reliable, delightful software with zero handoff friction.",
        focus: [
          "Full-stack feature velocity across learner and teacher portals (Node.js, Nuxt, TypeScript)",
          "Clean component architectures with robust automated testing",
          "Rapid iteration based on real classroom observations and beta telemetry",
        ],
        qualities: [
          "Full-stack generalist who moves seamlessly from database models to UI details",
          "Autonomous problem solver with strong product taste and empathy for students",
          "Graduate in Computer Science, Software Engineering, or demonstrable equivalence",
        ],
      },
      {
        title: "Go-To-Market Engineer (GTM Engineer)",
        equity: "0.2% – 0.5% Equity",
        tags: ["GTM Infrastructure", "Growth Loops", "Product Telemetry"],
        desc: "Bridge software engineering with distribution. Build automated school activation funnels, telemetry pipelines, programmatic growth loops, and interactive demo environments that accelerate adoption.",
        focus: [
          "Engineering high-converting self-serve classroom activation and onboarding flows",
          "Building robust product analytics, event tracking, and attribution pipelines",
          "Automating partner onboarding, educator communication loops, and pilot telemetry",
        ],
        qualities: [
          "Full-stack engineering capability (Nuxt, TypeScript, Node.js, Python, AWS) combined with deep distribution instinct",
          "Data-driven mindset: obsessed with conversion metrics, drop-off reduction, and product-led growth",
          "Relentless initiative: rapid experimenter who ships, measures, and iterates autonomously",
        ],
      },
    ],
  },
  {
    name: "Research",
    roles: [
      {
        title: "Research Engineer",
        equity: "0.2% – 0.5% Equity",
        tags: ["Learning Science", "Experimentation", "Benchmarking"],
        desc: "Bridge cognitive science with AI capabilities. Turn retrieval practice, cognitive load theory, and formative assessment into observable software behaviors.",
        focus: [
          "Designing measurable experiments on learning retention and concept transfer",
          "Formative assessment frameworks that never reduce learners to labels",
          "Authoring internal benchmarks and research-backed agent guidelines",
        ],
        qualities: [
          "Background in cognitive science, learning analytics, or AI research",
          "Demonstrated ability to validate hypotheses through empirical testing",
          "Hands-on scripting proficiency in Python for data analysis and evaluations",
        ],
      },
      {
        title: "Pedagogical Research Specialist",
        equity: "0.2% – 0.4% Equity",
        tags: ["Pedagogy", "Cognitive Load", "Formative Assessment"],
        desc: "Investigate how young minds learn with conversational and visual AI. Ensure our pedagogical mechanics encourage deep comprehension over superficial answers.",
        focus: [
          "Formulating principles that keep teachers central to instructional decisions",
          "Synthesizing cognitive psychology research into actionable agent behaviors",
          "Evaluating learning outcomes across our early beta cohorts",
        ],
        qualities: [
          "Graduate degree in Education, Cognitive Psychology, or Learning Sciences",
          "Clear, insightful writing on pedagogical theory and human agency",
          "Hands-on familiarity with modern generative AI tools and prompt techniques",
        ],
      },
    ],
  },
  {
    name: "Design",
    roles: [
      {
        title: "Design Engineer",
        equity: "0.2% – 0.5% Equity",
        tags: ["UI / UX Craft", "Front-End", "Micro-Interactions"],
        desc: "Bridge world-class interface craft with production Nuxt and CSS code. You obsess over typography, layout calm, tactile motion, and learner engagement.",
        focus: [
          "Translating learning design into responsive, accessible code (HTML, CSS, TypeScript)",
          "Building expressive, lightweight micro-interactions and animations",
          "Maintaining our cohesive, restraint-focused design system",
        ],
        qualities: [
          "Portfolio showcasing exceptional visual taste, typography, and live code implementation",
          "Relentless attention to craft, performance, and accessibility standards",
          "Deep familiarity with modern CSS, React/Nuxt, or Vue ecosystems",
        ],
      },
      {
        title: "Instructional Designer",
        equity: "0.2% – 0.4% Equity",
        tags: ["Curriculum UX", "Scaffolding", "Visual Learning"],
        desc: "Translate complex conceptual domains into structured, interactive learner journeys. You bridge academic intent with intuitive digital discovery.",
        focus: [
          "Mapping conceptual prerequisite trees and inquiry checkpoints",
          "Designing multi-stage Socratic scaffolding for challenging concepts",
          "Collaborating with Neo and our visual tools to create intuitive graphical aids",
        ],
        qualities: [
          "Experience crafting learning experiences for secondary school or self-directed learners",
          "Knack for simplifying the abstract without dumbing it down",
          "Proficiency leveraging AI tools to accelerate curriculum prototyping",
        ],
      },
    ],
  },
  {
    name: "Curriculum",
    roles: [
      {
        title: "Curriculum Engineer (Adaptive Pedagogy)",
        equity: "0.2% – 0.5% Equity",
        tags: ["Curriculum Design", "Standards Alignment", "Socratic Scaffolding"],
        desc: "Translate core academic standards into dynamic, adaptive learning progressions. You architect the conceptual pathways and formative hint structures that guide our teaching agents.",
        focus: [
          "Structuring secondary education curricula into modular, inquiry-led learning sequences",
          "Building misconception diagnostics and multi-tiered hint progressions",
          "Partnering with teachers to preserve instructional authority and classroom fidelity",
        ],
        qualities: [
          "Deep understanding of secondary school curriculum frameworks and learning standards",
          "Systematic thinker who can codify pedagogical logic into structured data and prompts",
          "Graduate in Education, Curriculum Studies, or related subject discipline",
        ],
      },
      {
        title: "Learning Experience & Subject Specialist",
        equity: "0.2% – 0.4% Equity",
        tags: ["Curriculum", "Inquiry-Based", "STEM & Humanities"],
        desc: "Design cross-disciplinary project prompts and rich conceptual analogies that inspire young learners to connect ideas across math, science, and the humanities.",
        focus: [
          "Crafting contextual problem sets that connect classroom theory to real-world curiosity",
          "Developing formative rubrics that make learner understanding visible without labeling",
          "Collaborating with Design and AI Engineers to create interactive agent-guided learning experiences",
        ],
        qualities: [
          "Versatile subject-matter expertise across STEM or Humanities domains",
          "Gift for inventive analogies, real-world applications, and inspiring questions",
          "Working knowledge of AI-assisted lesson planning and adaptive tools",
        ],
      },
    ],
  },
  {
    name: "People & Communications",
    roles: [
      {
        title: "People & Culture Lead",
        equity: "0.2% – 0.4% Equity",
        tags: ["Culture", "People Operations", "Talent Roundtable"],
        desc: "Nurture our high-trust remote culture, coordinate annual in-person retreats, and support the growth of our emerging founding team.",
        focus: [
          "Facilitating autonomous, high-trust asynchronous working rhythms",
          "Planning thoughtful in-person team retreats a few times each year",
          "Managing founding equity documentation and collaborative team onboarding",
        ],
        qualities: [
          "High emotional intelligence, discreet operational judgment, and proactive care",
          "Experience in remote-first team dynamics and asynchronous operations",
          "Alignment with our philosophical convictions on human agency and growth",
        ],
      },
      {
        title: "Communications & Storytelling",
        equity: "0.2% – 0.4% Equity",
        tags: ["Storytelling", "Voice of Flowst", "Community & Culture"],
        desc: "Articulate the philosophy of Flowst to the world. You are the voice of our mission across articles, community updates, educational YouTube videos, and partnerships.",
        focus: [
          "Authoring thoughtful founder essays, field notes, and educational articles",
          "Collaborating with Flowst Studios on narrative scripts and educational storytelling",
          "Cultivating meaningful dialogue with curious educators, parents, and builders",
        ],
        qualities: [
          "Exceptional prose stylist who writes with clarity, warmth, and depth",
          "Understanding of YouTube storytelling, social media, and digital publishing",
          "Proven AI savviness in researching, drafting, and editing with modern AI tools",
        ],
      },
    ],
  },
];

const PERKS = [
  {
    title: "Remote-First Autonomy",
    desc: "Work where you think and live best. We measure thoughtful outcomes and clear communication, not hours in a chair.",
  },
  {
    title: "In-Person Retreats",
    desc: "We gather physically a few times a year for strategic roadmapping, collaborative design sprints, and team camaraderie.",
  },
  {
    title: "Founding Equity Ownership",
    desc: "Every core teammate holds meaningful equity in Flowst (e.g. 0.2%–2.0%), sharing fully in the long-term mission and enterprise value.",
  },
  {
    title: "Evolving Perks",
    desc: "We are an early, agile team. Together, we co-design our benefits, tools, and operational support as we scale.",
  },
];

export default function CareersPage() {
  const mailtoLink =
    "mailto:careers@useflowst.com?subject=" +
    encodeURIComponent("Founding Interest at Flowst") +
    "&body=" +
    encodeURIComponent(
      "Hi Flowst Team,\n\n" +
        "1. Discipline / Role of interest:\n\n" +
        "2. The personal experience, observation, or insight that informs my convictions on learning:\n\n" +
        "3. Proof of AI savviness & background (degrees, certifications, projects, links):\n\n" +
        "4. My impressions from exploring the Flowst beta:\n\n"
    );

  return (
    <SiteShell>
      {/* 1. Hero Section */}
      <section className="careers-hero marketing-container" data-reveal>
        <Eyebrow>Careers at Flowst</Eyebrow>
        <h1>
          Build the future of <strong>how humans learn.</strong>
        </h1>
        <p className="careers-hero__intro">
          Flowst is a remote-first, AI-native team creating intelligence that enhances human curiosity.
          We are inviting independent critical thinkers and self-starters to join our founding cohort with meaningful equity ownership.
        </p>

        <div className="careers-hero__chips" aria-label="Workplace attributes">
          <span className="careers-chip">🌐 Remote-first</span>
          <span className="careers-chip">🌱 Founding equity (0.2%–2.0%)</span>
          <span className="careers-chip">🧪 Beta-first onboarding</span>
          <span className="careers-chip">✈️ Periodic in-person retreats</span>
        </div>

        <div className="careers-hero__actions">
          <a href="#roles" className="marketing-button marketing-button--primary">
            View founding roles
          </a>
          <a href="#beta-path" className="marketing-button marketing-button--secondary">
            How we hire
          </a>
        </div>
      </section>

      {/* 2. Tech & Tools Stack Section - Calm, restrained signature strip */}
      <section className="careers-stack marketing-container" data-reveal>
        <div className="careers-stack__bar">
          <div className="careers-stack__lead">
            <span className="careers-stack__label">Our Stack &amp; Tools</span>
            <p>Built for AI-native velocity with modern, resilient foundations.</p>
          </div>
          <div className="careers-stack__pills" aria-label="Core technologies">
            {STACK_TAGS.map((tag) => (
              <span className="careers-stack-pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Beta-First Onboarding Path (One Step at a Time) */}
      <section id="beta-path" className="careers-beta-path marketing-container" data-reveal>
        <div className="section-lead">
          <Eyebrow>The Onboarding Journey</Eyebrow>
          <h2>Experience the mission before you join.</h2>
          <p>
            We believe the strongest founding partners start as curious users. Before discussing equity or formal titles,
            we invite you to step inside Flowst, test what we’ve built, and share your perspective.
          </p>
        </div>

        <div className="careers-beta-stack">
          {BETA_STEPS.map((step) => (
            <article className="careers-beta-card" data-reveal key={step.step}>
              <span className="careers-beta-card__number">{step.step}</span>
              <div className="careers-beta-card__body">
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Standards & Principles (Focused Single Stack with Scroll Separation) */}
      <section className="careers-standards marketing-container" data-reveal>
        <div className="section-lead">
          <Eyebrow>Our Standards</Eyebrow>
          <h2>What we look for in founding teammates.</h2>
          <p>
            Flowst is not a place for rigid silos or passive passengers. As you explore, review our four core principles that guide how we build together:
          </p>
        </div>

        <div className="careers-standards-stack">
          {STANDARDS.map((standard) => (
            <article
              className={`careers-standard-card${standard.highlight ? " careers-standard-card--highlight" : ""}`}
              data-reveal
              key={standard.title}
            >
              <span className="careers-standard-card__tag">{standard.tag}</span>
              <h3>{standard.title}</h3>
              <p>{standard.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Disciplines & Dropdown Roles (Sticky Rail Split Formation) */}
      <section id="roles" className="careers-roles-layout marketing-container" data-reveal>
        <div className="careers-roles__rail">
          <Eyebrow>Founding Opportunities</Eyebrow>
          <h2>Explore roles across six disciplines.</h2>
          <p className="careers-roles__rail-copy">
            Review one role at a time to examine its scope, equity allocation, and qualities. Opening a role closes the others so you can focus completely.
          </p>
          <a href="#partners-network" className="careers-roles__rail-link">
            Looking for school distribution? Explore Partners Network ↓
          </a>
        </div>

        <div className="careers-roles__scrollable">
          <div className="careers-departments">
            {DEPARTMENTS.map((dept) => {
              const deptId = `dept-${dept.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              return (
                <details
                  className="careers-dept-accordion"
                  name="flowst-careers-department"
                  id={deptId}
                  data-reveal
                  key={dept.name}
                >
                  <summary>
                    <div className="careers-dept-summary__left">
                      <h3 className="careers-dept-title">{dept.name}</h3>
                      <span className="careers-dept-count">
                        {dept.roles.length} {dept.roles.length === 1 ? "role" : "roles"}
                      </span>
                    </div>
                    <span className="careers-dept-toggle-btn" aria-hidden="true">
                      +
                    </span>
                  </summary>

                  <div className="careers-dept-content">
                    {dept.roles.map((role) => (
                      <details
                        className="careers-role-accordion"
                        name="flowst-careers-roles"
                        data-reveal
                        key={role.title}
                      >
                        <summary>
                          <div className="careers-role-accordion__summary-left">
                            <div className="careers-role-accordion__meta">
                              <span className="careers-equity-badge">{role.equity}</span>
                              {role.tags.map((tag) => (
                                <span className="careers-role-tag" key={tag}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <h4>{role.title}</h4>
                          </div>
                          <span className="careers-role-accordion__toggle-btn" aria-hidden="true">
                            +
                          </span>
                        </summary>

                        <div className="careers-role-accordion__content">
                          <p className="careers-role-accordion__desc">{role.desc}</p>

                          {role.visionNote && (
                            <div className="careers-role-vision-note">
                              <strong>Agent Focus:</strong> {role.visionNote}
                            </div>
                          )}

                          <div className="careers-role-accordion__grid">
                            <div className="careers-role-section">
                              <h5>Core Focus Areas</h5>
                              <ul>
                                {role.focus.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="careers-role-section">
                              <h5>Qualities We Look For</h5>
                              <ul>
                                {role.qualities.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="careers-role-action-row">
                            <span className="careers-role-equity-note">
                              Founding allocation: <strong>{role.equity}</strong> (plus long-term upside)
                            </span>
                            <a
                              href={`mailto:careers@useflowst.com?subject=${encodeURIComponent(
                                `Founding Interest: ${role.title}`
                              )}`}
                              className="careers-role-apply-btn"
                            >
                              Express Interest in this Role →
                            </a>
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Flowst Partners Network (Distribution Team - Coming Soon) */}
      <section id="partners-network" className="careers-network marketing-container" data-reveal>
        <div className="careers-network__card">
          <div className="careers-network__content">
            <span className="careers-network__tag">Distribution Team · Coming Soon</span>
            <h2>Flowst Partners Network</h2>
            <p className="careers-network__lead">
              Our dedicated distribution team, bringing modern AI-native learning directly to schools, educators, and classrooms worldwide.
            </p>
            <p className="careers-network__copy">
              We are assembling an independent network of school onboarding partners and educational affiliates. If you are passionate about connecting learning communities to Flowst and helping schools adopt thoughtful learning technology, join us early as we finalize the partner program.
            </p>
            <div className="careers-network__actions">
              <a
                href={`mailto:careers@useflowst.com?subject=${encodeURIComponent(
                  "Early Interest: Flowst Partners Network"
                )}&body=${encodeURIComponent(
                  "Hi Flowst Team,\n\nI am interested in joining the Flowst Partners Network to help onboard schools into Flowst.\n\nName:\nLocation / Region:\nBackground or School Network:\n"
                )}`}
                className="careers-network__cta"
              >
                Register Early Interest →
              </a>
              <span className="careers-network__note">
                Early access cohort · Program structure and onboarding details opening soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Culture & Workplace Model */}
      <section className="careers-model marketing-container" data-reveal>
        <div>
          <Eyebrow>How We Work</Eyebrow>
          <h2>Remote freedom, periodic gatherings.</h2>
          <p>
            We operate as a high-trust, asynchronous team spread across borders. We value clear writing, rapid execution, and deep focus, meeting in person a few times each year to build together.
          </p>
        </div>

        <div className="careers-model__perks">
          {PERKS.map((perk) => (
            <div className="careers-model-perk" key={perk.title}>
              <strong>{perk.title}</strong>
              <span>{perk.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Application Guide */}
      <section className="careers-apply marketing-container" data-reveal>
        <div className="careers-apply-box">
          <Eyebrow>Take Initiative</Eyebrow>
          <h3>How to express early interest.</h3>
          <p>
            No automated applicant tracking portals or 10-page forms. Send us a thoughtful email covering these four elements:
          </p>

          <div className="careers-apply-steps">
            <div className="careers-apply-step">
              <b>01 · Discipline</b>
              <span>Your role of interest or unique generalist intersection.</span>
            </div>
            <div className="careers-apply-step">
              <b>02 · Conviction</b>
              <span>Your personal experience or insight on how learning should change.</span>
            </div>
            <div className="careers-apply-step">
              <b>03 · Proof of Craft</b>
              <span>Degree background, proof of AI savviness (certifications or repos).</span>
            </div>
            <div className="careers-apply-step">
              <b>04 · Beta Insights</b>
              <span>Your honest impressions from exploring the Flowst beta demo.</span>
            </div>
          </div>

          <a href={mailtoLink} className="careers-apply-cta">
            Express Founding Interest →
          </a>
        </div>
      </section>

      {/* 8. Centered Closing Statement */}
      <ClosingStatement
        title="Shape Flowst as the vision becomes real."
        copy="We are building an enduring home for curious minds. If you share this conviction and are ready to take ownership, we’d love to connect."
        source="useflowst.com/careers-closing"
        secondaryHref="/about"
        secondaryLabel="Read Our Story"
      />
    </SiteShell>
  );
}
