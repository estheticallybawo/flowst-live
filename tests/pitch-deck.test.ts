import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pitch = readFileSync("public/pitch/index.html", "utf8").replace(/\s+/g, " ").trim();
const slide = (number: number) => {
  const start = pitch.indexOf(`id="slide-${number}"`);
  const end = pitch.indexOf(`id="slide-${number + 1}"`, start);
  return pitch.slice(start, end === -1 ? pitch.indexOf("</main>", start) : end);
};

test("investor pitch is an exact fourteen-slide conversation deck", () => {
  assert.equal((pitch.match(/<section class="slide/g) ?? []).length, 14);
  assert.ok(pitch.includes('<h1 id="t1">Flowst</h1>'));
  assert.match(pitch, /SILT Institute presents Flowst/);
  assert.match(pitch, /The intelligence layer for learning, being developed through/);
  assert.doesNotMatch(pitch, /Agenda/i);
  assert.equal((pitch.match(/\d{2} \/ 14/g) ?? []).length, 14);
  assert.equal((pitch.match(/SILT Institute · Flowst investor pitch · 2026/g) ?? []).length, 14);
});

test("slide two establishes the SILT Institute ecosystem", () => {
  const ecosystem = slide(2);
  assert.match(ecosystem, /The ecosystem/);
  assert.match(ecosystem, /SILT Research and SILT Labs can inform Flowst technology and Pebbles experiences within one learning ecosystem/);
  assert.match(ecosystem, /02 \/ 14/);
});

test("slide three connects the learning problem to the Flowst case study", () => {
  const problem = slide(3);
  assert.match(problem, /The Problem/);
  assert.match(problem, /Lifelong learning/);
  assert.match(problem, /the longest journey in the human experience/);
  assert.match(problem, /limited targeted/);
  assert.match(problem, /that ensures that its supported/);
  assert.match(problem, /Flowst&apos;s case study/);
  assert.match(problem, /Traditional learning methods prioritizes content delivery/);
  assert.match(problem, /personalized learning feedback/);
  assert.match(problem, /at scale/);
  assert.match(problem, /long term retention incomplete/);
  assert.match(problem, /The forgetting curve/);
  for (const feature of ["steepest loss of memory", "rate of forgetting flattens", "brain naturally clears out unused details"]) assert.ok(problem.includes(feature));
  for (const source of ["UNESCO Institute for Lifelong Learning", "EEF feedback evidence", "Murre &amp; Dros, PLOS ONE"]) {
    assert.ok(problem.includes(source), `missing slide-two source: ${source}`);
  }
  assert.match(pitch, /class="slide warm problem-only problem-context" id="slide-3"/);
  assert.match(problem, /class="head"/);
  assert.match(problem, /class="index">03/);
  assert.match(problem, /class="footer"/);
  assert.doesNotMatch(problem, /problem-layout|problem-thesis/);

  const product = slide(5);
  assert.match(product, /Meet Flowst/);
  assert.match(product, /What Flowst does/);
  assert.match(product, /Why it is different/);
  assert.match(product, /Six specialist agents work as one learning-support system/);
  assert.match(product, /Teachers still set the objectives/);
  assert.doesNotMatch(product, /Why now/);
});test("slide six presents the specialist agents as the key differentiator", () => {
  const solution = slide(6);
  for (const [agent, role] of [["Miro", "Prepares"], ["Kyla", "Clarifies"], ["Amina", "Teaches"], ["Neo", "Visualizes"], ["Nyles", "Builds"], ["Kai", "Interprets"]]) {
    assert.ok(solution.includes(agent), "missing " + agent);
    assert.ok(solution.includes(role), "missing " + role);
  }
  for (const asset of ["/assets/mascots/miro/avatar.png", "/assets/mascots/kyla/kyla-avatar.png", "/assets/mascots/amina/avatar.png", "/assets/mascots/neo/avatar.png", "/assets/mascots/nyles/avatar.png", "/assets/mascots/kai/avatar.png"]) {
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
  }
  assert.doesNotMatch(solution, /How Flowst delivers its promise|Set direction|Choose support|Take part|Show progress/);
  assert.match(solution, /Technology behind the intelligent layer/);
  assert.match(solution, /Flowst is built across product, cloud, and model layers/);
  assert.match(solution, /stack already connects the learner experience to governed AI infrastructure/);
  assert.equal((solution.match(/Technology behind the intelligent layer/g) ?? []).length, 1);
  for (const technology of ["Nuxt 4", "Vue 3", "TypeScript 5.9", "PWA", "Fabric.js", "IndexedDB", "Vitest", "Playwright", "axe", "AWS API Gateway", "ARM Lambda", "Cognito", "DynamoDB", "private S3", "Nuxt Nitro", "AWS CDK", "CloudWatch", "Python 3.11", "Strands Agents", "Bedrock AgentCore", "Amazon Nova 2 Lite", "Stability AI Stable Image Core", "Control Structure", "ElevenLabs"]) assert.ok(solution.includes(technology), "missing named technology: " + technology);
  for (const cost of ["$80", "Coding assistance across Claude and Codex", "$40 credit", "Alibaba Cloud", "$120", "AWS credit", "$0.04", "Per request", "78 days", "1,014 hours", "13 hours/day", "$62/hour", "$62,868", "Non-cash founder contribution", "Salary.com, August 2026", "$63,108 total build value", "$62,868 founder time + $80 cash spent + $160 in non-cash cloud credits"]) assert.ok(solution.includes(cost), "missing build cost: " + cost);
  assert.doesNotMatch(solution, /5 active build days|8-day repository window|17 commits|\$240 in disclosed build resources|unpriced founder time|no hourly cost is claimed/);
  for (const redundant of ["Flowst School", "Flowst Home", "Flowst Games", "Flowst Community", "Future fourth product", "product-rail"]) {
    assert.ok(!solution.includes(redundant), "redundant slide-four content remains: " + redundant);
  }
});
test("slide four establishes the SILT hierarchy without presenting future directions as active products", () => {
  const products = slide(4);
  for (const pillar of ["Flowst · Technology", "Pebbles · experiential learning arm"]) assert.ok(products.includes(pillar), `missing ${pillar}`);
  assert.match(products, /SILT Research \+ SILT Labs/);
  assert.match(products, /SILT Institute turns research into two complementary learning arms/);
  assert.match(products, /experiments are intended to inform <strong>Flowst<\/strong>, the Institute&apos;s technology arm/);
  assert.match(products, /Pebbles · experiential learning arm/);
  assert.match(products, /SILT studies learning science, human-AI interaction, AI safety/);
  assert.match(products, /Additional technology products may follow/);

  assert.match(products, /Shape learning through experience/);
  assert.match(products, /thoughtfully designed environments, activities, and encounters/);
  assert.match(products, /a field experience, a creative learning space, or a hands-on encounter with place and community/);
  for (const overexposed of ["<h3>Pedagogy</h3>", "<h3>Recreation</h3>", "<h3>Media</h3>", "<h3>Learning places</h3>", "<h3>Farms &amp; Agriculture</h3>"]) {
    assert.ok(!products.includes(overexposed), `over-detailed Pebbles category remains: ${overexposed}`);
  }
  for (const obsolete of ["Flowst Games", "Flowst Media", "Flowst Spatial", "Flowst Integrations", "Flowst Places", "Flowst Prisms", "Flowst Life", "Moonshot Franchises"]) {
    assert.ok(!products.includes(obsolete), `obsolete portfolio name remains: ${obsolete}`);
  }
  assert.match(pitch, /width: 1920px/);
  assert.match(pitch, /height: 1080px/);
});

test("market opportunity is dedicated and explicitly directional", () => {
  const market = slide(7);
  for (const value of ["$5.8T", "$210B", "$12.6M", "Global education context", "World Bank + UNESCO", "20 partners × 5 schools × $12,588 ARR", "100 schools · 5,000 students · ≈ $1.26M ARR"]) assert.ok(market.includes(value));
  assert.match(market, /SILT Institute&apos;s opportunity begins with Flowst and school partnerships/i);
  assert.match(market, /Illustrative Year 1 obtainable benchmark/i);
  assert.match(market, /latest comparable 2022 total/i);
  for (const obsolete of ["$1T+", "1,000 × $399 × 12", "50,000 students × $13 × 12"]) assert.ok(!market.includes(obsolete));
});
test("slide eight models Flowst unit economics and scale", () => {
  const finance = slide(8);
  for (const claim of ["73.1%", "$3.50", "$399", "$13", "$12,588 ARR", "10×", "100×", "1,000×", "10,000×", "Year 1", "Year 3", "Year 5", "Year 7", "$1.26M", "$15.16M", "$138.85M", "$1.25B", "20", "180", "1,620", "14,580", "100", "1,204", "11,031", "99,400"]) {
    assert.ok(finance.includes(claim), "missing " + claim);
  }
  assert.ok(finance.includes("Unit economics + scale model"));
  assert.ok(finance.includes("Illustrative management model valuation, or investor return"));
  assert.ok(finance.includes("revenue comparison Assumptions based at $13 monthly plus the $399 school subscription"));
  assert.match(finance, /ARR is gross before rewards/);
  assert.match(finance, /excludes partner membership revenue/);

  assert.match(finance, /proposed and unvalidated/);
  assert.match(finance, /Target only, not historical performance/);
  assert.doesNotMatch(finance, /Month 1|Month 2|Month 3|Pebbles Partner access|Pebbles Partner reward|School retention reward|Retention tier|5% commission|partner commission[^<]*5%/i);
  for (const obsolete of ["$10,490", "$26,225", "$52,450", "$39 monthly", "5% monthly", "5% / 6 months", "$39,000", "$3,120"]) assert.ok(!finance.includes(obsolete));
});
test("slide nine presents the WeArePebbles Network as a borderless distribution moat", () => {
  const distribution = slide(9);
  for (const claim of ["Distribution as a moat", "WeArePebbles Network", "borderless school distribution", "Independent earning by design", "alternative earning potential", "work, service, study, or enterprise", "No branch office", "No field-sales payroll", "No founder in every city", "NYSC is a potential talent channel", "all 36 states + FCT", "No NYSC partnership is implied", "Global South replication", "country-specific contracts, currency, tax, privacy, safeguarding, and payout rules", "WeArePebbles Circles"]) {
    assert.ok(distribution.includes(claim), "missing distribution claim: " + claim);
  }
  for (const step of ["Apply from anywhere", "Learn the playbook", "Become the local first contact", "SILT coordinates the operating structure", "Earn as adoption continues"]) {
    assert.ok(distribution.includes(step), "missing distribution step: " + step);
  }
  for (const boundary of ["independent commercial partners, not employees", "school representatives", "AI agents", "pricing, contracts, billing, provisioning, onboarding", "learner-data boundaries", "supporting only the number of schools they can serve well"]) {
    assert.ok(distribution.includes(boundary), "missing distribution boundary: " + boundary);
  }
  assert.match(distribution, /Planned and pre-launch/);
  assert.match(distribution, /subject to commercial and legal validation/);
  assert.doesNotMatch(distribution, /Mira Pebble|official NYSC partnership/i);
  for (const retiredVendor of ["Together AI", "Qwen"]) assert.ok(!pitch.includes(retiredVendor), "retired vendor detail remains: " + retiredVendor);
  assert.doesNotMatch(distribution, /Responsive PWA|Cloud-native foundation|AWS KMS|field-level encryption/);
});
test("slides ten through twelve present retention, founder insights, and SILT institutional framing", () => {
  const retention = slide(10);
  assert.match(retention, /Retention as a moat/);
  assert.match(retention, /<span class="pebbles-highlight">Pebbles<\/span> is planned to add a tangible reward layer/);
  assert.doesNotMatch(retention, />Pebble is adding/);
  assert.match(pitch, /\.reward-loop-slide \{[^}]*background: var\(--blue\)/s);
  for (const [brand, asset] of [["Apple", "/assets/reference-marks/apple.svg"], ["TikTok", "/assets/reference-marks/tiktok.svg"], ["Lovable", "/assets/reference-marks/lovable.ico"]]) {
    assert.ok(retention.includes(`alt="${brand} logo"`), `missing ${brand} logo alt text`);
    assert.ok(retention.includes(asset), `missing ${brand} local mark`);
  }
  for (const path of ["public/assets/reference-marks/apple.svg", "public/assets/reference-marks/tiktok.svg", "public/assets/reference-marks/lovable.ico"]) assert.ok(existsSync(path), `missing local reference asset: ${path}`);
  assert.match(retention, /Apple helps people see themselves improving/);
  assert.match(retention, /TikTok gives people room to create and find their community/);
  assert.match(retention, /Lovable makes creativity and new ventures visible/);
  assert.match(retention, /Reference examples only · no affiliation or endorsement/);
  assert.match(retention, /Adds the reward layer/);
  assert.match(retention, /A repeatable reward-powered distribution loop/);
  assert.match(retention, /earning opportunities for people who expand access and help keep learning active/);
  assert.match(retention, /model could be repeated across manageable school portfolios and local community/);
  for (const step of ["Partner joins", "Partner equips schools", "School activates families", "Both sides keep growing", "Active participation earns"]) assert.ok(retention.includes(step));
  assert.doesNotMatch(retention, /<b>0[1-5]<\/b>/);
  assert.match(retention, /first approved month is free/);
  assert.match(retention, /registers only the schools they can support well/);
  assert.match(retention, /first local contact/);
  assert.match(retention, /AI-native learning/);
  assert.match(retention, /teachers, parents, and students/);
  assert.match(retention, /Partners continue reaching schools/);
  assert.match(retention, /Schools continue reaching students and parents/);
  assert.match(retention, /Partners keep the proposed \$39 membership active/);
  assert.match(retention, /Schools sustain learner subscriptions/);
  assert.doesNotMatch(retention, /More schools → more active learners|Repeatable and replicable/);
  assert.match(retention, /Proposed partner share/);
  assert.match(retention, /5%/);
  assert.match(retention, /proposed \$39 membership remains active/);
  assert.match(retention, /Qualifying schools/);
  assert.match(retention, /8%/);
  assert.match(retention, /completed six-month retention period/);
  for (const incentive of ["Yearly merit-based travel sponsorships", "learning excursions", "inter-school competitions", "sponsored school-activity campaigns", "recognition events"]) assert.ok(retention.includes(incentive));
  assert.match(retention, /only when eligibility, funding, delivery, and safeguarding are fully calculated and guaranteed/);
  assert.doesNotMatch(retention, /Codex|belonging-loop|loop-heart|Our customers are the face of Pebbles/);

  const insights = slide(11);
  assert.match(insights, /Founder\&apos;s Insights/);
  assert.equal((insights.match(/class="founder-insight"/g) ?? []).length, 4);
  for (const heading of ["Africa is recovering, not catching up", "Freedom should exist inside the structure", "Children cannot carry the uncertainty of our ambition", "I have been loosening this knot for most of my life"]) assert.ok(insights.includes(heading), `missing founder insight: ${heading}`);
  for (const detail of ["recovery, healing, rebalancing, and renegotiation", "WeArePebbles Network, independent partners, specialist agencies, and milestone-based teams", "bounded learning environment, not an unrestricted chatbot", "Mathematics, design, teaching, radio, and online education", "truly understood, grown, or changed"]) assert.ok(insights.includes(detail), `missing founder insight detail: ${detail}`);

  const founder = slide(12);
  assert.match(founder, /Founder \+ Team/);
  assert.match(founder, /Esther Bawo Tsotso/);
  assert.match(founder, /Founder of the emerging SILT Institute · Creator of Flowst and Pebbles/);
  assert.match(founder, /The founder brings the pattern\. A roundtable is forming around the mission/);
  assert.match(founder, /Roundtable team · in formation/);
  assert.match(founder, /Built as a roundtable, not a hierarchy/);
  assert.match(founder, /research, product, learning, school, and operational perspectives/);
  assert.match(founder, /Prospective-member discussions are ongoing/);
  assert.match(founder, /No appointments will be announced until roles and commitments are mutually confirmed/);
  assert.doesNotMatch(founder, /this weekend|confirmed team member|appointed team/i);
  assert.match(founder, /I\&apos;m Esther, 36, Nigerian/);
  assert.match(founder, /final-year Software Engineering student at Miva Open University/);
  assert.match(founder, /human-centered intelligent digital experiences/);
  assert.match(founder, /\/assets\/esther\.jpg/);
  assert.match(founder, /alt="Esther Bawo Tsotso, founder of SILT Institute and creator of Flowst and Pebbles"/);
  assert.equal((founder.match(/class="founder-proof"/g) ?? []).length, 5);
  for (const proof of ["Design has been my craft since seventeen", "I learned both the reach and the limit of one teacher", "Teaching mathematics shaped how I solve problems", "I designed Flowst as a system,not a chatbot", "I built Flowst from a personal pain point"]) assert.ok(founder.includes(proof), `missing founder proof: ${proof}`);
  for (const detail of ["employed there within a month to design logos and business materials", "whether every child genuinely understood", "burned me out", "mathematics teacher regularly asked me to teach the class", "problem-solving skills and pattern recognition", "Six specialized agents", "five years of dedicated self-directed online learning", "chronic mental fatigue", "learning science, pedagogy, retrieval practice, and Socratic questioning", "foundation of Flowst\&apos;s multi-agent architecture"]) assert.ok(founder.includes(detail), `missing founder proof detail: ${detail}`);
  assert.doesNotMatch(founder, /pebbles-fact|Fifteen facts/);
  const ask = slide(13);  assert.ok(ask.toLowerCase().includes("$170k"));
  for (const use of ["Flowst product iteration", "AI inference, infrastructure, and architecture", "Learning evidence, research, and evaluation", "Patent filings, safeguarding, privacy, and IP protection", "SILT Institute, Flowst, and Pebbles positioning and storytelling", "Partner recruitment, training", "Partner-led school distribution"]) assert.ok(ask.includes(use));
  for (const stale of ["$100k", "$4.6M", "$15k", "$55k", "$85k", "pre-money"]) assert.ok(!ask.toLowerCase().includes(stale.toLowerCase()));
  assert.doesNotMatch(ask, /class="action"/);
  assert.doesNotMatch(ask, /exit strategy/i);

  const closing = slide(14);
  assert.ok(closing.includes("Thank you."));
  assert.match(closing, /improve how people learn in preparation for an AI-embedded world/);
  assert.ok(closing.includes("info@useflowst.com"));
  assert.match(closing, /due diligence conversation/i);
  assert.ok(closing.includes('href="https://cal.com/estherbawot"'));
});
test("claims remain measured and obsolete investor sections are removed", () => {
  assert.match(pitch, /may follow/);
  assert.match(pitch, /Target only, not historical performance/);
  assert.match(pitch, /Planned and pre-launch/);
  assert.match(pitch, /proposed and unvalidated/);
  assert.match(pitch, /funding instrument and recipient entity will be finalized/);
  assert.doesNotMatch(pitch, /Flowst<\/strong> is the first product in Pebbles/);
  assert.doesNotMatch(pitch, /Technology \+ defensibility/);
  assert.doesNotMatch(pitch, /Traction \+ sequencing/);
});

test("pitch route, navigation controls, and responsive styling are available", () => {
  assert.ok(existsSync("app/pitch/page.tsx"));
  assert.match(readFileSync("app/pitch/page.tsx", "utf8"), /redirect\("\/pitch\/index\.html"\)/);
  assert.doesNotMatch(pitch, /id="download"/);
  assert.doesNotMatch(pitch, /Download PDF/);
  assert.doesNotMatch(pitch, /html2pdf/);
  assert.match(pitch, /<span id="pageNum">1<\/span> \/ 14/);
  assert.match(pitch, /@media\(max-width:900px\)/);
  assert.match(pitch, /@media\(max-width:520px\)/);
  assert.match(pitch, /\.monthly-row \{ display: grid; grid-template-columns: 1\.35fr repeat\(4, 1fr\)/);
  assert.match(pitch, /\.reward-loop-slide \.title \{[^}]*white-space: normal/s);
  assert.match(pitch, /\.founder-insights \{ grid-template-columns: 1fr/);
  assert.match(pitch, /\.founder-profile-layout \{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(pitch, /\.distribution-journey article \{ grid-template-columns: 1fr/);
});
