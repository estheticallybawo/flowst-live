import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("personalized feedback is a core adaptation principle", () => {
  const source = readFileSync("app/how-flowst-adapts/page.tsx", "utf8");
  assert.match(source, /eyebrow: "Personalized feedback"/);
  assert.match(source, /what is secure/i);
  assert.match(source, /what remains unclear/i);
  assert.match(source, /what to try next/i);
  assert.match(source, /five agent roles/);
  assert.match(source, /ProductEditorialLayout/);
});

test("School communicates personalized feedback with teacher governance", () => {
  const source = readFileSync("app/school/page.tsx", "utf8");
  assert.match(source, /id: "school-feedback"/);
  assert.match(source, /Personalized for each learner\. Governed by the teacher\./);
  assert.match(source, /teacher-approved learning objectives/);
  assert.match(source, /teacher retains authority/);
});