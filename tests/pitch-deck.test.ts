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
  assert.match(pitch, /The next decade belongs to companies that help people become, not just learn/);
  assert.match(pitch, /AI-powered learning-support layer/);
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
  assert.match(products, /\$299 \/ month/);
  assert.match(products, /\$13 \/ month/);
  assert.match(products, /Transaction fees/);
  assert.match(products, /Platform, usage, implementation, licensing, or revenue-share fees/);
  assert.doesNotMatch(products, /73\.1%/);
  assert.match(pitch, /aspect-ratio: 16 \/ 9/);
});

test("market opportunity is dedicated and explicitly directional", () => {
  const market = slide(6);
  for (const value of ["$1T+", "$210B", "$11.4M"]) assert.ok(market.includes(value));
  assert.match(market, /1,000 × \$299 × 12/);
  assert.match(market, /50,000 seats × \$13 × 12/);
  assert.match(market, /directional Flowst internal estimates/i);
  assert.match(market, /Schools are the entry wedge/i);
});

test("financial case reconciles forecast scale and target contribution margin", () => {
  const finance = slide(7);
  for (const claim of ["$6.83M", "$13.67M", "$28.47M", "$2.15M", "$4.68M", "30,000", "60,000", "125,000", "600", "1,200", "2,500", "73.1%", "$3.50"]) {
    assert.ok(finance.includes(claim), `missing ${claim}`);
  }
  assert.match(finance, /Target economics, not historical performance/);
  assert.match(finance, /50 paid learner seats/);
  assert.match(finance, /not a second learner group/);
});

test("technology slide explains the architecture and current implementation", () => {
  const technology = slide(8);
  for (const layer of ["Responsive PWA", "Agent orchestration", "Multimodal intelligence", "Evidence + feedback layer", "Governance + privacy"]) {
    assert.ok(technology.includes(layer));
  }
  for (const agent of ["Miro", "Sofia", "Amira", "Neo", "Kai"]) assert.ok(technology.includes(agent));
  for (const agent of ["miro", "sofia", "amira", "neo", "kai"]) assert.match(technology, new RegExp(`/assets/mascots/${agent}/avatar\\.png`));
  assert.match(technology, /Neo<\/strong><span>Visualizes <small>Coming soon<\/small>/);
  assert.match(technology, /Qwen and Amazon Nova multimodal integrations/);
  assert.match(technology, /provider-flexible orchestration/);
  assert.doesNotMatch(technology, /defensibility/i);
});

test("principal risks and mitigations share slide nine", () => {
  const risks = slide(9);
  for (const item of ["Pedagogy proof", "Adoption", "AI reliability + cost", "Safeguarding + privacy", "Infrastructure + execution"]) {
    assert.ok(risks.includes(item));
  }
  for (const response of ["30 day classroom pilot", "teacher champions", "provider-flexible routing", "data minimization", "existing screens first"]) {
    assert.ok(risks.includes(response));
  }
  assert.match(risks, /Mitigation approach/);
});

test("go-to-market, founder, ask, and closing each have a dedicated slide", () => {
  const gtm = slide(10);
  assert.match(gtm, /September-targeted, pending outreach/);
  assert.match(gtm, /Validate pedagogy—not scale/);
  assert.match(gtm, /B2C curiosity campaign/);
  assert.match(gtm, /\$299\/month/);
  assert.match(gtm, /Hardware support remains funding-conditional/);

  const founder = slide(11);
  assert.match(founder, /Esther Bawo Tsotso/);
  assert.match(founder, /Founder &amp; CTO|Founder & CTO/);
  assert.match(founder, /Design-focused software engineer/);
  assert.match(founder, /Former teacher/);

  const ask = slide(12);
  for (const claim of ["$100k", "$4.6M", "$15k", "$85k"]) assert.ok(ask.includes(claim));
  assert.match(ask, /Pilot, evidence \+ brand storytelling/);
  assert.match(ask, /brand awareness/);
  assert.match(ask, /product and diligence conversation/i);
  assert.match(ask, /href="https:\/\/cal\.com\/estherbawot"/);
  assert.doesNotMatch(ask, /exit strategy/i);

  const closing = slide(13);
  assert.match(closing, /Thank you\./);
  assert.match(closing, /help people become more capable/);
  assert.match(closing, /info@useflowst\.com/);
  assert.match(closing, /href="\/partnerships"/);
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
