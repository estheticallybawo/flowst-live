import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { NotifyButton } from "@/components/marketing/Actions";

export const metadata: Metadata = {
  title: "Flowst Airs | Build verbal intelligence through spoken practice",
  description: "A coming-soon spoken-practice experience for independent adult learners. Plan with Misu, practise aloud with Amina, and reflect with Kai.",
  alternates: { canonical: "/airs" },
};

const team = [
  { id: "misu", name: "Misu", action: "Plan", image: "/assets/mascots/misu/avatar.png", copy: "Turn your goals, audience, and material into a plan you can review and approve." },
  { id: "amina", name: "Amina", action: "Practise", image: "/assets/mascots/amina/avatar.png", copy: "Recall ideas, explain your reasoning, and work through examples in a guided conversation." },
  { id: "kai", name: "Kai", action: "Reflect", image: "/assets/mascots/kai/avatar.png", copy: "Review feedback grounded in your saved attempts and choose a useful next step." },
] as const;

const chapters = [
  {
    id: "airs-verbal-intelligence",
    eyebrow: "Verbal intelligence",
    title: "Make ideas something you can express.",
    copy: "Recognizing an idea is a starting point. Airs is designed to help you retrieve it, organize your thinking, explain it in your own words, and respond when someone asks why. Guided spoken practice gives your views, opinions, and ideas room to develop.",
    points: [
      "Independent adult learners working through a course, article, or document",
      "Graduates preparing for interviews, presentations, and workplace discussions",
      "People building with AI who want to explain their code and the decisions behind it",
    ],
  },
  {
    id: "airs-session",
    eyebrow: "Your session",
    title: "Prepare. Speak. Reflect. Keep going.",
    copy: "Misu, Amina, and Kai are the only agents in Airs. Each has a clear role in a connected journey that begins with your goals and returns to evidence from your practice.",
    steps: [
      { title: "Set the direction with Misu", copy: "Share your background, purpose, and audience. Check that Misu has understood what you want to work on." },
      { title: "Review your material", copy: "Check the source content that will shape the session, then choose your focus and available time." },
      { title: "Approve your learning plan", copy: "Review the proposed objectives, make changes, and approve the plan before practice begins." },
      { title: "Think aloud with Amina", copy: "Enable your microphone when you are ready. Recall ideas, explain your reasoning, and try different examples. Ask for help or another attempt." },
      { title: "Look at the evidence with Kai", copy: "Review feedback connected to your saved attempts and source material, with a suggested exercise to work on next." },
      { title: "Continue from your Growth Home", copy: "Choose your next focus, revisit saved conversations in your Library, and build further evidence through practice." },
    ],
  },
  {
    id: "airs-material",
    eyebrow: "Start with your material",
    title: "Bring the idea you want to put into words.",
    copy: "Airs builds a session around material you can review, rather than asking you to begin with an empty conversation. You check what is included before it informs the plan and spoken practice.",
    points: [
      "Text-based PDFs, Word documents, and PowerPoint presentations",
      "Public repositories for exploring and explaining AI-assisted code",
      "Readable web pages and video transcripts",
    ],
  },
  {
    id: "airs-tides",
    eyebrow: "Growth through Tides",
    title: "Seven capabilities to practise over time.",
    copy: "Tides recognize completed growth cycles across seven capabilities. Your Growth Home brings the thread together, so the next session can build on evidence from earlier attempts and introduce fresh contexts.",
    points: [
      "Clear Explanation — organize an idea so someone else can follow it",
      "Verbal Retrieval — bring an idea back and express it without leaning on the source",
      "Conceptual Precision — distinguish concepts and describe their relationships accurately",
      "Reasoning Aloud — make the steps behind your thinking understandable",
      "Self-Monitoring — notice uncertainty and revise what you have said",
      "Transfer — use an idea in a different setting or problem",
      "Conversation Flow — respond to questions while keeping the thread connected",
    ],
  },
  {
    id: "airs-control",
    eyebrow: "Your pace and choices",
    title: "You decide when to speak and what comes next.",
    copy: "Your microphone stays off while you prepare. You choose when to enable it, can ask for help or another attempt during practice, and decide when to pause or end. Afterward, Kai's feedback points back to your saved work, giving you evidence to review before choosing the next focus.",
    points: [
      "Adjust and approve your plan before spoken practice",
      "Choose when to use your microphone and when to take a break",
      "Revisit saved conversations and evidence-linked feedback",
    ],
  },
] satisfies readonly ProductEditorialChapter[];

function AirsTeam() {
  return (
    <section className="airs-team" aria-labelledby="airs-team-title">
      <div className="airs-team__lead">
        <h2 id="airs-team-title">Three agents.<br />One connected practice.</h2>
        <p>Misu prepares the direction. Amina guides the conversation. Kai helps you reflect on what your practice shows.</p>
      </div>
      <ol className="airs-team__list">
        {team.map((agent) => (
          <li key={agent.id} data-agent={agent.id}>
            <img src={agent.image} alt="" width={160} height={160} />
            <p className="airs-team__action">{agent.action}</p>
            <h3><Link href={`/agents/${agent.id}`}>{agent.name}<span aria-hidden="true"> ↗</span></Link></h3>
            <p>{agent.copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AirsPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="airs"
        productName="Flowst Airs"
        eyebrow="Flowst Airs · Coming soon"
        title="Give your thoughts"
        accent="a stronger voice."
        intro="Build verbal intelligence through guided spoken practice. For independent adult learners who want to understand their material, express their thinking, and speak with greater confidence."
        cover={<AirsTeam />}
        railEyebrow="Inside Airs"
        railTitle="From an idea to a conversation."
        chapters={chapters}
      />
      <section className="airs-launch marketing-container" aria-labelledby="airs-launch-title">
        <span className="product-launch-status">Coming soon</span>
        <h2 id="airs-launch-title">Give your next idea a voice.</h2>
        <p>We're preparing the Flowst Airs launch. Get notified when this spoken-practice experience becomes available.</p>
        <div className="marketing-actions">
          <NotifyButton source="useflowst.com/airs" label="Get Airs launch updates" />
        </div>
      </section>
    </SiteShell>
  );
}
