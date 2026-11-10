export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  tags: readonly string[];
}

export const ARTICLES: readonly Article[] = [
  {
    slug: "can-the-race-to-asi-produce-a-psychological-ceiling",
    title: "Can the Race to ASI Produce a Psychological Ceiling for Human Potential?",
    subtitle:
      "Why framing machines as the inevitable apex of intelligence risks tricking humanity into learned helplessness—and how we must shatter that ceiling before it hardens.",
    excerpt:
      "If people believe a digital 'god' is coming that will instantly out-think, out-create, and out-discover them, the natural response is to stop trying. Why struggle to climb a mountain when a machine can teleport to the top?",
    publishedAt: "November 2026",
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
    title: "AI Isn't the Problem in Education. It's Holding Up a Mirror to It.",
    subtitle:
      "Why the panic over students getting instant answers misses the real issue—and how our obsession with one-way content delivery created the vulnerability AI is now exposing.",
    excerpt:
      "For generations, education has followed an identical loop: serve information, hope the student figures out how to apply it, and judge them months later on memory. AI is doing the exact same thing, only faster. The panic we feel isn't about AI—it's about the gap in individual understanding we've ignored for too long.",
    publishedAt: "November 2026",
    readingTime: "6 min read",
    author: {
      name: "Esther Bawo Tsotso",
      role: "Founder, The Flowst Experience",
      image: "/assets/esther.jpg",
    },
    tags: ["AI in Education", "Learning Science", "Assessment", "Individual Understanding"],
  },
] as const;

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
