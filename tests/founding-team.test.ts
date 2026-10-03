import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const deck = readFileSync("public/pebbles/index.html", "utf8").replace(/\s+/g, " ").trim();

test("founding-team conversations use the SILT Institute hierarchy", () => {
  assert.match(deck, /Founding Team Conversations \| SILT Institute/);
  assert.match(deck, /SILT Institute is a research-led interdisciplinary team/);
  assert.match(deck, /Flowst, its technology arm, and Pebbles, its experiential arm/);
  assert.match(deck, /SILT Research \+ SILT Labs/);
  assert.match(deck, /Flowst · Technology/);
  assert.match(deck, /Pebbles · planned experiential learning arm/);
  assert.match(deck, /Shape learning through experience/);
  assert.match(deck, /thoughtfully designed environments, activities, and encounters/);
  assert.doesNotMatch(deck, /<h3>Pedagogy<\/h3>|<h3>Recreation<\/h3>|<h3>Media<\/h3>|<h3>Farms \+ agriculture<\/h3>/);
  assert.match(deck, /SILT Institute · Learning for an AI-embedded world/);
  assert.doesNotMatch(deck, /Flowst is the first product/);
  assert.doesNotMatch(deck, /<h3>Pebbles<\/h3><p>Sets the direction/);
});

test("founding-team terms remain exploratory and unconfirmed", () => {
  for (const boundary of [
    "These conversations do not imply confirmed appointments",
    "exploratory, not an offer or entitlement",
    "subject to incorporation",
    "No reward, income, role, equity, or compensation is offered or guaranteed",
  ]) assert.ok(deck.includes(boundary), `missing boundary: ${boundary}`);
  assert.match(deck, /future SILT entity may consider a 10% founding-team pool/);
  assert.match(deck, /signed agreements/);
});
