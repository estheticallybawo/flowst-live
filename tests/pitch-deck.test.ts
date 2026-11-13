import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pitch = readFileSync("public/pitch/index.html", "utf8").replace(/\s+/g, " ").trim();
const slide = (number: number) => {
  const start = pitch.indexOf(`id="slide-${number}"`);
  const end = pitch.indexOf(`id="slide-${number + 1}"`, start);
  return pitch.slice(start, end === -1 ? pitch.indexOf("</main>", start) : end);
};

test("investor pitch is an exact nineteen-slide conversation deck tailored to Aurora template", () => {
  assert.equal((pitch.match(/<section class="slide/g) ?? []).length, 19);
  assert.match(pitch, /<h1 class="cover-title" id="t1">THE FLOWST EXPERIENCE<\/h1>/);
  assert.match(pitch, /Phygital Experiences for Lifelong Learning/i);
  assert.doesNotMatch(pitch, /\bSILT\b/);
  assert.equal((pitch.match(/\d{2} \/ 19/g) ?? []).length, 19);
  assert.match(pitch, /The Flowst Experience LTD · Pitch Deck · November 2026/);
});

test("slide two establishes the company snapshot and core mission", () => {
  const snapshot = slide(2);
  assert.match(snapshot, /Company Snapshot/i);
  assert.match(snapshot, /Raising the ceiling on what's possible with AI \+ Human collaboration for the next generation/i);
  assert.match(snapshot, /You can only explore possibilities you're aware of or curious enough to discover/i);
  assert.match(snapshot, /Our First Product — Flowst/i);
  assert.match(snapshot, /Product development began in June 2026/i);
  assert.match(snapshot, /02 \/ 19/);
});

test("slide three delivers the core pitch and product thesis", () => {
  const pitchSlide = slide(3);
  assert.match(pitchSlide, /The Pitch/i);
  assert.match(pitchSlide, /We bring adaptive intelligence into learning without taking thinking away from the learner/i);
  assert.match(pitchSlide, /For Learners/i);
  assert.match(pitchSlide, /For Educators/i);
  assert.match(pitchSlide, /For Schools/i);
  assert.match(pitchSlide, /Learners should be active participants, not just information consumers/i);
  assert.match(pitchSlide, /03 \/ 19/);
});

test("slide four diagnoses problem and existing alternatives", () => {
  const problem = slide(4);
  assert.match(problem, /Problem & Existing Alternatives/i);
  assert.match(problem, /Lifelong learning is continuous\. The systems supporting it remain fragmented/i);
  assert.match(problem, /The Educator's Challenge/i);
  assert.match(problem, /The Learner's Challenge/i);
  assert.match(problem, /The Technology Gap/i);
  assert.match(problem, /The Unmet Need/i);
  assert.match(problem, /04 \/ 19/);
});

test("slide five and six present the solution pillars and product experience", () => {
  const solution = slide(5);
  assert.match(solution, /The Solution/i);
  assert.match(solution, /Flowst connects learning, reasoning, and feedback in one continuous experience/i);
  for (const pillar of ["Responsive Learning", "Collaborative Learning", "Educator-Assisted Learning", "Cognitive Engagement"]) {
    assert.ok(solution.includes(pillar), `missing solution pillar: ${pillar}`);
  }

  const experience = slide(6);
  assert.match(experience, /Product Experience/i);
  assert.match(experience, /A day with Flowst: social, collaborative, AI-assisted learning/i);
  assert.match(experience, /Educators' assistive tutoring and Learners' feedback/i);
  for (const kicker of ["MORNING", "AFTERNOON", "EVENING · MASTERY"]) {
    assert.ok(experience.includes(kicker), `missing experience kicker: ${kicker}`);
  }
  assert.match(experience, /classroom assistant for visual and voice reference/i);
  assert.match(experience, /Students interact with schoolmates and classroom colleague/i);
  assert.match(experience, /Educator receives feedback from the students conversations/i);
  assert.match(experience, /Core thesis - Flowst, Intelligence Layer for Learning/i);
});

test("slide seven and eight define client segments and traction progress", () => {
  const segments = slide(7);
  assert.match(segments, /Client Segments/i);
  assert.match(segments, /We serve interconnected learning communities/i);
  for (const segment of ["Learners", "Educators", "Schools", "Parents & Guardians"]) {
    assert.ok(segments.includes(segment), `missing segment: ${segment}`);
  }
  assert.match(segments, /Lagos and Delta State/i);

  const traction = slide(8);
  assert.match(traction, /Traction and Progress/i);
  assert.match(traction, /Product built\. Institutional pipeline secured\. Clear path from beta to full Go-To-Market/i);
  assert.match(traction, /June 2026/i);
  assert.match(traction, /December 2026 · Focused Beta Launch|One-Month Beta with Partner Schools/i);
  assert.match(traction, /Q1 2027 · Phased School Rollout/i);
  assert.match(traction, /Go-To-Market Strategy/i);
  assert.doesNotMatch(traction, /Pre-Seed Validation Priorities/i);
});

test("slide nine and ten present FlowState Engineering and the specialist agents", () => {
  const engineering = slide(9);
  assert.match(engineering, /FlowState Engineering: Designing Intelligent Systems That Strengthen Human Thinking/i);
  for (const principle of [
    "Cognitive Engagement",
    "Contextual Responsiveness",
    "Connected Understanding",
    "Human-AI Collaboration",
    "Continuous Feedback",
    "Responsible Intelligence",
  ]) {
    assert.ok(engineering.includes(principle), `missing engineering principle: ${principle}`);
  }
  assert.match(engineering, /Does this intelligent system strengthen the person's capacity to think/i);

  const agents = slide(10);
  assert.match(agents, /Specialized Agent Architecture/i);
  for (const [name, role] of [
    ["Misu", "Orchestrator"],
    ["Kyla", "The Texter"],
    ["Amina", "The Voice"],
    ["Neo", "The Visual"],
    ["Nyles", "The Builder"],
    ["Kai", "The Assessor"],
  ]) {
    assert.ok(agents.includes(name), "missing agent " + name);
    assert.ok(agents.includes(role), "missing role " + role);
  }
  for (const asset of [
    "/assets/mascots/misu/avatar.png",
    "/assets/mascots/kyla/kyla-avatar.png",
    "/assets/mascots/amina/avatar.png",
    "/assets/mascots/neo/avatar.png",
    "/assets/mascots/nyles/avatar.png",
    "/assets/mascots/kai/avatar.png",
  ]) {
    assert.ok(agents.includes(asset), "missing mascot avatar " + asset);
  }
});

test("slide eleven and twelve detail market opportunity and competitive differentiation", () => {
  const market = slide(11);
  assert.match(market, /Market Opportunity/i);
  assert.match(market, /Our opportunity begins with learning communities, not an abstract market figure/i);
  assert.match(market, /Addressable Schools × Eligible Students per School × Paid Adoption Rate × Annual Subscription Revenue/i);

  const competition = slide(12);
  assert.match(competition, /Competitive Landscape/i);
  assert.match(competition, /Flowst connects capabilities that are usually experienced separately/i);
  for (const comp of ["Traditional Classroom", "LMS Platforms", "General-Purpose AI", "Social & Community"]) {
    assert.ok(competition.includes(comp), `missing competitor: ${comp}`);
  }
  assert.match(competition, /Individual specialized agent entities give young learners a safer exposure to AI/i);
});

test("slide thirteen and fourteen present business model and distribution retention", () => {
  const model = slide(13);
  assert.match(model, /Business Model/i);
  assert.match(model, /Subscription revenue shared with the communities that support adoption/i);
  assert.match(model, /90%/);
  assert.match(model, /5%/);
  assert.match(model, /Unit Economics & Margins|Unit Economics/i);
  assert.match(model, /73\.1% Target Margin/i);
  assert.doesNotMatch(model, /Illustrative Unit Economics/i);

  const distribution = slide(14);
  assert.match(distribution, /Distribution and Retention/i);
  assert.match(distribution, /Flowst Partners: school-level relationships as a distribution advantage/i);
  assert.match(distribution, /Partner Introduces School → School Onboards Learners/i);
  assert.match(distribution, /Our Defensibility Strategy/i);
  assert.doesNotMatch(distribution, /Our Defensibility Hypothesis/i);
  assert.match(distribution, /Trusted distribution relationships/i);
});

test("slides fifteen through nineteen cover team, roadmap, vision, ask, and closing", () => {
  const team = slide(15);
  assert.match(team, /Team/i);
  assert.match(team, /Esther Bawo Tsotso/i);
  assert.match(team, /Design Protégé|Design Protege/i);
  assert.match(team, /WAEC/i);
  assert.match(team, /17/);
  assert.match(team, /one month into what was supposed to be a six-month training|employed to teach others|hired to teach others/i);
  assert.match(team, /dyslexia/i);
  assert.match(team, /\/assets\/esther\.jpg/);
  assert.doesNotMatch(team, /will be announced only when confirmed/i);

  const roadmap = slide(16);
  assert.match(roadmap, /Roadmap and Growth/i);
  assert.match(roadmap, /From December Beta to Heavy Go-To-Market: Driving School Adoption and Revenue Scale/i);
  assert.match(roadmap, /Beta Launch \(1 Mo\.\)/i);
  assert.match(roadmap, /Gated School Rollout/i);
  assert.match(roadmap, /Heavy GTM & Scale/i);
  assert.match(roadmap, /Growth Model & Revenue Milestones/i);
  assert.doesNotMatch(roadmap, /Target only, not historical performance/i);
  assert.doesNotMatch(roadmap, /Illustrative Management Growth/i);
  for (const target of ["$1.26M", "$15.16M", "$138.85M", "$1.25B"]) {
    assert.ok(roadmap.includes(target), `missing financial target: ${target}`);
  }

  const vision = slide(17);
  assert.match(vision, /Long-Term Vision/i);
  assert.match(vision, /Flowst Nexus/i);
  assert.match(vision, /Flowst Studios/i);
  assert.match(vision, /Contributor Network & Rooms/i);
  assert.match(vision, /Immersive Technologies & AR/i);
  assert.doesNotMatch(vision, /not claims of operational scale today/i);

  const ask = slide(18);
  assert.match(ask, /Partnerships and Funding Request/i);
  assert.match(ask, /Fuel our Go-To-Market rollout, team expansion, and school adoption/i);
  assert.match(ask, /\$55,000 Target|\$55k Target/i);
  assert.doesNotMatch(ask, /\$170,000/);
  assert.match(ask, /Distribution & Institutional Reach|School & Partner Network/i);
  assert.match(ask, /Go-To-Market, Publicity & Advertising/i);
  assert.match(ask, /Team Hiring & Talent/i);
  assert.match(ask, /Production AI Infrastructure/i);
  assert.doesNotMatch(ask, /GTM experiments|pilot evaluation/i);

  const closing = slide(19);
  assert.match(closing, /Thank you\./i);
  assert.match(closing, /esthertee@useflowst\.com|info@useflowst\.com/i);
  assert.match(closing, /https:\/\/cal\.com\/estherbawot/i);
  assert.match(closing, /useflowst\.com/i);
  assert.match(closing, /https:\/\/www\.linkedin\.com\/company\/the-flowst/i);
});

test("pitch route, navigation controls, and download functionality are available", () => {
  assert.ok(existsSync("app/pitch/page.tsx"));
  assert.match(readFileSync("app/pitch/page.tsx", "utf8"), /redirect\("\/pitch\/index\.html"\)/);
  assert.match(pitch, /id="download"/);
  assert.match(pitch, /Download PDF/);
  assert.match(pitch, /<span id="pageNum">1<\/span> \/ 19/);
  assert.match(pitch, /window\.print\(\)/);
  assert.match(pitch, /@media print/);
});
