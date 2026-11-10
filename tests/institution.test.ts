import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const about = readFileSync("app/about/page.tsx", "utf8");
const homepage = readFileSync("app/page.tsx", "utf8");
const partnerships = readFileSync("app/partnerships/page.tsx", "utf8");
const footer = readFileSync("components/sections/Footer.tsx", "utf8");
const metadata = readFileSync("app/layout.tsx", "utf8");

const publicCopy = [about, homepage, partnerships, footer, metadata].join("\n");

test("The Flowst Experience hierarchy distinguishes exposure, synthesis, platform, and co-creation", () => {
  assert.match(about, /The Flowst Experience/);
  assert.match(about, /Broad Exposure/);
  assert.match(about, /Cross-Disciplinary Thinking/);
  assert.match(about, /multi-agent learning platform/);
  assert.match(about, /School, Home, Canvas, and Projects/);
  assert.match(about, /project-based learning/);
});

test("The Flowst Experience copy keeps mission, geography, and human responsibility clear", () => {
  assert.match(about, /Human enhancement/);
  assert.match(about, /people retain oversight and authority/);
  assert.match(about, /Curiosity before career decisions/);
  assert.match(about, /Built in Nigeria with Africa in mind/);
  assert.match(about, /Global South/);
  assert.match(about, /Our mission/);
  assert.match(about, /implemented and orchestrated\s+safely/);
  assert.match(about, /age-appropriately/);
});

test("public framing makes Flowst part of The Flowst Experience without SILT or Pebbles", () => {
  assert.doesNotMatch(publicCopy, /\bSILT\b/);
  assert.doesNotMatch(publicCopy, /\bPebbles\b/);
  assert.match(footer, /The Flowst Experience/);
  assert.match(homepage, /The Flowst Experience/);
  assert.match(about, /The Flowst Experience/);
});
