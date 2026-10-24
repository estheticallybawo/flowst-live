export interface FaqItem { question: string; answer: string; }
export interface FaqCategory { title: string; items: readonly FaqItem[]; }
export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { title: "Getting Started", items: [
    { question: "What is Flowst?", answer: "Flowst is a dedicated learning platform and community for young people to explore their curiosity, build understanding, and learn with others. AI guidance, educators, and parents support that journey. Teachers use evidence from students' work to assess understanding and decide where support is needed. Parents can support learning beyond class and explore their own interests within the community." },
    { question: "Can I use Flowst today?", answer: "Flowst is preparing for launch. The initial release will bring together the learning community and a shared learning flow for understanding and feedback. Individual agent workspaces will be introduced progressively within Flowst. Join the launch list to get notified when it is ready." },
  ]},
  { title: "School", items: [
    { question: "Does Flowst replace teachers?", answer: "No. Teachers define objectives, review what students receive, and make instructional decisions in Flowst School." },
    { question: "Can a school use its own curriculum?", answer: "That is the intended model: trusted curriculum and teacher-defined objectives ground each experience." },
    { question: "How can a school request a demonstration?", answer: "Use the Flowst School page or choose the school demonstration reason on the Contact page." },
  ]},
  { title: "Home", items: [
    { question: "How does Flowst Home continue my learning?", answer: "It uses evidence from the previous session to help you recall, explain, apply, and take a useful next step." },
    { question: "Can I participate without using voice?", answer: "The expanded experience is designed to support multiple participation methods, including text and voice where available." },
  ]},
  { title: "Canvas", items: [
    { question: "What is Flowst Canvas?", answer: "Flowst Canvas is a planned visual learning space for drawing, diagrams, visual storytelling, spatial exploration, and artistic expression with Neo." },
    { question: "Does Neo create the work for the learner?", answer: "No. Neo guides visual exploration while the learner retains creative agency, makes the choices, and explains what their work communicates." },
  ]},
  { title: "Projects", items: [
    { question: "What is Flowst Projects?", answer: "Flowst Projects is a coming-soon use case where young people take on purposeful challenges and co-build physical or digital products with Nyles." },
    { question: "What can learners build?", answer: "Challenges may lead to apps, websites, games, media, models, prototypes, devices, growing projects, designed objects, or combined physical and digital work. These are illustrative possibilities, not a fixed catalogue." },
    { question: "Does Nyles build the product for the learner?", answer: "No. Nyles guides planning, documentation, testing, and improvement while learners do the building. Appropriate adults, teachers, mentors, or specialists approve tools and materials and supervise physical risk." },
  ]},
  { title: "Agents and Adaptation", items: [
    { question: "Who are the Flowst agents?", answer: "Misu prepares context, Kyla builds clarity, Amina teaches through conversation, Neo creates visual interactions, Nyles guides projects from idea to iteration, and Kai interprets learning evidence." },
    { question: "Does Flowst assign learning styles?", answer: "No. Flowst adapts from observable evidence and avoids fixed labels about how a person learns." },
  ]},
  { title: "Privacy and Data", items: [
    { question: "Are Canvas creations public?", answer: "Academic learning evidence is private, and Canvas creations are private by default. Joining the community does not give parents or other members automatic access to a learner's private academic feedback. Creative work is shared only through an intentional, consent-aware experience." },
    { question: "Is the Privacy page final legal advice?", answer: "No. The published draft must receive legal review before the expanded product is deployed." },
  ]},
];
