import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PartnerCommunity } from "@/components/marketing/PartnerCommunity";

const description = "It takes a village to build better learning. Partner with Flowst to make learners’ growth visible and equip educators to meet individual learning needs.";
const contactHref = "/support/contact?reason=partnership";

export const metadata: Metadata = {
  title: "Corporate partnerships | Flowst",
  description,
  alternates: { canonical: "/partnerships" },
  openGraph: { title: "Corporate partnerships | Flowst", description, images: ["/assets/partners/partnership-architecture.png"] },
  twitter: { card: "summary_large_image", title: "Corporate partnerships | Flowst", description, images: ["/assets/partners/partnership-architecture.png"] },
};

const approach = [
  { title: "Find the shared ambition", copy: "Start with your organization’s education priorities, the people you want to support, and where our goals meet." },
  { title: "Shape the contribution", copy: "Agree a practical scope, responsibilities, resources, and how your contribution and brand will be represented." },
  { title: "Define progress together", copy: "Set out the intended benefit and how we will review the work as the collaboration develops." },
] as const;

const questions = [
  {
    question: "What can a corporate partnership involve?",
    answer: "Teacher development, learning technology, school access, industry exposure, or educational media. Contributions may include funding, resources, expertise, or access to facilities, shaped around a clearly defined collaboration.",
  },
  {
    question: "How will our brand be represented?",
    answer: "Brand acknowledgment and any joint communication are agreed as part of the partnership scope. We discuss how your organization’s contribution is described and where its identity appears before that material is published.",
  },
  {
    question: "How are teachers involved?",
    answer: "Practical AI training and teacher feedback are central to our approach. Flowst is being developed around lesson preparation, classroom support, and assessment, with educators helping us understand whether the assistance fits their work.",
  },
  {
    question: "What should we include in an inquiry?",
    answer: "Tell us about your organization, your education priorities, and the expertise, resources, or opportunities you could contribute. That gives us a useful starting point for discussing alignment and scope.",
  },
] as const;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M5 12h14m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function PartnershipContact() {
  return <a className="partnership-button" href={contactHref}>Discuss a partnership<span className="partnership-button__icon"><Arrow diagonal /></span></a>;
}

