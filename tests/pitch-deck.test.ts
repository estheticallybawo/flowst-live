import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pitch = readFileSync("public/pitch/index.html", "utf8").replace(/\s+/g, " ").trim();
const slide = (number: number) => {
  const start = pitch.indexOf(`id="slide-${number}"`);
  const end = pitch.indexOf(`id="slide-${number + 1}"`, start);
  return pitch.slice(start, end === -1 ? pitch.indexOf("</main>", start) : end);
};

test("investor pitch is an exact twenty-slide conversation deck with Table of Contents", () => {
  assert.equal((pitch.match(/<section class="slide/g) ?? []).length, 20);
  assert.match(pitch, /<h1 class="cover-title" id="t1">THE FLOWST EXPERIENCE<\/h1>/);
  assert.match(pitch, /Phygital Experiences for Lifelong Learning/i);
  assert.doesNotMatch(pitch, /\bSILT\b/);
  assert.equal((pitch.match(/\d{2} \/ 20/g) ?? []).length, 20);
  assert.match(pitch, /The Flowst Experience LTD · Pitch Deck · November 2026/);
});

test("slide two delivers the executive Table of Contents overview", () => {
  const toc = slide(2);
  assert.match(toc, /Table of Contents/i);
  assert.match(toc, /Executive Agenda & Deck Overview/i);
  for (const part of ["Part 01", "Part 02", "Part 03", "Part 04", "Part 05"]) {
    assert.ok(toc.includes(part), `missing TOC part: ${part}`);
  }
  for (const link of ["#slide-3", "#slide-4", "#slide-7", "#slide-11", "#slide-15", "#slide-19", "#slide-20"]) {
    assert.ok(toc.includes(`href="${link}"`), `missing TOC anchor link: ${link}`);
  }
  assert.match(toc, /02 \/ 20/);
});

test("slide three and four deliver company snapshot and core pitch", () => {
  const snapshot = slide(3);
  assert.match(snapshot, /Company Snapshot/i);
  assert.match(snapshot, /Raising the ceiling on what's possible with AI \+ Human collaboration for the next generation/i);
  assert.match(snapshot, /You can only explore possibilities you're aware of or curious enough to discover/i);
  assert.match(snapshot, /Our First Product — Flowst/i);
  assert.match(snapshot, /Product development began in June 2026/i);
  assert.match(snapshot, /03 \/ 20/);

  const pitchSlide = slide(4);
  assert.match(pitchSlide, /The Pitch/i);
  assert.match(pitchSlide, /We bring adaptive intelligence into learning without taking thinking away from the learner/i);
  assert.match(pitchSlide, /For Learners/i);
  assert.match(pitchSlide, /For Educators/i);
  assert.match(pitchSlide, /For Schools/i);
  assert.match(pitchSlide, /Learners should be active participants, not just information consumers/i);
  assert.match(pitchSlide, /04 \/ 20/);
});

test("slide five, six, seven, and eight present problem, solution, product experience, and segments", () => {
  const problem = slide(5);
  assert.match(problem, /Problem & Existing Alternatives/i);
  assert.match(problem, /Lifelong learning is continuous\. The systems supporting it remain fragmented/i);
  assert.match(problem, /The Educator's Challenge/i);
  assert.match(problem, /The Learner's Challenge/i);
  assert.match(problem, /The Technology Gap/i);
  assert.match(problem, /The Unmet Need/i);
  assert.match(problem, /05 \/ 20/);

  const solution = slide(6);
  assert.match(solution, /The Solution/i);
  assert.match(solution, /Flowst connects learning, reasoning, and feedback in one continuous experience/i);
  for (const pillar of ["Responsive Learning", "Collaborative Learning", "Educator-Assisted Learning", "Cognitive Engagement"]) {
    assert.ok(solution.includes(pillar), `missing solution pillar: ${pillar}`);
  }
  assert.match(solution, /06 \/ 20/);

  const experience = slide(7);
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
  assert.match(experience, /07 \/ 20/);

  const segments = slide(8);
  assert.match(segments, /Client Segments/i);
  assert.match(segments, /We serve interconnected learning communities/i);
  for (const segment of ["Learners", "Educators", "Schools", "Parents & Guardians"]) {
    assert.ok(segments.includes(segment), `missing segment: ${segment}`);
  }
  assert.match(segments, /Lagos and Delta State/i);
  assert.match(segments, /08 \/ 20/);
});

test("slide nine through thirteen present traction, engineering, agents, market, and competition", () => {
  const traction = slide(9);
  assert.match(traction, /Traction and Progress/i);
  assert.match(traction, /Product built\. Institutional pipeline secured\. Clear path from beta to full Go-To-Market/i);
  assert.match(traction, /June 2026/i);
  assert.match(traction, /December 2026 · Focused Beta Launch|One-Month Beta with Partner Schools/i);
  assert.match(traction, /Q1 2027 · Phased School Rollout/i);
  assert.match(traction, /Go-To-Market Strategy/i);
  assert.match(traction, /09 \/ 20/);

  const engineering = slide(10);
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
  assert.match(engineering, /10 \/ 20/);

  const agents = slide(11);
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
  assert.match(agents, /The Builder · Coming Soon|Coming Soon/i);
  assert.match(agents, /Instructional Design Orchestration/i);
  assert.match(agents, /disassembles products into clickable components/i);
  assert.match(agents, /3D simulations of how things work via guided prompts/i);
  assert.match(agents, /11 \/ 20/);

  const market = slide(12);
  assert.match(market, /Market Opportunity/i);
  assert.match(market, /Our opportunity begins with learning communities, not an abstract market figure/i);
  assert.match(market, /Addressable Schools × Eligible Students per School × Paid Adoption Rate × Annual Subscription Revenue/i);
  assert.match(market, /12 \/ 20/);

  const competition = slide(13);
  assert.match(competition, /Competitive Landscape/i);
  assert.match(competition, /Flowst connects capabilities that are usually experienced separately/i);
  for (const comp of ["Traditional Classroom", "LMS Platforms", "General-Purpose AI", "Social & Community"]) {
    assert.ok(competition.includes(comp), `missing competitor: ${comp}`);
  }
  assert.match(competition, /Individual specialized agent entities give young learners a safer exposure to AI/i);
  assert.match(competition, /13 \/ 20/);
});

test("slide fourteen and fifteen present business model and distribution retention", () => {
  const model = slide(14);
  assert.match(model, /Business Model/i);
  assert.match(model, /Subscription revenue shared with the communities that support adoption/i);
  assert.match(model, /90%/);
  assert.match(model, /5%/);
  assert.match(model, /Unit Economics & Margins|Unit Economics/i);
  assert.match(model, /73\.1% Target Margin/i);
  assert.doesNotMatch(model, /Illustrative Unit Economics/i);
  assert.match(model, /14 \/ 20/);

  const distribution = slide(15);
  assert.match(distribution, /Distribution and Retention/i);
  assert.match(distribution, /Flowst Partners: Local representatives facilitating future-of-work & experiential learning/i);
  assert.match(distribution, /Local-First Representatives/i);
  assert.match(distribution, /Clean Your Environment|Plant a Seed/i);
  assert.match(distribution, /Out-of-Country Exposure|Global Immersion/i);
  assert.match(distribution, /Our Defensibility Strategy/i);
  assert.doesNotMatch(distribution, /Our Defensibility Hypothesis/i);
  assert.match(distribution, /15 \/ 20/);
});

test("slides sixteen through twenty cover team, roadmap, vision, ask, and closing", () => {
  const team = slide(16);
  assert.match(team, /Team/i);
  assert.match(team, /Esther Bawo Tsotso/i);
  assert.match(team, /Design Protégé|Design Protege/i);
  assert.match(team, /WAEC/i);
  assert.match(team, /17/);
  assert.match(team, /one month into what was supposed to be a six-month training|employed to teach others|hired to teach others/i);
  assert.match(team, /dyslexia/i);
  assert.match(team, /\/assets\/esther\.jpg/);
  assert.doesNotMatch(team, /will be announced only when confirmed/i);
  assert.match(team, /16 \/ 20/);

  const roadmap = slide(17);
  assert.match(roadmap, /Roadmap and Growth/i);
  assert.match(roadmap, /From December Beta to Heavy Go-To-Market: Driving School Adoption and Revenue Scale/i);
  assert.match(roadmap, /Beta Launch \(1 Mo\.\)/i);
  assert.match(roadmap, /Gated School Rollout/i);
  assert.match(roadmap, /Heavy GTM & Scale/i);
  assert.match(roadmap, /Growth Model & Revenue Milestones/i);
  assert.doesNotMatch(roadmap, /Target only, not historical performance/i);
  assert.doesNotMatch(roadmap, /Illustrative Management Growth/i);
  for (const target of ["$1.26M", "$2.17M", "$3.73M", "$8.41M"]) {
    assert.ok(roadmap.includes(target), `missing financial target: ${target}`);
  }
  assert.match(roadmap, /1,500|2,500/);
  assert.doesNotMatch(roadmap, /10,000×|99,400|\$1\.25B|\$138\.85M/);
  assert.match(roadmap, /17 \/ 20/);

  const vision = slide(18);
  assert.match(vision, /Long-Term Vision/i);
  assert.match(vision, /Flowst Nexus/i);
  assert.match(vision, /Flowst Studios/i);
  assert.match(vision, /Contributor Network & Rooms/i);
  assert.match(vision, /Immersive Technologies & AR/i);
  assert.doesNotMatch(vision, /not claims of operational scale today/i);
  assert.match(vision, /18 \/ 20/);

  const ask = slide(19);
  assert.match(ask, /Partnerships and Funding Request/i);
  assert.match(ask, /Fuel our Go-To-Market rollout, team expansion, and school adoption/i);
  assert.match(ask, /\$170,000 Target|\$170k Target/i);
  assert.doesNotMatch(ask, /\$55,000/);
  assert.match(ask, /Distribution & Institutional Reach|School & Partner Network/i);
  assert.match(ask, /Go-To-Market, Publicity & Advertising/i);
  assert.match(ask, /Team Hiring & Talent/i);
  assert.match(ask, /Production AI Infrastructure/i);
  assert.doesNotMatch(ask, /GTM experiments|pilot evaluation/i);
  assert.match(ask, /19 \/ 20/);

  const closing = slide(20);
  assert.match(closing, /Thank you\./i);
  assert.match(closing, /The Mission: To raise the ceiling on what's possible with AI \+ Human collaboration for the next generation/i);
  assert.match(closing, /Goal:\s*Make learning fun, accessible, and a shared social experience/i);
  assert.match(closing, /esthertee@useflowst\.com|info@useflowst\.com/i);
  assert.match(closing, /https:\/\/cal\.com\/estherbawot/i);
  assert.match(closing, /useflowst\.com/i);
  assert.match(closing, /https:\/\/www\.linkedin\.com\/company\/the-flowst/i);
  assert.match(closing, /20 \/ 20/);
});

test("pitch route, navigation controls, and download functionality are available", () => {
  assert.ok(existsSync("app/pitch/page.tsx"));
  assert.match(readFileSync("app/pitch/page.tsx", "utf8"), /redirect\("\/pitch\/index\.html"\)/);
  assert.match(pitch, /id="download"/);
  assert.match(pitch, /Download PDF/);
  assert.match(pitch, /<span id="pageNum">1<\/span> \/ 20/);
  assert.match(pitch, /window\.print\(\)/);
  assert.match(pitch, /@media print/);
});

test("product screenshots, live workspaces, phygital challenges, and Flowst Nexus media are embedded", () => {
  const screenshots = [
    "public/assets/screenshots/courses-educator.jpg",
    "public/assets/screenshots/flowst-curriculum.jpg",
    "public/assets/screenshots/learning-rooms.jpg",
    "public/assets/screenshots/neo-workspace.jpg",
    "public/assets/screenshots/community-challenges.jpg",
    "public/assets/screenshots/flowst-nexus.jpg",
  ];
  for (const file of screenshots) {
    assert.ok(existsSync(file), `missing screenshot file on disk: ${file}`);
  }

  // Slide 6 has educator-led courses and learning dashboard (strictly 1 mockup image)
  const s6 = slide(6);
  assert.match(s6, /\/assets\/screenshots\/courses-educator\.(jpg|png)/i);
  assert.equal((s6.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s6, /Dec Launch Preview/i);

  // Slide 7 has collaborative Learning Rooms UI (strictly 1 mockup image)
  const s7 = slide(7);
  assert.ok(s7.includes("/assets/screenshots/learning-rooms.jpg"));
  assert.equal((s7.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s7, /Topic-Based Learning Rooms/i);

  // Slide 8 has student peer network UI (strictly 1 mockup image)
  const s8 = slide(8);
  assert.ok(s8.includes("/assets/screenshots/my-peers.jpg"));
  assert.equal((s8.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s8, /Student Peer Network UI/i);

  // Slide 11 has Neo's live creative workspace and marks both Flow & Airs orchestration as live
  const s11 = slide(11);
  assert.ok(s11.includes("/assets/screenshots/neo-workspace.jpg"));
  assert.equal((s11.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s11, /Neo's Live Creative Workspace/i);
  assert.match(s11, /Flow Orchestration · Live Engine/i);
  assert.match(s11, /Airs Voice Orchestration · Live Engine/i);
  assert.match(s11, /Live Production Engines \(Flow & Airs\)/i);

  // Slide 15 has community challenges UI showcasing physical environmental activities (strictly 1 mockup image)
  const s15 = slide(15);
  assert.match(s15, /\/assets\/screenshots\/community-challenges\.(jpg|png)/i);
  assert.equal((s15.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s15, /Flowst Community Challenges UI/i);
  assert.match(s15, /#CleanerTogether/i);
  assert.match(s15, /#GrowSomething/i);

  // Slide 18 has Flowst Nexus 3D concept artwork and YouTube video link to Flowst Studios (strictly 1 mockup image)
  const s18 = slide(18);
  assert.ok(s18.includes("/assets/screenshots/flowst-nexus.jpg"));
  assert.equal((s18.match(/class="mockup-img"/g) ?? []).length, 1);
  assert.match(s18, /Flowst Nexus: Clarity · Understanding · A Brighter Tomorrow/i);
  assert.ok(s18.includes("https://youtu.be/r3otjYXYnWA?si=YuQILsbUK1dbNfgJ") || s18.includes("r3otjYXYnWA"));
  assert.match(s18, /Meet the Flowst Agents!/i);
  assert.match(pitch, /id="videoModal"/);
  assert.match(pitch, /youtube-nocookie\.com\/embed\/r3otjYXYnWA/);

  // Enforce strictly at most one mockup image per slide across all 20 slides
  for (let i = 1; i <= 20; i++) {
    const s = slide(i);
    const mockups = (s.match(/class="mockup-img"/g) ?? []).length;
    assert.ok(mockups <= 1, `slide ${i} has ${mockups} mockup images, expected at most 1`);
  }
});
