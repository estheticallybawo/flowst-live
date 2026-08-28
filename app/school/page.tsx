import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { SchoolDemoButton } from "./SchoolDemoButton";

export const metadata: Metadata = { title: "Flowst School | Teacher-governed adaptive learning", description: "Build teacher-governed classroom learning experiences with personalized feedback each student can use." };

const chapters = [
  {
    id: "school-authority",
    eyebrow: "The classroom context",
    title: "Teacher authority is part of the product.",
    copy: "Flowst School begins with the curriculum and objectives a teacher chooses. AI can help prepare and adapt, but it does not decide what belongs in the classroom.",
    points: ["Teachers approve content before students receive it", "Objectives keep every activity academically grounded", "Boundaries remain visible and changeable"],
  },
  {
    id: "school-experience",
    eyebrow: "The experience",
    title: "From curriculum to the next teaching decision.",
    copy: "Each part of the workflow is designed to give teachers leverage without giving away control.",
    steps: [
      { title: "Start with your curriculum", copy: "Upload trusted material and define the learning objectives students need to reach." },
      { title: "Prepare without starting from scratch", copy: "Miro organizes grounded context and drafts the lesson structure around those objectives." },
      { title: "Review before students see it", copy: "Teachers approve the lesson, visuals, activities, and academic boundaries." },
      { title: "Teach with classroom assistance", copy: "Amira supports explanations while Neo creates diagrams and interactive ways into the idea." },
      { title: "Continue beyond the lesson", copy: "Send objective-linked practice that carries the classroom context forward." },
      { title: "See the learning behind the score", copy: "Kai surfaces recall, explanation quality, misconceptions, and where support is still needed." },
      { title: "Give feedback the learner can use", copy: "Show what is secure, what needs attention, and a focused next step linked to the approved objective." },
      { title: "Make the next decision", copy: "The teacher chooses whether to continue, reinforce, adjust, or intervene." },
    ],
  },
  {
    id: "school-feedback",
    eyebrow: "Personalized feedback",
    title: "Personalized for each learner. Governed by the teacher.",
    copy: "Within teacher-approved learning objectives, Flowst uses evidence from each student's current work to provide feedback they can act on. Students see what they understand, where their thinking needs attention, and what to try next, while the teacher retains authority over goals, expectations, and classroom decisions.",
    points: ["Connect feedback to teacher-approved objectives", "Distinguish secure understanding from unclear or incomplete thinking", "Recommend a focused next step while keeping the teacher in control"],
  },
  {
    id: "school-safeguards",
    eyebrow: "Evidence and safeguards",
    title: "Useful signals, held inside clear boundaries.",
    copy: "Classroom evidence should help a teacher decide what to do next. It should not reduce a learner to a score or expose academic records publicly.",
    points: ["Evidence remains linked to the approved objective", "Learner records stay private", "Teachers choose the next instructional response"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function SchoolPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="school"
        productName="Flowst School"
        title="Teach the class."
        accent="Reach the individual."
        intro="A teacher-governed classroom experience that turns shared objectives into responsive learning paths and personalized feedback each student can use."
        image="/assets/products/flowst-school.png"
        imageAlt="A teacher leading an interactive class while Flowst agents support a lesson about photosynthesis"
        imageLabel="Personalized feedback, teacher-governed"
        railEyebrow="Inside School"
        railTitle="Teacher authority runs through every chapter."
        chapters={chapters}
      />

      <section className="closing-statement marketing-container">
        <div className="closing-statement__copy">
          <p className="closing-statement__intro">Tell us about your curriculum, learners, and the classroom problem you want to solve.</p>
          <h2>Explore a teacher-governed Flowst School experience.</h2>
          <div className="marketing-actions"><SchoolDemoButton /></div>
        </div>
        <div className="closing-statement__image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/flowsthero.png" alt="The Flowst learning experience" />
        </div>
      </section>
    </SiteShell>
  );
}