export default function PartnershipsPage() {
  return (
    <SiteShell>
      <div className="partnership-page">
        <section className="partnership-hero marketing-container" aria-labelledby="partnership-title">
          <div className="partnership-hero__copy">
            <p className="partnership-kicker"><span aria-hidden="true" />Corporate partnerships</p>
            <h1 id="partnership-title">It takes{" "}<span>a village.</span></h1>
            <p className="partnership-hero__intro">Partner with Flowst to make learners’ growth visible, equip educators to meet individual learning needs, and open more opportunities to learn. Better learning is a shared effort.</p>
            <div className="partnership-hero__actions">
              <PartnershipContact />
              <a className="partnership-text-link" href="#our-partners">Meet our partner<Arrow /></a>
            </div>
          </div>
          <figure className="partnership-hero__art">
            <Image src="/assets/partners/partnership-architecture.png" alt="" width={1254} height={1254} sizes="(max-width: 767px) 94vw, 46vw" priority />
            <figcaption>Shared ambition. More possibilities.</figcaption>
          </figure>
        </section>

        <PartnerCommunity />

        <div className="partnership-purpose marketing-container">
          <section aria-labelledby="partnership-problem-title">
            <h2 id="partnership-problem-title"><span className="partnership-purpose__label">The problem</span>{" "}Learning is more than consuming content.</h2>
            <p>For generations, learning has often meant receiving the same content in the same way, with limited room for how each person learns.</p>
            <p>Finishing content alone doesn’t show what a learner understands, how their capabilities are developing, or the support they need next.</p>
          </section>
          <section aria-labelledby="partnership-mission-title">
            <h2 id="partnership-mission-title"><span className="partnership-purpose__label">Our mission</span>{" "}Make growth visible.</h2>
            <p>We don’t just build software; we build tools that provide measurable feedback for learners and educators alike.</p>
            <p>Our goal is to show learners how their capabilities improve over time, while giving educators the insight and tools to respond to each learner’s needs.</p>
          </section>
        </div>

        <section className="partnership-foundation marketing-container" id="teachers-first" aria-labelledby="teachers-first-title">
          <div className="partnership-foundation__inner">
            <div className="partnership-foundation__copy">
              <h2 id="teachers-first-title">AI for learning starts with educators.</h2>
              <p>Before we bring AI to students, we need to equip the people teaching them. That means practical AI training and support for the work teachers already do.</p>
              <p>Our design goal is support that fits existing routines, without adding another layer of work for teachers.</p>
            </div>
            <div className="partnership-foundation__practice">
              <dl>
                <div><dt>Lesson preparation</dt><dd>Develop plans and materials around the teacher’s objectives.</dd></div>
                <div><dt>Classroom support</dt><dd>Prepare activities and work through ideas with an assistant.</dd></div>
                <div><dt>Assessing understanding</dt><dd>Use students’ explanations and work to see where support is needed.</dd></div>
              </dl>
              <p className="partnership-foundation__note">Shaped by teacher feedback, with educators retaining instructional decisions.</p>
            </div>
          </div>
        </section>

        <section className="partnership-opportunities marketing-container" id="partnership-paths" aria-labelledby="partnership-opportunities-title">
          <div className="partnership-section-heading">
            <h2 id="partnership-opportunities-title">Your expertise.<br />A wider world of learning.</h2>
            <p>We work with companies and brands to connect their education priorities with a practical contribution. Together, we can create more ways to access learning and experience what lies beyond the classroom.</p>
          </div>
          <div className="partnership-opportunities__grid">
            <article className="partnership-opportunity">
              <span className="partnership-opportunity__symbol" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><rect x="8" y="10" width="32" height="23" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M18 39h12m-6-6v6M16 18h16m-16 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></span>
              <div><h3>Put technology within reach.</h3><p>Widen access to learning technology through resources, equipment, and school access. Support thoughtful AI use that helps educators and learners question responses and strengthen their own judgment.</p></div>
            </article>
            <article className="partnership-opportunity">
              <span className="partnership-opportunity__symbol" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M8 39V15l16-7 16 7v24H8Zm16-31v31M8 15l16 7 16-7M15 25v7m18-7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <div><h3>Bring the wider world closer.</h3><p>Open doors through workplace visits, practical activities, industry connections, and educational media for students, teachers, and school owners. Exposure is part of learning, too.</p></div>
            </article>
          </div>
        </section>

        <section className="partnership-process marketing-container" aria-labelledby="partnership-process-title">
          <div className="partnership-process__intro">
            <h2 id="partnership-process-title">Clear expectations.<br />Shared direction.</h2>
            <p>A considered partnership starts with a conversation and takes shape around a contribution we can define together.</p>
            <a className="partnership-text-link" href={contactHref}>Start a conversation<Arrow /></a>
          </div>
          <ol className="partnership-process__steps">
            {approach.map((step, index) => (
              <li key={step.title}><span className="partnership-process__number">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>
            ))}
          </ol>
        </section>

        <section className="partnership-questions marketing-container" aria-labelledby="partnership-questions-title">
          <div><h2 id="partnership-questions-title">A few useful details.</h2><p>Before we start the conversation.</p></div>
          <div className="partnership-questions__list">
            {questions.map((item) => <details key={item.question}><summary><span>{item.question}</span><span className="partnership-questions__toggle" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}
          </div>
        </section>

        <section className="partnership-invitation marketing-container" aria-labelledby="partnership-invitation-title">
          <div><h2 id="partnership-invitation-title">Be part of<br />the village.</h2><p>Bring your organization’s expertise, resources, and reach to the shared work of helping learners grow. Let’s shape a contribution with a clear purpose.</p></div>
          <PartnershipContact />
        </section>
      </div>
    </SiteShell>
  );
}
