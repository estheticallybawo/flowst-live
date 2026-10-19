export type AgentId = "misu" | "kyla" | "amina" | "neo" | "nyles" | "kai";

export type FeatureStatus = "Live" | "Coming soon" | "Beta" | "Deprecated";
export type ContextLabel = "Prepares the experience" | "Builds clarity" | "Teaches through conversation" | "Makes learning visual" | "Builds projects with you" | "Finds learning evidence";

export interface AgentFlowStep { title: string; description?: string; }
export interface AgentModel { name: string; voice?: string; }
export interface AgentAssets { avatar: string; portrait: string; }
export interface AgentProfile {
  id: AgentId;
  name: string;
  role: string;
  world: string;
  status: FeatureStatus;
  contextLabel: ContextLabel;
  summary: string;
  promise: string;
  personality: string[];
  bestFor: string[];
  flowName: string;
  flow: AgentFlowStep[];
  model: AgentModel;
  goals: string[];
  teachingNotes?: string[];
  tags: string[];
  assets: AgentAssets;
}

export const AGENTS: readonly AgentProfile[] = [
  {
    id: "misu",
    name: "Misu",
    role: "Learning Planner",
    world: "Preparation and continuity",
    status: "Live",
    contextLabel: "Prepares the experience",
    summary: "Misu turns trusted material, objectives, recent evidence, and available time into a focused learning path.",
    promise: "Prepare the right context and keep each learning session focused.",
    personality: ["Calm", "Structured", "Observant", "Strategic"],
    bestFor: ["Grounding experiences in trusted material", "Keeping objectives visible", "Connecting one session to the next", "Coordinating the other agents without taking human authority"],
    flowName: "Misu's role",
    flow: [
      { title: "Ground", description: "Begin with teacher-approved or learner-chosen material." },
      { title: "Plan", description: "Shape a focused route around objectives, evidence, and time." },
      { title: "Coordinate", description: "Bring in Kyla, Amina, Neo, Nyles, and Kai when their roles are useful." },
      { title: "Continue", description: "Carry relevant context into the next experience." },
    ],
    model: { name: "Flowst orchestration layer" },
    goals: ["Make sessions purposeful", "Protect academic context", "Reduce setup work", "Keep the product system connected"],
    teachingNotes: ["Misu proposes structure; teachers retain authority in Flowst School.", "Misu does not independently define school curriculum or objectives."],
    tags: ["Context", "Objectives", "Continuity"],
    assets: { avatar: "/assets/mascots/misu/avatar.png", portrait: "/assets/mascots/misu/portrait.png" },
  },
  {
    id: "kyla",
    name: "Kyla",
    role: "Clarity Agent",
    world: "Concept clarity",
    status: "Live",
    contextLabel: "Builds clarity",
    summary: "Kyla helps a learner find the clearest way into a difficult idea before practice becomes more demanding.",
    promise: "Reduce confusion, reveal the core idea, and prepare the learner to explain it in their own words.",
    personality: ["Patient", "Warm", "Precise", "Plain-spoken"],
    bestFor: ["Breaking down unfamiliar concepts", "Finding a clearer analogy or comparison", "Checking early misconceptions", "Preparing the learner to explain what they understand"],
    flowName: "Kyla's role",
    flow: [
      { title: "Locate", description: "Identify the part of the idea that is still unclear." },
      { title: "Clarify", description: "Use a concise explanation, analogy, comparison, or example." },
      { title: "Check", description: "Ask the learner to restate the core idea without copying." },
      { title: "Prepare", description: "Hand a clearer concept into conversation, visualization, or practice." },
    ],
    model: { name: "Grounded concept-clarity layer", voice: "Patient, concise, and concrete" },
    goals: ["Reduce avoidable cognitive load", "Make the core idea visible", "Correct misconceptions early", "Prepare learners for active explanation"],
    teachingNotes: ["Kyla works within approved source material and learning objectives.", "Clarity support does not replace teacher judgment or assign a fixed learner label."],
    tags: ["Clarity", "Concepts", "Misconceptions"],
    assets: { avatar: "/assets/mascots/kyla/kyla-avatar.png", portrait: "/assets/mascots/kyla/kyla.jpeg" },
  },
  {
    id: "amina",
    name: "Amina",
    role: "Conversational Teaching Assistant",
    world: "Explanation and guided dialogue",
    status: "Live",
    contextLabel: "Teaches through conversation",
    summary: "Amina helps learners work through an idea using clear explanations, questions, voice, text, and guided hints.",
    promise: "Make difficult ideas easier to enter without taking the thinking away from the learner.",
    personality: ["Warm", "Patient", "Curious", "Plain-spoken"],
    bestFor: ["Explaining an idea in another way", "Inviting self-explanation", "Supporting voice or text participation", "Giving hints before revealing answers"],
    flowName: "Amina's role",
    flow: [
      { title: "Listen", description: "Notice what the learner is trying to say or solve." },
      { title: "Explain", description: "Offer a grounded explanation suited to the current evidence." },
      { title: "Prompt", description: "Use questions and graduated hints to keep the learner thinking." },
      { title: "Hand back", description: "Return the idea to the learner for explanation or application." },
    ],
    model: { name: "Grounded conversational teaching", voice: "Warm, calm, and direct" },
    goals: ["Support understanding", "Encourage active participation", "Make help feel low-pressure", "Avoid immediate answer exposure"],
    teachingNotes: ["Amina stays inside the approved objective and source context.", "A learner can choose text or voice where those modes are available."],
    tags: ["Explain", "Dialogue", "Hints"],
    assets: { avatar: "/assets/mascots/amina/avatar.png", portrait: "/assets/mascots/amina/portrait.png" },
  },
  {
    id: "neo",
    name: "Neo",
    role: "Visual Learning Designer",
    world: "Visuals and interaction",
    status: "Coming soon",
    contextLabel: "Makes learning visual",
    summary: "Neo turns abstract ideas into diagrams, spatial explanations, visual comparisons, and interactive activities.",
    promise: "Help learners see and work with an idea in another form.",
    personality: ["Inventive", "Precise", "Playful", "Visual"],
    bestFor: ["Making relationships visible", "Building diagrams around an objective", "Turning explanations into interactions", "Supporting immersive and accessible participation"],
    flowName: "Neo's role",
    flow: [
      { title: "Interpret", description: "Identify the relationship or process the learner needs to see." },
      { title: "Compose", description: "Create an objective-linked visual or activity." },
      { title: "Invite", description: "Let the learner manipulate, compare, sort, or annotate." },
      { title: "Observe", description: "Return useful interaction evidence to the learning loop." },
    ],
    model: { name: "Objective-grounded visual generation" },
    goals: ["Make abstraction tangible", "Support immersive learning", "Create more ways to participate", "Keep visuals tied to purpose"],
    teachingNotes: ["Neo's classroom work is reviewable by the teacher.", "Visuals are an option, not a claim about a fixed visual learning style."],
    tags: ["Visuals", "Diagrams", "Interaction"],
    assets: { avatar: "/assets/mascots/neo/avatar.png", portrait: "/assets/mascots/neo/portrait.png" },
  },
  {
    id: "nyles",
    name: "Nyles",
    role: "Co-Build Agent",
    world: "Ideas and projects",
    status: "Coming soon",
    contextLabel: "Builds projects with you",
    summary: "Nyles helps learners shape an idea into a practical physical or digital project, then plan, build, test, and improve it one step at a time.",
    promise: "Turn ideas into projects.",
    personality: ["Encouraging", "Practical", "Inventive", "Resourceful"],
    bestFor: ["Defining a clear project goal", "Breaking work into achievable steps", "Selecting suitable tools and materials", "Documenting, testing, and improving a build"],
    flowName: "Co-Build Projects with Nyles",
    flow: [
      { title: "Imagine", description: "Turn an interest, need, or rough idea into a project worth making." },
      { title: "Plan", description: "Define the outcome, materials, tools, steps, constraints, and signs of success." },
      { title: "Build", description: "Guide the learner through one manageable step at a time while they do the work." },
      { title: "Improve", description: "Test the result, reflect on what happened, and decide what to change next." },
    ],
    model: { name: "Project co-building layer", voice: "Encouraging, practical, and clear" },
    goals: ["Make ideas actionable", "Build planning and making confidence", "Support thoughtful iteration", "Keep real-world responsibility appropriately human"],
    teachingNotes: ["Nyles provides plans and guidance; the learner remains the maker and decision-maker.", "Physical work should happen with appropriate adult, teacher, specialist, or workplace oversight."],
    tags: ["Projects", "Making", "Iteration"],
    assets: { avatar: "/assets/mascots/nyles/avatar.png", portrait: "/assets/mascots/nyles/portrait.png" },
  },
  {
    id: "kai",
    name: "Kai",
    role: "Learning Evidence Analyst",
    world: "Evidence and next steps",
    status: "Live",
    contextLabel: "Finds learning evidence",
    summary: "Kai looks across recall, explanation, application, misconceptions, and support used to make progress visible.",
    promise: "Turn learning activity into evidence that can support a thoughtful next decision.",
    personality: ["Clear", "Fair", "Grounded", "Supportive"],
    bestFor: ["Finding evidence beyond a score", "Surfacing misconceptions", "Connecting progress across sessions", "Supporting teacher and learner decisions"],
    flowName: "Kai's role",
    flow: [
      { title: "Observe", description: "Collect only the evidence created inside the learning experience." },
      { title: "Interpret", description: "Look for recall, reasoning, explanation, and application." },
      { title: "Clarify", description: "Show what is secure, emerging, or needs another approach." },
      { title: "Inform", description: "Offer a signal while leaving consequential decisions to people." },
    ],
    model: { name: "Evidence interpretation layer" },
    goals: ["Make progress legible", "Avoid reducing learning to one score", "Support continuity", "Keep decisions appropriately human"],
    teachingNotes: ["Kai does not diagnose a learner or assign a fixed learning-style label.", "In School, the teacher chooses the instructional response."],
    tags: ["Evidence", "Progress", "Next steps"],
    assets: { avatar: "/assets/mascots/kai/avatar.png", portrait: "/assets/mascots/kai/portrait.png" },
  },
] as const;

export function isAgentId(value: string): value is AgentId { return AGENTS.some((agent) => agent.id === value); }
export function getAgentById(id: string): AgentProfile | undefined { return AGENTS.find((agent) => agent.id === id); }
export function getAgentStaticParams(): Array<{ id: AgentId }> { return AGENTS.map(({ id }) => ({ id })); }
export type PillColor = "amber" | "mint" | "sage" | "blue" | "orange" | "lavender" | "plum" | "gray";
