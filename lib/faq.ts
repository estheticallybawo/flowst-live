export interface FaqItem { question: string; answer: string; }
export interface FaqCategory { title: string; items: readonly FaqItem[]; }
export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { title: "Getting Started", items: [
    { question: "What is Flowst?", answer: "Flowst is a connected set of personalized, immersive, adaptive learning experiences across School, Home, and Canvas." },
    { question: "Can I use Flowst today?", answer: "The current guided-learning demo is available now. The expanded School, Home, and Canvas experiences are being developed." },
  ]},
  { title: "School", items: [
    { question: "Does Flowst replace teachers?", answer: "No. Teachers define objectives, review what students receive, and make instructional decisions in Flowst School." },
    { question: "Can a school use its own curriculum?", answer: "That is the intended model: trusted curriculum and teacher-defined objectives ground each experience." },
  ]},
  { title: "Home", items: [
    { question: "How does Flowst Home continue my learning?", answer: "It uses evidence from the previous session to help you recall, explain, apply, and take a useful next step." },
    { question: "Can I participate without using voice?", answer: "The expanded experience is designed to support multiple participation methods, including text and voice where available." },
  ]},
  { title: "Canvas", items: [
    { question: "What is Flowst Canvas?", answer: "Flowst Canvas is a planned visual learning space for drawing, diagrams, visual storytelling, spatial exploration, and artistic expression with Neo." },
    { question: "Does Neo create the work for the learner?", answer: "No. Neo guides visual exploration while the learner retains creative agency, makes the choices, and explains what their work communicates." },
  ]},
  { title: "Agents and Adaptation", items: [
    { question: "Who are the Flowst agents?", answer: "Miro prepares context, Kyla builds clarity, Amira teaches through conversation, Neo creates visual interactions, and Kai interprets learning evidence." },
    { question: "Does Flowst assign learning styles?", answer: "No. Flowst adapts from observable evidence and avoids fixed labels about how a person learns." },
  ]},
  { title: "Privacy and Data", items: [
    { question: "Are Canvas creations public?", answer: "Academic learning evidence is private, and Canvas creations are private by default. Creative work is shared only through an intentional, consent-aware experience." },
    { question: "Is the Privacy page final legal advice?", answer: "No. The published draft must receive legal review before the expanded product is deployed." },
  ]},
  { title: "Demo Access", items: [
    { question: "What does the current demo show?", answer: "It shows Flowst's earlier guided-learning agent flow. It does not yet represent the complete School, Home, and Canvas vision." },
    { question: "How can a school request a demonstration?", answer: "Use the Flowst School page or choose the school demonstration reason on the Contact page." },
  ]},
];