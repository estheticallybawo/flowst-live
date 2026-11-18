export interface Article {
  slug: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  publishedTime: string;
  readingTime: string;
  audioSrc?: string;
  cover?: { src: string; alt: string };
  author: {
    name: string;
    role: string;
    image: string;
  };
  tags: readonly string[];
}

export const ARTICLES: readonly Article[] = [
  {
    slug: "what-children-watch-can-shape-what-they-build",
    title: "What children watch can shape what they build",
    titleAccent: "what they build",
    subtitle: "On childhood stories, young Africans, and the futures we help them imagine.",
    excerpt:
      "A joke about getting a PhD in robotics sent me back to a question I think about while building Flowst. How do we help young people imagine what they could create?",
    publishedAt: "November 2026",
    publishedTime: "2026-11-17",
    readingTime: "2 min read",
    audioSrc: "/assets/articles/what-children-watch.mp3",
    cover: {
      src: "/assets/articles/imagining-the-future.webp",
      alt: "Six animated Flowst agents gather around a table with books and a laptop",
    },
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["Imagination", "Learning Design", "Future of Learning"],
  },
  {
    slug: "flowstate-engineering",
    title: "FlowState Engineering: A Proposed framework for designing intelligent systems for learning",
    titleAccent: "designing intelligent systems for learning",
    subtitle: "The intelligence orchestration framework behind Flowst’s agents and product design.",
    excerpt:
      "Eight questions shape what Flowst’s agents can do, how they behave, and how we design the experience around them.",
    publishedAt: "November 2026",
    publishedTime: "2026-11-15",
    readingTime: "2 min read",
    cover: {
      src: "/assets/articles/flowstate-workbench.webp",
      alt: "A learner studies a cardboard bridge prototype at a workbench",
    },
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["Learning Design", "Flow State", "AI in Education"],
  },
  {
    slug: "why-ai-native-builders-need-curiosity",
    title: "Why the next generation of AI-native builders need to know a little about everything",
    titleAccent: "know a little about everything",
    subtitle:
      "What my first radio internship taught me about curiosity, and why that lesson is shaping what we build at Flowst.",
    excerpt:
      "AI can help young people build across disciplines. They need the chance to discover those disciplines early enough to imagine what they might build.",
    publishedAt: "November 2026",
    publishedTime: "2026-11-15",
    readingTime: "2 min read",
    cover: {
      src: "/assets/articles/radio-studio.webp",
      alt: "A microphone, headphones, and an open notebook in a radio studio",
    },
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["AI-Native Building", "Curiosity", "Future of Learning"],
  },
  {
    slug: "can-the-race-to-asi-produce-a-psychological-ceiling",
    title: "Can the Race to ASI Produce a Psychological Ceiling for Human Potential?",
    cover: {
      src: "/assets/articles/asi-ceiling.webp",
      alt: "A person climbing a concrete staircase looks up at a glass ceiling",
    },
    titleAccent: "Psychological Ceiling for Human Potential?",
    subtitle:
      "Why framing machines as the inevitable apex of intelligence risks tricking humanity into learned helplessness—and how we should shatter that ceiling before it hardens.",
    excerpt:
      "If people believe a digital 'god' is coming that will instantly out-think, out-create, and out-discover them, the natural response is to stop trying. Why struggle to climb a mountain when a machine can teleport to the top?",
    publishedAt: "November 2026",
    publishedTime: "2026-11-10",
    readingTime: "5 min read",
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["Artificial Super Intelligence", "Human Potential", "Flow State", "Future of Learning"],
  },
  {
    slug: "ai-isnt-breaking-education-its-exposing-the-gap",
    title: "AI Isn't as Disruptive as We Think. It's Holding Up a Mirror.",
    cover: {
      src: "/assets/articles/classroom-mirror.webp",
      alt: "A mirror on a school desk reflects empty rows of desks and a chalkboard",
    },
    titleAccent: "It's Holding Up a Mirror.",
    subtitle:
      "What if the real challenge isn’t AI’s effect on education, but what AI is revealing about how education was designed in the first place?",
    excerpt:
      "AI isn’t breaking education—it’s reflecting flaws in systems that never recognized they were flawed. As an educator, student, and software engineer, here is why the opportunity isn't replacing teachers, but finally understanding how learners think.",
    publishedAt: "November 2026",
    publishedTime: "2026-11-17",
    readingTime: "4 min read",
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["AI in Education", "Learning Science", "Flow State", "Future of Learning"],
  },
] as const;

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
