import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "About Flowst | What makes us different",
  description: "The beliefs, founder story, and long-term ambition behind Flowst.",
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
    copy: "Academic evidence should not become public entertainment. Flowst separates private learning records from public Games identities and limits context to what each experience genuinely needs.",
  },
  {
    title: "Learning should continue when the setting changes.",
    copy: "School can set direction, Home can continue the thread, and Games can make practice social. Each experience has its own boundaries, but a learner should not have to start from zero every time the setting changes.",
  },
] as const;

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="about-hero marketing-container">
        <h1>What makes Flowst <strong>different</strong></h1>
        <p>We’re building Flowst around a different idea of progress: understanding should become usable, human capability should grow alongside AI, and the people closest to learning should keep authority.</p>
        <nav className="about-hero__pagination" aria-label="Jump to Flowst beliefs">
          {beliefs.map((belief, index) => (
            <a href={`#belief-${index + 1}`} key={belief.title} aria-label={`Belief ${index + 1}: ${belief.title}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </section>

      <section className="about-beliefs marketing-container" aria-labelledby="about-beliefs-title">
        <aside className="about-beliefs__rail">
          <Eyebrow>What we believe</Eyebrow>
          <h2 id="about-beliefs-title">Seven choices shape the product.</h2>
          <ol>
            {beliefs.map((belief, index) => (
              <li key={belief.title}><a href={`#belief-${index + 1}`}>{String(index + 1).padStart(2, "0")}</a></li>
            ))}
          </ol>
        </aside>
        <div className="about-beliefs__statements">
          {beliefs.map((belief, index) => (
            <article className="about-statement" id={`belief-${index + 1}`} key={belief.title}>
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
          <img src="/assets/esther.jpg" alt="Esther Bawo Tsotso, founder of Flowst" />
        </div>
        <div className="about-founder__copy">
          <Eyebrow>The founder story</Eyebrow>
          <h2>It began with the gap between recognition and explanation.</h2>
          <p>Founder Esther Bawo Tsotso could often recognize an answer after years of courses and tutorials, yet explaining the same idea aloud exposed what had not become usable knowledge. Closing the material and explaining it back brought a different kind of clarity, and a question: as AI becomes more capable, how do people become more capable alongside it?</p>
          <div className="about-founder__notes">
            <p><strong>Built from Nigeria</strong><span>Esther is a Nigerian software engineer, former educator, and media professional, finishing a Software Engineering degree at Miva Open University.</span></p>
            <p><strong>Built by a learner</strong><span>Flowst grows from firsthand experience with self-directed learning, anxiety, active explanation, and the need for a more supportive path.</span></p>
            <p><strong>Built by a former teacher</strong><span>Past classroom experience shapes Flowst’s pedagogy: begin with clear objectives, ask learners to recall and explain ideas, guide with questions and hints before revealing answers, and adapt the next step from observable evidence.</span></p>
          </div>
        </div>
      </section>

      <section className="about-ambition marketing-container">
        <Eyebrow>The long-term ambition</Eyebrow>
        <h2>From consuming information to becoming capable.</h2>
        <p>Flowst aims to become an intelligence and community layer for people growing into expertise, helping them understand, retain, apply, and show the accumulated evidence of learning as it happens. For young people growing up beside AI, the ambition is a safer path to becoming AI-native learners, builders, and co-creators.</p>
        <div className="about-ambition__path" aria-label="Flowst long-term learning path">
          <span><i>01</i><strong>Learn deeply</strong></span>
          <span><i>02</i><strong>Build with confidence</strong></span>
          <span><i>03</i><strong>Grow alongside others</strong></span>
        </div>
      </section>

      <ClosingStatement title="Follow Flowst as the vision becomes real." copy="Get occasional updates about the expanded learning experiences, product progress, and first opportunities to participate." source="useflowst.com/about" />
    </SiteShell>
  );
}