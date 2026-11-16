import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync("app/about/page.tsx", "utf8");

test("About page presents seven beliefs through progressive chapters", () => {
  assert.match(source, /Our <strong>Mission<\/strong>/);
  assert.equal((source.match(/className="about-statement"/g) ?? []).length, 1);
  assert.match(source, /beliefs\.map/);
  const beliefBlock = source.match(/const beliefs = \[([\s\S]*?)\] as const;/)?.[1] ?? "";
  assert.equal((beliefBlock.match(/title:/g) ?? []).length, 7);
  assert.match(source, /Teachers should gain reach without giving away authority/);
  assert.match(source, /AI should support human judgment/);
  assert.match(source, /Learning data should stay private and limited to its purpose/);
});

test("About page presents The Flowst Experience, founder philosophy, and experiential learning", () => {
  assert.match(source, /id="founder"/);
  assert.match(source, /Esther Bawo Tsotso/);
  assert.match(source, /https:\/\/esthertsotso\.com/);
  assert.match(source, /Built by a former teacher/);
  assert.match(source, /help young\s+people explain their thinking, give teachers useful evidence of\s+understanding/);
  assert.match(source, /id="the-flowst-experience"/);
  assert.match(source, /The Flowst Experience/);
  assert.match(source, /Broad Exposure/);
  assert.match(source, /Cross-Disciplinary Thinking/);
  assert.match(source, /multi-agent learning platform/);
  assert.match(source, /raise the ceiling on what’s possible with AI \+ Human collaboration for the next generation/i);
  assert.match(source, /The future of AI-native building isn’t just about knowing how to use AI/);
  assert.match(source, /junior and senior secondary\s+education and lifelong learning/);
  assert.match(source, /radio host/);
  assert.match(source, /software engineering/);
  assert.match(source, /Jacks of all trades/);
  assert.match(source, /experiences that inspire curiosity\s+in the first place/i);
  assert.doesNotMatch(source, /\bSILT\b/);
  assert.doesNotMatch(source, /\bPebbles\b/);
});

test("About hero and lead eyebrow pills use refined, compact sizing", () => {
  const css = readFileSync("app/styles/marketing.css", "utf8");
  assert.match(css, /\.about-hero \.marketing-eyebrow,\s*\.about-institute__lead \.marketing-eyebrow/);
  assert.match(css, /font-size:\s*\.?64rem/);
  assert.match(css, /min-height:\s*22px/);
  assert.match(css, /letter-spacing:\s*\.?075em/);
  assert.match(css, /font-weight:\s*650/);
});

