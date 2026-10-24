import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync("app/about/page.tsx", "utf8");

test("About page presents seven beliefs through progressive chapters", () => {
  assert.match(source, /What makes Flowst/);
  assert.equal((source.match(/className="about-statement"/g) ?? []).length, 1);
  assert.match(source, /beliefs\.map/);
  const beliefBlock = source.match(/const beliefs = \[([\s\S]*?)\] as const;/)?.[1] ?? "";
  assert.equal((beliefBlock.match(/title:/g) ?? []).length, 7);
  assert.match(source, /Teachers should gain reach without giving away authority/);
  assert.match(source, /AI should support human judgment/);
  assert.match(source, /Learning data should stay private and limited to its purpose/);
});

test("About page presents SILT and retains the founder story and experiential arm", () => {
  assert.match(source, /id="founder"/);
  assert.match(source, /Esther Bawo Tsotso/);
  assert.match(source, /Built by a former teacher/);
  assert.match(source, /help young\s+people explain their thinking, give teachers useful evidence of\s+understanding/);
  assert.match(source, /id="silt-institute"/);
  assert.match(source, /SILT Research/);
  assert.match(source, /SILT Labs/);
  assert.match(source, /About the <a href="https:\/\/silt-institute\.com" target="_blank" rel="noreferrer">SILT INSTITUTE<\/a>/);
  assert.match(source, /multi-agent learning platform/);
  assert.match(source, /safe and supportive part of learning/);
  assert.match(source, /junior and senior secondary education and lifelong learning/);
  assert.match(source, /The experiential arm/);
  assert.match(source, /formative learning memories/);
  assert.match(source, /curiosity, connection, and joyful discovery/);
});
