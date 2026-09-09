import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const about = readFileSync("app/about/page.tsx", "utf8");
const homepage = readFileSync("app/page.tsx", "utf8");
const partnerships = readFileSync("app/partnerships/page.tsx", "utf8");
const footer = readFileSync("components/sections/Footer.tsx", "utf8");
const metadata = readFileSync("app/layout.tsx", "utf8");

const publicCopy = [about, homepage, partnerships, footer, metadata].join("\n");

test("SILT hierarchy distinguishes research, labs, technology, and experiences", () => {
  assert.match(about, /SILT Research/);
  assert.match(about, /SILT Labs/);
  assert.match(about, /multi-agent learning platform/);
  assert.match(about, /experiential learning arm/);
  assert.match(about, /School, Home, Canvas, and Projects/);
  assert.match(about, /project-based learning/);
});

test("SILT copy keeps mission, geography, and human responsibility clear", () => {
  assert.match(about, /Human enhancement/);
  assert.match(about, /people retain oversight and authority/);
  assert.match(about, /existing education, community, and sector infrastructure/);
  assert.match(about, /Built in Nigeria with Africa in mind/);
  assert.match(about, /Global South/);
  assert.match(about, /Our mission/);
  assert.match(about, /implemented and orchestrated safely/);
  assert.match(about, /age-appropriately/);
  assert.match(about, /strengthen existing educational structures/);
});

test("public framing no longer makes Flowst a Pebbles product", () => {
  assert.doesNotMatch(publicCopy, /Flowst is (?:the )?(?:first )?(?:intelligent )?(?:learning )?product by Pebbles/i);
  assert.doesNotMatch(publicCopy, /intelligence layer by Pebbles/i);
  assert.match(footer, /SILT INSTITUTE /);
  assert.match(partnerships, /Nigeria, Africa, and across the Global South/);
});
