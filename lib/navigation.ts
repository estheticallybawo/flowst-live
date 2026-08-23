export interface NavigationItem {
  label: string;
  href: string;
  description: string;
}

export interface NavigationGroup {
  label: string;
  items: readonly NavigationItem[];
}

export const NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: "Product",
    items: [
      { label: "Flowst School", href: "/school", description: "Teacher-governed adaptive classroom experiences." },
      { label: "Flowst Home", href: "/home-learning", description: "Personal learning that continues with you." },
      { label: "Flowst Games", href: "/games", description: "Shared learning activities made to feel fun." },
    ],
  },
  {
    label: "Explore",
    items: [
      { label: "Agents", href: "/agents", description: "Meet Miro, Sofia, Amira, Neo, and Kai." },
      { label: "How Flowst adapts", href: "/how-flowst-adapts", description: "See how evidence shapes the next experience." },
      { label: "Blog", href: "/blog", description: "Ideas about learning, teaching, and thoughtful AI." },
      { label: "Product Updates", href: "/updates", description: "Follow what is changing across Flowst." },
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
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

