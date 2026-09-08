import assert from "node:assert/strict";
import test from "node:test";
import { FAQ_CATEGORIES } from "../lib/faq.ts";
test("FAQ covers every agreed category", () => {
  assert.deepEqual(FAQ_CATEGORIES.map((category)=>category.title),["Getting Started","School","Home","Canvas","Projects","Agents and Adaptation","Privacy and Data","Demo Access"]);
});
test("FAQ states teacher, privacy, adaptation, and demo boundaries", () => {
  const copy=JSON.stringify(FAQ_CATEGORIES);
  assert.match(copy,/Teachers define objectives/);
  assert.match(copy,/fixed labels/);
  assert.match(copy,/academic learning evidence is private/i);
  assert.match(copy,/earlier guided-learning agent flow/i);
  assert.match(copy,/physical or digital products with Nyles/i);
  assert.match(copy,/supervise physical risk/i);
});
