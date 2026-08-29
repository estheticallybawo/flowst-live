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
  assert.match(pitch, /Every student deserves learning support that responds to them/);
  assert.match(pitch, /AI-powered learning support system/);
  assert.doesNotMatch(pitch, /Agenda/i);
  assert.equal((pitch.match(/\d{2} \/ 13/g) ?? []).length, 13);
});

test("products and revenue are merged without repeating margin economics", () => {
  const products = slide(5);
  for (const product of ["Flowst School", "Flowst Home", "Flowst Games", "Flowst Community", "Flowst Integration"]) {
    assert.match(products, new RegExp(product));
  }
  assert.match(products, /Future fourth product/i);
  assert.match(products, /Planned platform extension/i);
  assert.match(products, /\$399 \/ month/);
  assert.match(products, /\$13 \/ month/);
  assert.match(products, /Transaction fees/);
  assert.match(products, /Platform, usage, implementation, licensing, or revenue-share fees/);
  assert.doesNotMatch(products, /73\.1%/);
  assert.match(pitch, /aspect-ratio: 16 \/ 9/);
});

test("market opportunity is dedicated and explicitly directional", () => {
  const market = slide(6);
  for (const value of ["$1T+", "$210B", "$12.6M"]) assert.ok(market.includes(value));
  assert.match(market, /1,000 × \$399 × 12/);
  assert.match(market, /50,000 seats × \$13 × 12/);
  assert.match(market, /directional Flowst internal estimates/i);
  assert.match(market, /Schools are our first market/i);
});

test("financial case reconciles forecast scale and target contribution margin", () => {
  const finance = slide(7);
  for (const claim of ["$7.55M", "$15.11M", "$31.47M", "$2.87M", "$5.75M", "$11.97M", "$4.68M", "30,000", "60,000", "125,000", "600", "1,200", "2,500", "73.1%", "$3.50"]) {
    assert.ok(finance.includes(claim), `missing ${claim}`);
  }
  assert.match(finance, /Target economics, not historical performance/);
  assert.match(finance, /50 paid learner seats/);
  assert.match(finance, /not a second learner group/);
});

test("technology slide explains the architecture and current implementation", () => {
  const technology = slide(8);
  for (const layer of ["Responsive PWA", "Agent orchestration", "Multimodal intelligence", "Evidence + feedback layer", "Encryption + governance"]) {
    assert.ok(technology.includes(layer));
  }
  for (const agent of ["Miro", "Kyla", "Amira", "Neo", "Kai"]) assert.ok(technology.includes(agent));
  for (const asset of ["/assets/mascots/miro/avatar.png", "/assets/mascots/kyla/kyla-avatar.png", "/assets/mascots/amira/avatar.png", "/assets/mascots/neo/avatar.png", "/assets/mascots/kai/avatar.png"]) assert.ok(technology.includes(asset));
  assert.match(technology, /Neo<\/strong><span>Visualizes <small>Coming soon<\/small>/);
  assert.match(technology, /open-model inference, including Qwen/);
  assert.match(technology, /AWS is the primary application cloud/);
  assert.match(technology, /Together AI serves open-model inference/);
  assert.match(technology, /Amazon Nova is the AWS-native model option/);
  assert.match(technology, /AWS KMS protects databases and backups at rest/);
  assert.match(technology, /field-level encryption/);
  assert.match(technology, /provider-flexible orchestration/);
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
  assert.match(risks, /Mitigation approach/);
});

test("go-to-market, founder, ask, and closing each have a dedicated slide", () => {
  const gtm = slide(10);
  assert.match(gtm, /September target, pending outreach/);
  assert.match(gtm, /Test learning impact and teacher usefulness/);
  assert.match(gtm, /B2C curiosity campaign/);
  assert.match(gtm, /\$399\/month/);
  assert.match(gtm, /Hardware support remains funding-conditional/);

  const founder = slide(11);
  assert.match(founder, /Esther Bawo Tsotso/);
  assert.match(founder, /Founder &amp; CTO|Founder & CTO/);
  assert.match(founder, /Design-focused software engineer/);
  assert.match(founder, /Former teacher/);

  const ask = slide(12);
  assert.ok(ask.toLowerCase().includes("$170k"));
  for (const use of ["90-day school pilot", "AI inference, infrastructure, and architecture", "Research, engineering, and design needs", "Patent filings and IP protection", "Brand storytelling", "Go-to-market preparation", "Facilitating partnerships for the pilot"]) assert.ok(ask.includes(use));
  for (const stale of ["$100k", "$4.6M", "$15k", "$55k", "$85k", "pre-money"]) assert.ok(!ask.toLowerCase().includes(stale.toLowerCase()));
  assert.doesNotMatch(ask, /class="action"/);
  assert.doesNotMatch(ask, /exit strategy/i);

  const closing = slide(13);
  assert.ok(closing.includes("Thank you."));
  assert.match(closing, /help people become more capable/);
  assert.ok(closing.includes("info@useflowst.com"));
  assert.match(closing, /due diligence conversation/i);
  assert.ok(closing.includes('href="https://cal.com/estherbawot"'));
});

test("claims remain measured and obsolete investor sections are removed", () => {
  assert.match(pitch, /intended learning impact remains subject\s+to pilot validation/);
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







