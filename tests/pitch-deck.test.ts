import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pitch = readFileSync("public/pitch/index.html", "utf8");

test("investor pitch is an exact ten-slide conversation deck", () => {
  assert.equal((pitch.match(/<section class="slide/g) ?? []).length, 10);
  assert.match(pitch, /The next decade belongs to companies that help people become, not just learn/);
  assert.match(pitch, /AI-powered learning-support layer/);
  assert.match(pitch, /Nigeria first · Secondary to lifelong learning/);
  assert.match(pitch, /id="slide-7"[\s\S]*Market \+ earning potential/);
  assert.doesNotMatch(pitch, /Thank you\./i);
  assert.doesNotMatch(pitch, /Agenda/i);
});

test("pitch presents the complete product and revenue architecture", () => {
  for (const product of ["Flowst School", "Flowst Home", "Flowst Games", "Flowst Community"]) {
    assert.match(pitch, new RegExp(product));
  }
  assert.match(pitch, /future fourth product/i);
  assert.match(pitch, /Online-course and LMS integrations/);
  assert.match(pitch, /Institutional subscriptions/);
  assert.match(pitch, /Platform integrations/);
  assert.match(pitch, /Marketplace take rate/);
});

test("pitch preserves economics, technology, traction, risk, and the milestone ask", () => {
  for (const claim of ["82.5%", "$7.2M", "$14.4M", "$30M", "$150k", "$4.6M", "$799 \/ month"]) {
    assert.match(pitch, new RegExp(claim.replace("$", "\\$")));
  }
  assert.match(pitch, /Qwen and Amazon Nova multimodal integrations/);
  assert.match(pitch, /Functional prototype/);
  assert.match(pitch, /Secured classroom alpha/);
  assert.match(pitch, /Learning proof/);
  assert.match(pitch, /personalized feedback/i);
  assert.doesNotMatch(pitch, /Gemini/i);
});

test("claims distinguish current, illustrative, and future states", () => {
  assert.match(pitch, /Illustrative standalone scenarios/);
  assert.match(pitch, /Community is a future product concept/);
  assert.match(pitch, /intended learning impact remains subject to pilot validation/);
  assert.match(pitch, /All market, acquisition, pricing, retention, and earning scenarios are Flowst internal management estimates/);
});

test("pitch route, controls, responsive styling, and export are available", () => {
  assert.ok(existsSync("app/pitch/page.tsx"));
  assert.match(readFileSync("app/pitch/page.tsx", "utf8"), /redirect\("\/pitch\/index\.html"\)/);
  assert.match(pitch, /id="download"/);
  assert.match(pitch, /Flowst-Investor-Pitch\.pdf/);
  assert.match(pitch, /@media\(max-width:900px\)/);
  assert.match(pitch, /@media\(max-width:520px\)/);
  assert.match(pitch, /pagebreak:\{mode:\[\]\}/);
  assert.doesNotMatch(pitch, /body\.exporting \.slide\{[^}]*break-after/);
});