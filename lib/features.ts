import type { AgentId } from "./agents.ts";

export type FeatureId = "understanding-feedback" | "community" | "agent-workspaces" | "canvas" | "projects" | "airs";

export interface FeatureDefinition {
  id: FeatureId;
  name: string;
  category: "community" | "collaborative" | "workspace";
  agentIds: readonly AgentId[];
  href: string;
  overviewHref?: string;
  summary: string;
  releasePhase: "initial" | "progressive" | "upcoming";
}

export const RELEASE_LABELS = {
  initial: "At launch",
  progressive: "Introduced progressively",
  upcoming: "Coming soon",
} as const;

export const FEATURES: readonly FeatureDefinition[] = [
  {
    id: "understanding-feedback",
    name: "Understanding and feedback",
    category: "collaborative",
    agentIds: ["misu", "kyla", "amina", "kai"],
    href: "/how-flowst-adapts",
    overviewHref: "/#how-learning-works",
    summary: "A student explains an idea. The guides ask questions, clarify, and offer hints. The student reflects and tries again, while their teacher sees evidence of understanding and chooses what comes next.",
    releasePhase: "initial",
  },
  {
    id: "community",
    name: "Learning community",
    category: "community",
    agentIds: [],
    href: "/support/faq",
    overviewHref: "/#community",
    summary: "An interest becomes a conversation. Learners share selected progress, ask questions, and encourage one another, with parents and educators learning alongside them. Private academic feedback stays separate from what people choose to share.",
    releasePhase: "initial",
  },
  {
    id: "agent-workspaces",
    name: "Agent workspaces",
    category: "workspace",
    agentIds: ["misu", "kyla", "amina", "neo", "nyles", "kai"],
    href: "/#agent-workspaces",
    summary: "Sometimes an idea needs a drawing. Sometimes it needs to be built. Individual guides will have dedicated spaces for these different ways of learning, introduced progressively within Flowst.",
    releasePhase: "progressive",
  },
  {
    id: "canvas",
    name: "Canvas with Neo",
    category: "workspace",
    agentIds: ["neo"],
    href: "/games",
    summary: "Give an idea a shape through drawing, diagrams, and visual stories. Neo supports exploration while the learner makes the creative choices.",
    releasePhase: "upcoming",
  },
  {
    id: "projects",
    name: "Projects with Nyles",
    category: "workspace",
    agentIds: ["nyles"],
    href: "/projects",
    summary: "Follow a question into something you can make. Nyles guides planning, building, testing, and improvement as learners turn ideas into physical or digital projects.",
    releasePhase: "upcoming",
  },
  {
    id: "airs",
    name: "Airs",
    category: "collaborative",
    agentIds: ["misu", "amina", "kai"],
    href: "/airs",
    summary: "Airs gives independent adult learners room to put their thinking into words. Misu, Amina, and Kai support spoken practice, reflection, and feedback.",
    releasePhase: "upcoming",
  },
];

export function getFeatureById(id: FeatureId): FeatureDefinition {
  const feature = FEATURES.find((item) => item.id === id);
  if (!feature) throw new Error(`Unknown Flowst feature: ${id}`);
  return feature;
}
