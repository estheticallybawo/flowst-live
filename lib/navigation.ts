import { FEATURES, type FeatureId } from "./features.ts";

export interface NavigationItem {
  label: string;
  href: string;
  description: string;
}

export interface NavigationGroup {
  label: string;
  items: readonly NavigationItem[];
}

const FEATURE_NAV_DESCRIPTIONS: Record<FeatureId, string> = {
  "understanding-feedback": "Express, assess, and revisit understanding with connected guides.",
  community: "Share selected progress, ask questions, and encourage others.",
  "agent-workspaces": "Dedicated spaces for individual guides within Flowst.",
  canvas: "Visual exploration and creative expression with Neo.",
  projects: "Physical and digital project building with Nyles.",
  airs: "Spoken practice with Misu, Amina, and Kai.",
};

export const NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: "Features",
    items: FEATURES.map((feature) => ({
      label: feature.name,
      href: feature.overviewHref ?? feature.href,
      description: FEATURE_NAV_DESCRIPTIONS[feature.id],
    })),
  },
  {
    label: "Explore",
    items: [
      { label: "At school", href: "/school", description: "Teacher-led classroom learning within Flowst." },
      { label: "At home", href: "/home-learning", description: "Continue learning beyond the classroom." },
      { label: "How Flowst adapts", href: "/how-flowst-adapts", description: "See how evidence shapes the next experience." },
      { label: "Articles", href: "/articles", description: "Perspectives and inside thoughts on learning, AI, and human potential." },
      { label: "Flowst Studios", href: "/#flowst-studios", description: "Watch the agents teach, explore ideas, and tell stories." },
      { label: "Careers", href: "/careers", description: "Join our remote-first, AI-native founding cohort." },
      { label: "Product Updates", href: "/updates", description: "Follow what is changing across Flowst." },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { label: "Misu · Plans", href: "/agents/misu", description: "Prepares focused learning paths and coordinates the agent team." },
      { label: "Kyla · Clarifies", href: "/agents/kyla", description: "Makes difficult concepts clearer and surfaces misconceptions." },
      { label: "Amina · Teaches", href: "/agents/amina", description: "Guides learning through voice, text, questions, and hints." },
      { label: "Neo · Visualizes", href: "/agents/neo", description: "Turns abstract ideas into visual and interactive experiences." },
      { label: "Nyles · Builds", href: "/agents/nyles", description: "Turns ideas into practical projects through guided planning and iteration." },
      { label: "Kai · Interprets", href: "/agents/kai", description: "Finds learning evidence and helps make progress visible." },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "FAQ", href: "/support/faq", description: "Answers about Flowst and its experiences." },
      { label: "Contact Us", href: "/support/contact", description: "Talk to the Flowst team." },
      { label: "Request a Feature", href: "/support/request-feature", description: "Tell us what would make Flowst more useful." },
      { label: "Partnerships", href: "/partnerships", description: "Build thoughtful learning experiences with Flowst." },
    ],
  },
] as const;

export const PRIMARY_LINKS = [
  { label: "About", href: "/about" },
] as const;

export const COMPANY_LINKS = [
  ...PRIMARY_LINKS,
  { label: "Partnerships", href: "/partnerships" },
  { label: "Careers", href: "/careers" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

