import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ProductEditorialLayout, type ProductEditorialChapter } from "@/components/marketing/ProductEditorial";
import { ClosingStatement } from "@/components/marketing/Primitives";

export const metadata: Metadata = {
  title: "Flowst Projects | Learn by making with Nyles",
  description: "A coming-soon project-building experience where young people co-build physical or digital products with Nyles.",
};

const chapters = [
  {
    id: "projects-learning",
    eyebrow: "A different way to learn",
    title: "Build something you can test, explain, and improve.",
    copy: "Flowst Projects is being developed for young people, especially junior and senior secondary learners, to strengthen practical thinking through making. Each challenge leads toward a physical product, digital product, or a project combining both.",
    points: ["Learn concepts through practical decisions", "Turn knowledge into something usable", "Build confidence through testing and iteration"],
  },
  {
    id: "projects-journey",
    eyebrow: "From challenge to product",
    title: "Make progress one useful step at a time.",
    copy: "Each project begins with a purposeful challenge and moves through a structured building process. Learners remain responsible for the ideas, decisions, and finished work.",
    steps: [
      { title: "Meet the challenge", copy: "Begin with a problem or opportunity worth exploring." },
      { title: "Understand the problem", copy: "Investigate the people, context, needs, and constraints involved." },
      { title: "Shape an idea", copy: "Compare possible directions and choose what to develop." },
      { title: "Plan the build", copy: "Define the outcome, tools, materials, tasks, and checkpoints." },
      { title: "Make a first version", copy: "Create a model, prototype, draft, or working product." },
      { title: "Test it", copy: "Observe what works and where the product falls short." },
      { title: "Improve it", copy: "Use evidence and feedback to revise the work." },
      { title: "Present the product", copy: "Explain the decisions, process, result, and learning." },
    ],
  },
  {
    id: "projects-nyles",
    eyebrow: "Nyles · Co-Build Agent · Coming soon",
    title: "Guidance for the next useful step.",
    copy: "Nyles is being built to help learners understand a challenge, organize their ideas, plan the work, choose suitable tools or materials, document progress, test what they make, and decide what to improve next. His role follows a clear rhythm: Imagine, Plan, Build, Improve.",
    points: ["Break ambitious projects into achievable stages", "Keep research, plans, decisions, and revisions connected", "Ask questions and offer guidance without taking over the work"],
  },
  {
    id: "projects-possibilities",
    eyebrow: "Physical and digital making",
    title: "More than one way to build.",
    copy: "Challenges can lead to apps, websites, games, media, models, prototypes, devices, growing projects, designed objects, or practical responses to needs in a learner's community. These examples show the range being explored rather than a fixed challenge catalogue.",
    points: ["Build a physical product", "Create a digital product", "Combine physical and digital ideas"],
  },
  {
    id: "projects-safety",
    eyebrow: "Human responsibility",
    title: "Young people do the building. People keep responsibility.",
    copy: "Nyles can guide the process, but he does not operate equipment, approve physical safety, or build the product for the learner. Appropriate adults, teachers, mentors, or specialists review materials and supervise activities involving tools or real-world risk.",
    points: ["Learners retain creative ownership", "Tools and materials require appropriate approval", "Physical work receives suitable human supervision"],
  },
] satisfies readonly ProductEditorialChapter[];

export default function ProjectsPage() {
  return (
    <SiteShell>
      <ProductEditorialLayout
        product="projects"
        productName="Flowst Projects"
        title="Learn by making."
        accent="Turn ideas into products."
        intro="A coming-soon project-building experience where young people take on purposeful challenges and co-build physical or digital products with Nyles."
        image="/assets/products/flowst-projects.png"
        imageAlt="Young people building a physical prototype and digital product with guidance from Nyles"
        imageLabel="Co-Build Projects with Nyles"
        railEyebrow="Inside Projects"
        railTitle="From challenge to finished work."
        chapters={chapters}
      />

      <ClosingStatement
        title="Build something that makes learning tangible."
        copy="Flowst Projects and Nyles are still being developed. Follow the work and hear when project-building opportunities become available."
        source="useflowst.com/projects"
        primaryLabel="Get project updates"
        secondaryHref="/agents/nyles"
        secondaryLabel="Meet Nyles"
      />
    </SiteShell>
  );
}