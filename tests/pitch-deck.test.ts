import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pitch = readFileSync("public/pitch/index.html", "utf8");
const slide = (number: number) => {
  const start = pitch.indexOf(`id="slide-${number}"`);
  const end = pitch.indexOf(`id="slide-${number + 1}"`, start);
  return pitch.slice(start, end === -1 ? pitch.indexOf("</main>", start) : end);
};

test("investor pitch is an exact thirteen-slide conversation deck", () => {
  assert.equal((pitch.match(/<section class="slide/g) ?? []).length, 13);
  assert.ok(pitch.includes('<h1 id="t1">Flowst</h1>'));
  assert.match(pitch, /Pebbles presents Flowst/);
  assert.match(pitch, /The intelligent layer for learning by/);
  assert.doesNotMatch(pitch, /Agenda/i);
  assert.equal((pitch.match(/\d{2} \/ 13/g) ?? []).length, 12);
});

test("slide two isolates the personalized-learning-at-scale problem", () => {
  const problem = slide(2);
  assert.match(problem, /The Problem/);
  assert.match(problem, /Traditional learning reaches students/);
  assert.match(problem, /personalized feedback/);
  assert.match(problem, /when they need it/);
  assert.match(problem, /Forgetting is fastest soon after learning/);
  assert.match(problem, /before it has a chance to stick/);
  assert.match(problem, /Ebbinghaus replication, PLOS ONE/);
  assert.doesNotMatch(problem, /50%|80%/);
  assert.match(pitch, /class="slide warm problem-only" id="slide-2"/);
  assert.match(problem, /class="head"/);
  assert.match(problem, /class="index">02/);
  assert.doesNotMatch(problem, /class="footer"|problem-layout|problem-thesis/);

  const product = slide(3);
  assert.match(product, /Meet Flowst/);
  assert.match(product, /What Flowst does/);
  assert.match(product, /Why it is different/);
  assert.match(product, /Five specialist agents work as one learning-support system/);
  assert.match(product, /Teachers still set the objectives/);
  assert.doesNotMatch(product, /Why now/);
});
test("slide four presents the specialist agents as the key differentiator", () => {
  const solution = slide(4);
  for (const [agent, role] of [["Miro", "Prepares"], ["Kyla", "Clarifies"], ["Amira", "Teaches"], ["Neo", "Visualizes"], ["Kai", "Interprets"]]) {
    assert.ok(solution.includes(agent), "missing " + agent);
    assert.ok(solution.includes(role), "missing " + role);
  }
  for (const asset of ["/assets/mascots/miro/avatar.png", "/assets/mascots/kyla/kyla-avatar.png", "/assets/mascots/amira/avatar.png", "/assets/mascots/neo/avatar.png", "/assets/mascots/kai/avatar.png"]) {
    assert.ok(solution.includes(asset), "missing mascot " + asset);
  }
  for (const description of [
    "Prepares the learning path, carries context between sessions, and brings in the right agent.",
    "Clarifies difficult concepts through questions, examples, and plain language.",
    "Uses voice conversation to help students recall ideas and explain them aloud.",
    "Helps students explore ideas through visual creativity on a digital canvas.",
    "Reads the learning evidence, finds gaps, and suggests what to try next.",
  ]) {
    assert.ok(solution.includes(description), "missing exact agent description: " + description);
  }  assert.match(solution, /How Flowst delivers its promise/);
  assert.match(solution, /student gets a useful next step/);
  assert.match(solution, /teacher gets evidence they can act on/);
  for (const redundant of ["Flowst School", "Flowst Home", "Flowst Games", "Flowst Community", "Future fourth product", "product-rail"]) {
    assert.ok(!solution.includes(redundant), "redundant slide-four content remains: " + redundant);
  }
});
test("slide five establishes the Pebbles portfolio without presenting future directions as active products", () => {
  const products = slide(5);
  for (const pillar of ["Pedagogy", "Experiences", "Media", "Digital", "Pebbles Everywhere"]) assert.ok(products.includes(pillar), `missing ${pillar}`);
  assert.match(products, /First active product/);
  assert.match(products, /Long-term portfolio directions/);
  assert.match(products, /These products are not in development yet/);
  for (const obsolete of ["Flowst Games", "Flowst Media", "Flowst Spatial", "Flowst Integrations", "Flowst Places", "Flowst Prisms", "Flowst Life", "Moonshot Franchises"]) {
    assert.ok(!products.includes(obsolete), `obsolete portfolio name remains: ${obsolete}`);
  }
  assert.match(pitch, /width: 1920px/);
  assert.match(pitch, /height: 1080px/);
});

test("market opportunity is dedicated and explicitly directional", () => {
  const market = slide(6);
  for (const value of ["$1T+", "$210B", "$12.6M"]) assert.ok(market.includes(value));
  assert.match(market, /1,000 × \$399 × 12/);
  assert.match(market, /50,000 seats × \$13 × 12/);
  assert.match(market, /directional internal estimates/i);
  assert.match(market, /We are starting with schools/i);
});

test("financial case reconciles forecast scale and target contribution margin", () => {
  const finance = slide(7);
  for (const claim of ["$7.55M", "$15.11M", "$31.47M", "$2.87M", "$5.75M", "$11.97M", "$4.68M", "30,000", "60,000", "125,000", "600", "1,200", "2,500", "73.1%", "$3.50"]) {
    assert.ok(finance.includes(claim), `missing ${claim}`);
  }
  assert.match(finance, /This is a target, not historical performance/);
  assert.match(finance, /50 paid learner seats/);
  assert.match(finance, /not an additional group/);
});

test("technology slide explains the architecture and current implementation", () => {
  const technology = slide(8);
  for (const layer of ["Responsive PWA", "Agent orchestration", "Multimodal intelligence", "Curriculum-grounded retrieval", "Evidence + feedback layer", "Security + observability"]) {
    assert.ok(technology.includes(layer));
  }
  for (const capability of ["AWS backend infrastructure", "AWS-managed database", "Together AI + Qwen", "Amazon Nova", "Evaluation + cost routing", "Consent + auditability"]) {
    assert.ok(technology.includes(capability), "missing technology capability: " + capability);
  }
  assert.match(technology, /change AI providers/);
  assert.match(technology, /AWS KMS at rest/);
  assert.match(technology, /field-level encryption/);
  assert.match(technology, /least-privilege access/);
  assert.match(technology, /quality, safety, latency, availability, and inference cost/i);
  assert.doesNotMatch(technology, /Five specialist roles/);
  for (const agent of ["Miro", "Kyla", "Amira", "Neo", "Kai"]) assert.ok(!technology.includes(agent));
  assert.doesNotMatch(technology, /defensibility/i);
});
test("principal risks and mitigations share slide nine", () => {
  const risks = slide(9);
  for (const item of ["Pedagogy proof", "Adoption", "AI reliability + cost", "Safeguarding + privacy", "Infrastructure + execution"]) {
    assert.ok(risks.includes(item));
  }
  for (const response of ["90-day classroom pilot", "teacher champions", "provider-flexible routing", "data minimization", "existing screens first"]) {
    assert.ok(risks.includes(response));
  }
  assert.match(risks, /What we will do/);
});

test("go-to-market, founder, ask, and closing each have a dedicated slide", () => {
  const gtm = slide(10);
  for (const stage of ["Recruit + verify", "Train + certify", "Introduce schools", "Earn through adoption"]) assert.match(gtm, new RegExp(stage.replace("+", "\\+")));
  assert.match(gtm, /\$39 per month/);
  assert.match(gtm, /5% of collected school subscription revenue attributed to the partner/);
  assert.match(gtm, /not yet active/);
  assert.match(gtm, /never see private learner conversations/);

  const founder = slide(11);
  assert.match(founder, /Esther Bawo Tsotso/);
  assert.match(founder, /Founder of Pebbles · Creator of Flowst/);
  assert.match(founder, /Design-focused software engineer/);
  assert.match(founder, /Former teacher/);

  const ask = slide(12);
  assert.ok(ask.toLowerCase().includes("$170k"));
  for (const use of ["Flowst product iteration", "AI inference, infrastructure, and architecture", "Learning evidence, research, and evaluation", "Patent filings, safeguarding, privacy, and IP protection", "Pebbles brand storytelling", "Partner recruitment, training", "Partner-led school distribution"]) assert.ok(ask.includes(use));
  for (const stale of ["$100k", "$4.6M", "$15k", "$55k", "$85k", "pre-money"]) assert.ok(!ask.toLowerCase().includes(stale.toLowerCase()));
  assert.doesNotMatch(ask, /class="action"/);
  assert.doesNotMatch(ask, /exit strategy/i);

  const closing = slide(13);
  assert.ok(closing.includes("Thank you."));
  assert.match(closing, /fun now and memorable for life/);
  assert.ok(closing.includes("info@useflowst.com"));
  assert.match(closing, /due diligence conversation/i);
  assert.ok(closing.includes('href="https://cal.com/estherbawot"'));
});

test("claims remain measured and obsolete investor sections are removed", () => {
  assert.match(pitch, /learning outcomes remain subject to validation/);
  assert.match(pitch, /outcomes remain unproven/);
  assert.match(pitch, /outreach is pending/);
  assert.doesNotMatch(pitch, /Technology \+ defensibility/);
  assert.doesNotMatch(pitch, /Traction \+ sequencing/);
});

test("pitch route, navigation controls, and responsive styling are available", () => {
  assert.ok(existsSync("app/pitch/page.tsx"));
  assert.match(readFileSync("app/pitch/page.tsx", "utf8"), /redirect\("\/pitch\/index\.html"\)/);
  assert.doesNotMatch(pitch, /id="download"/);
  assert.doesNotMatch(pitch, /Download PDF/);
  assert.doesNotMatch(pitch, /html2pdf/);
  assert.match(pitch, /<span id="pageNum">1<\/span> \/ 13/);
  assert.match(pitch, /@media\(max-width:900px\)/);
  assert.match(pitch, /@media\(max-width:520px\)/);
});
