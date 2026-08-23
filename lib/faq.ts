export interface FaqItem { question: string; answer: string; }
export interface FaqCategory { title: string; items: readonly FaqItem[]; }
export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  { title: "Getting Started", items: [
    { question: "What is Flowst?", answer: "Flowst is a connected set of personalized, immersive, adaptive learning experiences across School, Home, and Games." },
    { question: "Can I use Flowst today?", answer: "The current guided-learning demo is available now. The expanded School, Home, and Games experiences are being developed." },
  ]},
  { title: "School", items: [
    { question: "Does Flowst replace teachers?", answer: "No. Teachers define objectives, review what students receive, and make instructional decisions in Flowst School." },
    { question: "Can a school use its own curriculum?", answer: "That is the intended model: trusted curriculum and teacher-defined objectives ground each experience." },
  ]},
  { title: "Home", items: [
    { question: "How does Flowst Home continue my learning?", answer: "It uses evidence from the previous session to help you recall, explain, apply, and take a useful next step." },
    { question: "Can I participate without using voice?", answer: "The expanded experience is designed to support multiple participation methods, including text and voice where available." },
  ]},
  { title: "Games", items: [
    { question: "Where can Flowst Games be played?", answer: "The vision includes homes, schools, restaurants, events, and community spaces." },
    { question: "Do game leaderboards expose school records?", answer: "No. Public game aliases and scores remain separate from private academic evidence." },
  ]},
  { title: "Agents and Adaptation", items: [
    { question: "Who are the Flowst agents?", answer: "Miro prepares context, Sofia builds clarity, Amira teaches through conversation, Neo creates visual interactions, and Kai interprets learning evidence." },
    { question: "Does Flowst assign learning styles?", answer: "No. Flowst adapts from observable evidence and avoids fixed labels about how a person learns." },
  ]},
  { title: "Privacy and Data", items: [
    { question: "What learning data becomes public?", answer: "Academic learning evidence is private. Only selected Games aliases, scores, badges, and rankings are intended for public display." },
    { question: "Is the Privacy page final legal advice?", answer: "No. The published draft must receive legal review before the expanded product is deployed." },
  ]},
  { title: "Demo Access", items: [
    { question: "What does the current demo show?", answer: "It shows Flowst's earlier guided-learning agent flow. It does not yet represent the complete School, Home, and Games vision." },
    { question: "How can a school request a demonstration?", answer: "Use the Flowst School page or choose the school demonstration reason on the Contact page." },
  ]},
];

